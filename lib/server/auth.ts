import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError } from "./api-error";
import { all, get, run } from "./db";
import { clearLimit, clientIp, limit } from "./rate-limit";

const COOKIE = "emoqa_admin";
const SESSION_MS = 12 * 60 * 60 * 1000;

/** admin: everything, including the team and inquiries. writer: posts and images. */
export type Role = "admin" | "writer";
export type User = { id: number; username: string; name: string; role: Role };
export type TeamMember = User & { createdAt: string };

// ─── Passwords. Format must match scripts/admin-password.mjs ───

const N = 2 ** 16, R = 8, P = 1, KEY_LEN = 64;

function derive(password: string, salt: Buffer, n: number, r: number, p: number, len: number) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, len, { N: n, r, p, maxmem: 256 * n * r }, (e, key) => (e ? reject(e) : resolve(key))),
  );
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, N, R, P, KEY_LEN);
  return `scrypt$${N}$${R}$${P}$${salt.toString("hex")}$${key.toString("hex")}`;
}

async function verifyPassword(password: string, stored: string) {
  const [, n, r, p, salt, key] = stored.split("$");
  const expected = Buffer.from(key, "hex");
  const actual = await derive(password, Buffer.from(salt, "hex"), Number(n), Number(r), Number(p), expected.length);
  return timingSafeEqual(actual, expected);
}

// Checked when nobody has that username, so a wrong username takes as long as a wrong password.
let decoy: Promise<string> | undefined;

export function checkNewPassword(password: unknown): string {
  if (typeof password !== "string" || password.length < 12) throw new ApiError(400, "Use a password of at least 12 characters.");
  if (password.length > 200) throw new ApiError(400, "That password is too long.");
  return password;
}

// ─── Accounts ───

// Sites made before team accounts had one login in the `admin` table. It becomes the first admin.
let migrated: Promise<void> | undefined;
function ready() {
  return (migrated ??= run(
    `INSERT INTO users (username, name, password_hash, role, created_at)
     SELECT username, username, password_hash, 'admin', ? FROM admin
     WHERE id = 1 AND NOT EXISTS (SELECT 1 FROM users)`,
    new Date().toISOString(),
  ).then(() => undefined, (e) => {
    migrated = undefined;
    throw e;
  }));
}

const toUser = (r: Record<string, unknown>): User => ({
  id: Number(r.id), username: String(r.username), name: String(r.name || r.username), role: r.role === "admin" ? "admin" : "writer",
});

// ─── Login attempt limits ───

const guard = (ip: string) =>
  limit(
    [{ key: `login:${ip}`, max: 5 }, { key: "login:*", max: 60 }],
    15 * 60 * 1000,
    "Too many attempts. Please wait 15 minutes and try again.",
  );

// ─── Sessions ───

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

async function startSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  await run("DELETE FROM user_sessions WHERE expires_at < ?", Date.now());
  await run("INSERT INTO user_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)", hashToken(token), userId, Date.now() + SESSION_MS);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "strict", path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_MS / 1000,
  });
}

export async function login(req: Request, username: unknown, password: unknown) {
  if (typeof username !== "string" || typeof password !== "string" || password.length > 200) {
    throw new ApiError(400, "Enter your username and password.");
  }
  const ip = clientIp(req);
  await guard(ip);
  await ready();
  if (!(await get("SELECT 1 FROM users LIMIT 1"))) throw new ApiError(503, "No admin account yet. Ask the site owner to create one.");
  const row = await get("SELECT id, password_hash FROM users WHERE username = ? COLLATE NOCASE", username.trim());
  const stored = row ? String(row.password_hash) : await (decoy ??= hashPassword(randomBytes(16).toString("hex")));
  if (!(await verifyPassword(password, stored)) || !row) throw new ApiError(401, "Incorrect username or password.");
  await clearLimit(`login:${ip}`);
  await startSession(Number(row.id));
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await run("DELETE FROM user_sessions WHERE token_hash = ?", hashToken(token));
  jar.delete(COOKIE);
}

/** The signed-in person, or null. */
export async function getSession(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  await ready();
  const row = await get(
    `SELECT u.id, u.username, u.name, u.role FROM user_sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ?`,
    hashToken(token), Date.now(),
  );
  return row ? toUser(row) : null;
}

/** Call in every admin page. Layouts alone do not protect pages. */
export async function requireUser() {
  const user = await getSession();
  if (!user) redirect("/admin/login/");
  return user;
}

/** For pages only admins may open. Writers are sent back to the posts list. */
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/admin/");
  return user;
}

export async function changePassword(req: Request, current: unknown, next: unknown) {
  const password = checkNewPassword(next);
  const user = await getSession();
  if (!user) throw new ApiError(401, "Your session has ended. Please sign in again.");
  const ip = clientIp(req);
  await guard(ip);
  const row = await get("SELECT password_hash FROM users WHERE id = ?", user.id);
  if (!row || typeof current !== "string" || current.length > 200 || !(await verifyPassword(current, String(row.password_hash)))) {
    throw new ApiError(400, "Your current password is incorrect.");
  }
  await clearLimit(`login:${ip}`);
  await run("UPDATE users SET password_hash = ? WHERE id = ?", await hashPassword(password), user.id);
  await run("DELETE FROM user_sessions WHERE user_id = ?", user.id); // sign out every other device
  await startSession(user.id);
}

// ─── Team (admins only; the API checks the role) ───

export async function listTeam(): Promise<TeamMember[]> {
  await ready();
  const rows = await all("SELECT id, username, name, role, created_at FROM users ORDER BY role, name COLLATE NOCASE");
  return rows.map((r) => ({ ...toUser(r), createdAt: String(r.created_at) }));
}

function checkRole(role: unknown): Role {
  if (role !== "admin" && role !== "writer") throw new ApiError(400, "Choose a role.");
  return role;
}

function checkName(name: unknown) {
  const value = typeof name === "string" ? name.trim() : "";
  if (!value || value.length > 80) throw new ApiError(400, "Enter a name of up to 80 characters.");
  return value;
}

export async function addMember(body: Record<string, unknown>) {
  const username = typeof body.username === "string" ? body.username.trim().toLowerCase() : "";
  if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
    throw new ApiError(400, "Usernames are 3 to 40 characters: letters, numbers, dots, dashes or underscores.");
  }
  const name = checkName(body.name);
  const role = checkRole(body.role);
  const password = checkNewPassword(body.password);
  await ready();
  if (await get("SELECT 1 FROM users WHERE username = ? COLLATE NOCASE", username)) throw new ApiError(409, "That username is taken.");
  await run(
    "INSERT INTO users (username, name, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)",
    username, name, await hashPassword(password), role, new Date().toISOString(),
  );
}

async function memberOrThrow(id: number) {
  const row = await get("SELECT id, username, name, role FROM users WHERE id = ?", id);
  if (!row) throw new ApiError(404, "That person is no longer on the team.");
  return toUser(row);
}

async function keepAnAdmin(member: User) {
  const admins = Number((await get("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'"))?.n ?? 0);
  if (member.role === "admin" && admins <= 1) throw new ApiError(400, "The site needs at least one admin.");
}

export async function updateMember(me: User, id: number, body: Record<string, unknown>) {
  const member = await memberOrThrow(id);
  if (body.role !== undefined) {
    const role = checkRole(body.role);
    if (role !== member.role) {
      if (member.id === me.id) throw new ApiError(400, "You cannot change your own role.");
      await keepAnAdmin(member);
      await run("UPDATE users SET role = ? WHERE id = ?", role, id);
    }
  }
  if (body.name !== undefined) await run("UPDATE users SET name = ? WHERE id = ?", checkName(body.name), id);
  if (body.password !== undefined) {
    if (member.id === me.id) throw new ApiError(400, "Change your own password in Settings.");
    await run("UPDATE users SET password_hash = ? WHERE id = ?", await hashPassword(checkNewPassword(body.password)), id);
    await run("DELETE FROM user_sessions WHERE user_id = ?", id);
  }
}

export async function removeMember(me: User, id: number) {
  const member = await memberOrThrow(id);
  if (member.id === me.id) throw new ApiError(400, "You cannot remove yourself.");
  await keepAnAdmin(member);
  await run("DELETE FROM user_sessions WHERE user_id = ?", id);
  await run("DELETE FROM users WHERE id = ?", id);
}

// Creates a blog admin account, or resets its password and makes it an admin.
// Writers are added afterwards from the Team page in /admin.
//   npm run admin:password            asks for the username and password
//   ADMIN_USERNAME=... ADMIN_PASSWORD_B64=... node scripts/admin-password.mjs
//                                     no questions; used by the "Create blog admin" GitHub workflow
import { randomBytes, scryptSync } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { DatabaseSync } from "node:sqlite";

const MIN = 12;
const fail = (message) => {
  console.error(`${message} Nothing was changed.`);
  process.exit(1);
};

async function askInTerminal() {
  if (!process.stdin.isTTY) fail("Run this in a terminal so you can type the password, or set ADMIN_USERNAME and ADMIN_PASSWORD_B64.");
  // One readline interface for every prompt, with typing hidden when asked.
  let hidden = false;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const write = rl._writeToOutput?.bind(rl);
  if (write) rl._writeToOutput = (s) => { if (!hidden || /[\r\n]/.test(s)) write(s); };
  const ask = (question, hide = false) =>
    new Promise((resolve) => {
      rl.question(question, (answer) => {
        hidden = false;
        if (hide) process.stdout.write("\n");
        resolve(answer);
      });
      hidden = hide;
    });
  const username = (await ask("Admin username [admin]: ")).trim() || "admin";
  const password = await ask(`New password (at least ${MIN} characters, hidden while typing): `, true);
  if (password.length >= MIN && (await ask("Type it again: ", true)) !== password) fail("The passwords do not match.");
  rl.close();
  return { username, password };
}

const fromEnv = process.env.ADMIN_USERNAME !== undefined || process.env.ADMIN_PASSWORD_B64 !== undefined;
const { username: rawName, password } = fromEnv
  ? { username: process.env.ADMIN_USERNAME ?? "", password: Buffer.from(process.env.ADMIN_PASSWORD_B64 ?? "", "base64").toString("utf8") }
  : await askInTerminal();

const username = rawName.trim().toLowerCase();
if (!/^[a-z0-9._-]{3,40}$/.test(username)) fail("The username must be 3 to 40 characters: letters, numbers, dots, dashes or underscores.");
if (password.length < MIN || password.length > 200) fail(`The password must be ${MIN} to 200 characters.`);

// Same format as lib/server/auth.ts
const N = 2 ** 16, r = 8, p = 1;
const salt = randomBytes(16);
const key = scryptSync(password, salt, 64, { N, r, p, maxmem: 256 * N * r });
const hash = `scrypt$${N}$${r}$${p}$${salt.toString("hex")}$${key.toString("hex")}`;

const dir = process.env.BLOG_DATA_DIR || path.join(process.cwd(), "data");
mkdirSync(dir, { recursive: true });
const db = new DatabaseSync(path.join(dir, "blog.db"));
db.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;");
for (const sql of JSON.parse(readFileSync(new URL("../lib/server/schema.json", import.meta.url), "utf8"))) db.exec(sql);

const now = new Date().toISOString();
db.exec("BEGIN IMMEDIATE");
// Keep the login from before team accounts, so running this never locks out its owner.
db.prepare(`INSERT INTO users (username, name, password_hash, role, created_at)
  SELECT username, username, password_hash, 'admin', ? FROM admin WHERE id = 1 AND NOT EXISTS (SELECT 1 FROM users)`).run(now);
db.prepare(`INSERT INTO users (username, name, password_hash, role, created_at) VALUES (?, ?, ?, 'admin', ?)
  ON CONFLICT (username) DO UPDATE SET password_hash = excluded.password_hash, role = 'admin'`).run(username, username, hash, now);
const { id } = db.prepare("SELECT id FROM users WHERE username = ? COLLATE NOCASE").get(username);
db.prepare("DELETE FROM user_sessions WHERE user_id = ?").run(id);
db.exec("COMMIT");
db.close();
console.log(`Saved. "${username}" is an admin. Sign in at /admin, then add writers on the Team page.`);

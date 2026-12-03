"use client";

import { useState, type FormEvent } from "react";
import { formatDate } from "@/lib/blog-types";
import { callApi, messageOf } from "./client-api";

type Role = "admin" | "writer";
type Member = { id: number; username: string; name: string; role: Role; createdAt: string };
type Notice = { ok: boolean; text: string; password?: string };

const ROLE_HELP: Record<Role, string> = {
  writer: "Writes, edits and publishes posts, and uploads images.",
  admin: "Everything a writer can do, plus the team, inquiries and permanent deletes.",
};

// Easy to read aloud or type: no 0/O or 1/l/I.
function newPassword() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const s = Array.from(bytes, (b) => abc[b % abc.length]).join("");
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}-${s.slice(12)}`;
}

export default function TeamManager({ me, initial }: { me: number; initial: Member[] }) {
  const [members, setMembers] = useState(initial);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [busy, setBusy] = useState(0);
  const [password, setPassword] = useState(newPassword);
  const [role, setRole] = useState<Role>("writer");
  const [copied, setCopied] = useState(false);

  async function call(id: number, path: string, method: string, body?: unknown, done?: Omit<Notice, "ok">) {
    setBusy(id);
    setNotice(null);
    setCopied(false);
    try {
      const data = await callApi<{ users: Member[] }>(path, method, body);
      setMembers(data.users);
      if (done) setNotice({ ok: true, ...done });
      return true;
    } catch (err) {
      setNotice({ ok: false, text: messageOf(err) });
      return false;
    } finally {
      setBusy(0);
    }
  }

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const username = String(data.get("username")).trim().toLowerCase();
    const ok = await call(-1, "users", "POST", { name: data.get("name"), username, role, password }, {
      text: `${data.get("name")} can now sign in at ${window.location.origin}/admin/ with the username “${username}” and this password:`,
      password,
    });
    if (ok) {
      form.reset();
      setRole("writer");
      setPassword(newPassword());
    }
  }

  function reset(m: Member) {
    if (!window.confirm(`Give ${m.name} a new password? Their current password stops working and they are signed out.`)) return;
    const pw = newPassword();
    call(m.id, `users/${m.id}`, "PATCH", { password: pw }, { text: `New password for ${m.name} (${m.username}):`, password: pw });
  }

  function remove(m: Member) {
    if (!window.confirm(`Remove ${m.name}? They can no longer sign in. Their posts stay on the site.`)) return;
    call(m.id, `users/${m.id}`, "DELETE", undefined, { text: `${m.name} was removed.` });
  }

  async function copy(text: string) {
    await navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {});
  }

  return (
    <>
      {notice && (
        <div className="adm-card" role="status" style={{ borderLeft: `4px solid ${notice.ok ? "#006b31" : "var(--danger)"}` }}>
          <p className={notice.ok ? "adm-ok" : "adm-error"}>{notice.text}</p>
          {notice.password && (
            <>
              <div className="adm-row-actions" style={{ alignItems: "center" }}>
                <code style={{ fontSize: "1.125rem", padding: "6px 12px", background: "var(--mist-2)", borderRadius: 8, userSelect: "all" }}>
                  {notice.password}
                </code>
                <button type="button" onClick={() => copy(notice.password!)}>{copied ? "Copied" : "Copy password"}</button>
              </div>
              <p className="adm-hint">
                Send it to them privately. It is not shown again. They can change it under Settings after signing in.
              </p>
            </>
          )}
        </div>
      )}

      <div className="adm-card adm-table-wrap">
        <table className="adm-table">
          <thead><tr><th>Person</th><th>Role</th><th>Added</th><th>Actions</th></tr></thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.name}</strong>
                  <div className="adm-hint">{m.username}{m.id === me && " (you)"}</div>
                </td>
                <td>
                  {m.id === me ? (
                    <span className="adm-badge">{m.role}</span>
                  ) : (
                    <select
                      aria-label={`Role for ${m.name}`}
                      value={m.role}
                      disabled={busy === m.id}
                      onChange={(e) => call(m.id, `users/${m.id}`, "PATCH", { role: e.target.value }, { text: `${m.name} is now ${e.target.value === "admin" ? "an admin" : "a writer"}.` })}
                      style={{ width: "auto" }}
                    >
                      <option value="writer">Writer</option>
                      <option value="admin">Admin</option>
                    </select>
                  )}
                </td>
                <td>{formatDate(m.createdAt)}</td>
                <td>
                  {m.id === me ? (
                    <span className="adm-hint">Change your password in Settings</span>
                  ) : (
                    <div className="adm-row-actions">
                      <button disabled={busy === m.id} onClick={() => reset(m)}>New password</button>
                      <button disabled={busy === m.id} className="danger" onClick={() => remove(m)}>Remove</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form className="adm-card" style={{ maxWidth: 560 }} onSubmit={add}>
        <h2>Add a team member</h2>
        <label className="adm-field">
          <span>Name (shown as the author of their posts)</span>
          <input name="name" maxLength={80} required autoComplete="off" />
        </label>
        <label className="adm-field">
          <span>Username</span>
          <input
            name="username" required minLength={3} maxLength={40} autoComplete="off" autoCapitalize="none" spellCheck={false}
            aria-describedby="username-help"
          />
          <span id="username-help" className="adm-hint">Letters, numbers, dots, dashes or underscores. They sign in with this.</span>
        </label>
        <fieldset className="adm-field" style={{ border: 0, padding: 0, margin: 0 }}>
          <span>Role</span>
          {(["writer", "admin"] as const).map((r) => (
            <label key={r}>
              <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
              <strong style={{ textTransform: "capitalize" }}>{r}</strong>
              <span className="adm-hint"> {ROLE_HELP[r]}</span>
            </label>
          ))}
        </fieldset>
        <label className="adm-field">
          <span>First password (12 characters or more)</span>
          <input
            value={password} onChange={(e) => setPassword(e.target.value)} minLength={12} maxLength={200} required
            autoComplete="off" spellCheck={false} style={{ fontFamily: "ui-monospace, monospace" }}
          />
        </label>
        <div className="adm-row-actions">
          <button type="button" onClick={() => setPassword(newPassword())}>Make a new random password</button>
        </div>
        <button className="adm-btn primary" disabled={busy === -1}>{busy === -1 ? "Adding…" : "Add to team"}</button>
      </form>
    </>
  );
}

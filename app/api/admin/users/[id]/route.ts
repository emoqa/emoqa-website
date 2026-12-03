import { api, parseId, readJson } from "@/lib/server/api";
import { getSession, listTeam, removeMember, updateMember, type User } from "@/lib/server/auth";

type Ctx = { params: Promise<{ id: string }> };

// api() has already checked that someone is signed in and is an admin.
const me = async () => (await getSession()) as User;

export const PATCH = api<Ctx>(async (req, { params }) => {
  await updateMember(await me(), parseId((await params).id), await readJson(req));
  return Response.json({ users: await listTeam() });
}, { adminOnly: true });

export const DELETE = api<Ctx>(async (_req, { params }) => {
  await removeMember(await me(), parseId((await params).id));
  return Response.json({ users: await listTeam() });
}, { adminOnly: true });

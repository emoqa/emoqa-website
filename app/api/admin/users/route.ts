import { api, readJson } from "@/lib/server/api";
import { addMember, listTeam } from "@/lib/server/auth";

export const GET = api(async () => Response.json({ users: await listTeam() }), { adminOnly: true });

export const POST = api(async (req) => {
  await addMember(await readJson(req));
  return Response.json({ users: await listTeam() }, { status: 201 });
}, { adminOnly: true });

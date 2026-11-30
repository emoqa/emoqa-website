import { api, readJson } from "@/lib/server/api";
import { createInquiry } from "@/lib/server/inquiries";

export const POST = api(async (req) => {
  createInquiry(req, await readJson(req));
  return Response.json({ ok: true }, { status: 201 });
}, { public: true });

import "server-only";
import { isValidInterest, TIMELINES } from "@/lib/inquiry-options";
import { ApiError } from "./api-error";
import { db } from "./db";

export type Inquiry = {
  id: number;
  name: string;
  organization: string;
  email: string;
  phone: string;
  interest: string;
  requirements: string;
  timeline: string;
  budget: string;
  createdAt: string;
};

// ─── Simple per-visitor limit, kept in memory ───

const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = 5;
const OVERALL = 100;
const store = globalThis as unknown as { __inquiryHits?: Map<string, number[]> };
const hits: Map<string, number[]> = (store.__inquiryHits ??= new Map());

function guard(req: Request) {
  // The last entry is the one our own proxy added. Earlier ones can be forged.
  const ip = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  const now = Date.now();
  for (const [k, list] of hits) {
    const live = list.filter((t) => now - t < WINDOW_MS);
    if (live.length) hits.set(k, live);
    else hits.delete(k);
  }
  const count = (k: string) => hits.get(k)?.length ?? 0;
  if (count(ip) >= PER_IP || count("*") >= OVERALL) throw new ApiError(429, "Too many messages just now. Please wait a few minutes, or email us instead.");
  for (const k of [ip, "*"]) hits.set(k, [...(hits.get(k) ?? []), now]);
}

function field(body: Record<string, unknown>, key: string, label: string, max: number, required = false) {
  const value = typeof body[key] === "string" ? body[key].trim() : "";
  if (required && !value) throw new ApiError(400, `Enter ${label}.`);
  if (value.length > max) throw new ApiError(400, `Shorten ${label} to ${max} characters or fewer.`);
  return value;
}

export function createInquiry(req: Request, body: Record<string, unknown>) {
  // Hidden field that people never see. Anything in it came from a bot, so accept and drop it.
  if (typeof body.website === "string" && body.website) return;

  const name = field(body, "name", "your name", 120, true);
  const organization = field(body, "organization", "your organization", 160);
  const email = field(body, "email", "your email", 200, true);
  const phone = field(body, "phone", "your phone number", 40);
  const interest = field(body, "interest", "a product or service", 80, true);
  const requirements = field(body, "requirements", "your project requirements", 4000, true);
  const timeline = field(body, "timeline", "a timeline", 60);
  const budget = field(body, "budget", "your budget", 120);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "Enter a valid email address, like name@company.com.");
  if (phone && !/^[+()\d\s.-]{6,40}$/.test(phone)) throw new ApiError(400, "Enter a valid phone number.");
  if (!isValidInterest(interest)) throw new ApiError(400, "Choose a product or service from the list.");
  if (timeline && !TIMELINES.includes(timeline)) throw new ApiError(400, "Choose a timeline from the list.");

  guard(req);
  db()
    .prepare("INSERT INTO inquiries (name, organization, email, phone, interest, requirements, timeline, budget, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run(name, organization, email, phone, interest, requirements, timeline, budget, new Date().toISOString());
}

export function listInquiries(): Inquiry[] {
  return db()
    .prepare("SELECT id, name, organization, email, phone, interest, requirements, timeline, budget, created_at AS createdAt FROM inquiries ORDER BY id DESC LIMIT 500")
    .all()
    .map((r) => ({ ...r })) as unknown as Inquiry[];
}

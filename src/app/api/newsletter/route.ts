import { NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { newsletterSchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`nl:${ip ?? "unknown"}`, 5)) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Please try again later." }, { status: 429 });
  }
  let body: { email?: unknown; consent?: unknown; company?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }
  // honeypot
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: false, message: "Submission rejected." }, { status: 400 });
  }
  const parsed = newsletterSchema.safeParse({ email: body.email, consent: body.consent === true });
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: parsed.error.issues[0]?.message ?? "Invalid email." }, { status: 422 });
  }
  try {
    await db
      .insert(newsletterSubscribers)
      .values({ email: parsed.data.email, consentAt: new Date() })
      .onConflictDoNothing({ target: newsletterSubscribers.email });
    return NextResponse.json({ ok: true, message: "Thank you — you're on the list." });
  } catch (err) {
    console.error("[newsletter] insert failed", err);
    return NextResponse.json({ ok: false, message: "Subscription failed. Please try again later." }, { status: 500 });
  }
}

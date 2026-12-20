import { NextResponse } from "next/server";
import { db } from "@/db";
import { jobApplications } from "@/db/schema";
import { careerSchema, fieldErrors } from "@/lib/validation";
import { clientIp, hashIp, rateLimit, readFile, spamCheck } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`careers:${ip ?? "unknown"}`, 3)) {
    return NextResponse.json({ ok: false, message: "Too many submissions. Please try again later." }, { status: 429 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid form submission." }, { status: 400 });
  }
  const spam = spamCheck(form.get("website"), form.get("startedAt"));
  if (spam) return NextResponse.json({ ok: false, message: spam }, { status: 400 });

  const parsed = careerSchema.safeParse({
    fullName: form.get("fullName"),
    email: form.get("email"),
    role: form.get("role"),
    portfolioUrl: form.get("portfolioUrl") ?? "",
    message: form.get("message"),
    consent: form.get("consent") === "true",
  });
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors: fieldErrors(parsed.error) }, { status: 422 });
  }
  const file = await readFile(form.get("cv"));
  if (!file.ok) return NextResponse.json({ ok: false, message: file.error, errors: { cv: file.error } }, { status: 422 });

  try {
    const d = parsed.data;
    await db.insert(jobApplications).values({
      fullName: d.fullName,
      email: d.email,
      role: d.role,
      portfolioUrl: d.portfolioUrl || null,
      message: d.message,
      cvName: file.file?.name ?? null,
      cvType: file.file?.type ?? null,
      cvData: file.file?.data ?? null,
      consentAt: new Date(),
      ipHash: hashIp(ip),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[careers] insert failed", err);
    return NextResponse.json({ ok: false, message: "We couldn't save your application. Please try again later." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactInquiries } from "@/db/schema";
import { contactSchema, fieldErrors } from "@/lib/validation";
import { clientIp, hashIp, rateLimit, readFile, spamCheck } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`contact:${ip ?? "unknown"}`, 5)) {
    return NextResponse.json({ ok: false, message: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid form submission." }, { status: 400 });
  }

  const spam = spamCheck(form.get("website"), form.get("startedAt"));
  if (spam) return NextResponse.json({ ok: false, message: spam }, { status: 400 });

  const parsed = contactSchema.safeParse({
    fullName: form.get("fullName"),
    email: form.get("email"),
    company: form.get("company") ?? "",
    projectType: form.get("projectType"),
    budget: form.get("budget"),
    timeline: form.get("timeline"),
    description: form.get("description"),
    consent: form.get("consent") === "true",
  });
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  const file = await readFile(form.get("attachment"));
  if (!file.ok) return NextResponse.json({ ok: false, message: file.error, errors: { attachment: file.error } }, { status: 422 });

  try {
    const d = parsed.data;
    const [row] = await db
      .insert(contactInquiries)
      .values({
        fullName: d.fullName,
        email: d.email,
        company: d.company || null,
        projectType: d.projectType,
        budget: d.budget,
        timeline: d.timeline,
        description: d.description,
        attachmentName: file.file?.name ?? null,
        attachmentType: file.file?.type ?? null,
        attachmentSize: file.file?.size ?? null,
        attachmentData: file.file?.data ?? null,
        consent: true,
        consentAt: new Date(),
        ipHash: hashIp(ip),
      })
      .returning({ id: contactInquiries.id });

    return NextResponse.json({ ok: true, reference: `ELN-${String(row.id).padStart(5, "0")}` });
  } catch (err) {
    console.error("[contact] insert failed", err);
    return NextResponse.json({ ok: false, message: "We couldn't save your inquiry right now. Please try again or email us directly." }, { status: 500 });
  }
}

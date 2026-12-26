"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Paperclip } from "lucide-react";
import { Field, Input, Textarea, Honeypot } from "@/components/forms/FormKit";
import { Button } from "@/components/ui/Button";
import { careerSchema, fieldErrors, FILE_ACCEPT, MAX_FILE_BYTES, MAX_FILE_LABEL, ALLOWED_FILE_TYPES } from "@/lib/validation";

const empty = { fullName: "", email: "", role: "", portfolioUrl: "", message: "" };

export function CareersForm({ defaultRole = "" }: { defaultRole?: string }) {
  const [v, setV] = useState({ ...empty, role: defaultRole });
  const [consent, setConsent] = useState(false);
  const [cv, setCv] = useState<File | null>(null);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof typeof empty) => (val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = careerSchema.safeParse({ ...v, consent });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }
    setStatus("submitting");
    const fd = new FormData();
    Object.entries(v).forEach(([k, val]) => fd.append(k, val));
    fd.append("consent", String(consent));
    fd.append("website", hp);
    fd.append("startedAt", String(startedAt.current));
    if (cv) fd.append("cv", cv);
    try {
      const res = await fetch("/api/careers", { method: "POST", body: fd });
      if (res.status === 413) {
        setStatus("error");
        setMessage(`Your upload is too large. Please keep files under ${MAX_FILE_LABEL}.`);
        return;
      }
      const data = (await res.json().catch(() => null)) as { ok: boolean; message?: string; errors?: Record<string, string> } | null;
      if (!data) {
        setStatus("error");
        setMessage("The server returned an unexpected response. Please try again.");
        return;
      }
      if (!res.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Something went wrong.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error — your application was not sent.");
    }
  };

  if (status === "success")
    return (
      <div role="status" className="surface rounded-[2rem] p-10 text-center">
        <CheckCircle2 size={48} className="mx-auto text-accent" strokeWidth={1.3} />
        <h3 className="display mt-5 text-3xl">Application received.</h3>
        <p className="text-muted mx-auto mt-3 max-w-md">Thank you for your interest in ELIANO. We review every application and will be in touch if there&apos;s a fit.</p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="relative space-y-6">
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" name="fullName" required error={errors.fullName}>
          <Input name="fullName" autoComplete="name" value={v.fullName} onChange={(e) => set("fullName")(e.target.value)} invalid={!!errors.fullName} />
        </Field>
        <Field label="Email" name="email" required error={errors.email}>
          <Input name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email")(e.target.value)} invalid={!!errors.email} />
        </Field>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Role or area of interest" name="role" required error={errors.role}>
          <Input name="role" placeholder="e.g. Frontend engineering" value={v.role} onChange={(e) => set("role")(e.target.value)} invalid={!!errors.role} />
        </Field>
        <Field label="Portfolio / LinkedIn URL" name="portfolioUrl" error={errors.portfolioUrl}>
          <Input name="portfolioUrl" type="url" placeholder="https://" value={v.portfolioUrl} onChange={(e) => set("portfolioUrl")(e.target.value)} invalid={!!errors.portfolioUrl} />
        </Field>
      </div>
      <Field label="Tell us about yourself" name="message" required error={errors.message}>
        <Textarea name="message" value={v.message} onChange={(e) => set("message")(e.target.value)} invalid={!!errors.message} />
      </Field>
      <Field label="CV (optional)" name="cv" error={errors.cv} hint={`PDF or DOC(X), max ${MAX_FILE_LABEL}.`}>
        <div className="flex items-center gap-3">
          <input
            id="cv"
            type="file"
            accept={FILE_ACCEPT}
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              if (f && (f.size > MAX_FILE_BYTES || !ALLOWED_FILE_TYPES.includes(f.type))) {
                setErrors((x) => ({ ...x, cv: `Please upload a PDF, DOC(X), PNG, JPG or TXT under ${MAX_FILE_LABEL}.` }));
                return;
              }
              setErrors((x) => ({ ...x, cv: "" }));
              setCv(f);
            }}
          />
          <label htmlFor="cv" className="surface inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm hover:border-[color:var(--accent)]">
            <Paperclip size={16} /> {cv ? cv.name : "Upload CV"}
          </label>
        </div>
      </Field>
      <label className="text-muted flex items-start gap-3 text-sm">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-[color:var(--accent)]" />
        <span>
          I agree that ELIANO may store my application data for recruitment purposes as described in the{" "}
          <Link href="/privacy" className="text-accent underline underline-offset-2">
            Privacy Policy
          </Link>
          . <span className="text-accent">*</span>
        </span>
      </label>
      {errors.consent && <p role="alert" className="text-sm text-[#e5484d]">{errors.consent}</p>}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" /> Sending…
            </span>
          ) : (
            "Submit application"
          )}
        </Button>
        <p aria-live="polite" className={`text-sm ${status === "error" ? "font-medium text-[#e5484d]" : "text-faint"}`}>
          {status === "error" ? message : ""}
        </p>
      </div>
    </form>
  );
}

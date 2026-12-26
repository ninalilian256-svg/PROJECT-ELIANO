"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Paperclip, X } from "lucide-react";
import { Field, Input, Textarea, Select, Chips, Honeypot } from "@/components/forms/FormKit";
import { Button } from "@/components/ui/Button";
import {
  BUDGETS,
  PROJECT_TYPES,
  TIMELINES,
  FILE_ACCEPT,
  MAX_FILE_BYTES,
  MAX_FILE_LABEL,
  ALLOWED_FILE_TYPES,
  contactSchema,
  fieldErrors,
} from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

const empty = { fullName: "", email: "", company: "", projectType: "", budget: "", timeline: "", description: "" };

export function ContactForm() {
  const [v, setV] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const startedAt = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof typeof empty) => (val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const pickFile = (f: File | null) => {
    if (!f) return setFile(null);
    if (f.size > MAX_FILE_BYTES) return setErrors((e) => ({ ...e, attachment: `Attachments must be ${MAX_FILE_LABEL} or smaller.` }));
    if (!ALLOWED_FILE_TYPES.includes(f.type)) return setErrors((e) => ({ ...e, attachment: "Unsupported file type. Use PDF, DOC(X), PNG, JPG or TXT." }));
    setErrors((e) => ({ ...e, attachment: "" }));
    setFile(f);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse({ ...v, consent });
    if (!parsed.success) {
      const fe = fieldErrors(parsed.error);
      setErrors(fe);
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      const first = Object.keys(fe)[0];
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    setMessage("");
    const fd = new FormData();
    Object.entries(v).forEach(([k, val]) => fd.append(k, val));
    fd.append("consent", String(consent));
    fd.append("website", hp);
    fd.append("startedAt", String(startedAt.current));
    if (file) fd.append("attachment", file);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      if (res.status === 413) {
        setStatus("error");
        setMessage(`Your upload is too large. Please keep attachments under ${MAX_FILE_LABEL}.`);
        return;
      }
      const data = (await res.json().catch(() => null)) as { ok: boolean; message?: string; errors?: Record<string, string>; reference?: string } | null;
      if (!data) {
        setStatus("error");
        setMessage("The server returned an unexpected response. Please try again.");
        return;
      }
      if (!res.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }
      setReference(data.reference ?? "");
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error — your inquiry was not sent. Please check your connection and try again.");
    }
  };

  if (status === "success")
    return (
      <div role="status" className="surface rounded-[2rem] p-10 text-center md:p-16">
        <CheckCircle2 size={56} className="mx-auto text-accent" strokeWidth={1.3} />
        <h2 className="display mt-6 text-4xl">Thank you, {v.fullName.split(" ")[0]}.</h2>
        <p className="text-muted mx-auto mt-4 max-w-md leading-relaxed">
          Your inquiry has been received and stored securely. We&apos;ll review it and reply to <strong>{v.email}</strong>.
        </p>
        {reference && (
          <p className="text-faint mt-4 text-sm">
            Reference: <span className="text-accent font-medium">{reference}</span>
          </p>
        )}
        <div className="mt-8">
          <Button
            variant="ghost"
            onClick={() => {
              setV(empty);
              setConsent(false);
              setFile(null);
              setStatus("idle");
              startedAt.current = Date.now();
            }}
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative space-y-7" aria-describedby="form-status">
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" name="fullName" required error={errors.fullName}>
          <Input name="fullName" autoComplete="name" value={v.fullName} onChange={(e) => set("fullName")(e.target.value)} invalid={!!errors.fullName} />
        </Field>
        <Field label="Business email" name="email" required error={errors.email}>
          <Input name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email")(e.target.value)} invalid={!!errors.email} />
        </Field>
      </div>
      <Field label="Company" name="company" error={errors.company}>
        <Input name="company" autoComplete="organization" value={v.company} onChange={(e) => set("company")(e.target.value)} />
      </Field>
      <Field label="Project type" name="projectType" required error={errors.projectType}>
        <Chips name="projectType" options={PROJECT_TYPES} value={v.projectType} onChange={set("projectType")} invalid={!!errors.projectType} />
      </Field>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Estimated budget" name="budget" required error={errors.budget}>
          <Select name="budget" options={BUDGETS} value={v.budget} onChange={set("budget")} invalid={!!errors.budget} />
        </Field>
        <Field label="Project timeline" name="timeline" required error={errors.timeline}>
          <Select name="timeline" options={TIMELINES} value={v.timeline} onChange={set("timeline")} invalid={!!errors.timeline} />
        </Field>
      </div>
      <Field label="Project description" name="description" required error={errors.description} hint={`${v.description.length}/5000 — goals, users, current situation, anything useful.`}>
        <Textarea name="description" value={v.description} maxLength={5000} onChange={(e) => set("description")(e.target.value)} invalid={!!errors.description} />
      </Field>

      <Field label="Attachment (optional)" name="attachment" error={errors.attachment} hint={`PDF, DOC(X), PNG, JPG or TXT — max ${MAX_FILE_LABEL}.`}>
        <div className="flex flex-wrap items-center gap-3">
          <input ref={fileInput} id="attachment" type="file" accept={FILE_ACCEPT} className="sr-only" onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
          <label htmlFor="attachment" className="surface inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm hover:border-[color:var(--accent)]">
            <Paperclip size={16} /> Choose file
          </label>
          {file && (
            <span className="text-muted inline-flex items-center gap-2 text-sm">
              {file.name} ({Math.round(file.size / 1024)} KB)
              <button
                type="button"
                aria-label="Remove attachment"
                onClick={() => {
                  setFile(null);
                  if (fileInput.current) fileInput.current.value = "";
                }}
                className="surface grid h-7 w-7 place-items-center rounded-full"
              >
                <X size={14} />
              </button>
            </span>
          )}
        </div>
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input
            id="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((x) => ({ ...x, consent: "" }));
            }}
            aria-invalid={!!errors.consent || undefined}
            className="mt-1 h-4 w-4 accent-[color:var(--accent)]"
          />
          <span className="text-muted leading-relaxed">
            I agree that ELIANO may store and process the information above to respond to my inquiry, as described in the{" "}
            <Link href="/privacy" className="text-accent underline underline-offset-2">
              Privacy Policy
            </Link>
            . <span className="text-accent">*</span>
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-2 text-sm text-[#e5484d]">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" /> Sending…
            </span>
          ) : (
            "Send inquiry"
          )}
        </Button>
        <p id="form-status" aria-live="polite" className={`text-sm ${status === "error" ? "font-medium text-[#e5484d]" : "text-faint"}`}>
          {status === "error" ? message : "Fields marked * are required."}
        </p>
      </div>
    </form>
  );
}

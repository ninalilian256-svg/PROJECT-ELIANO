"use client";
import type { ReactNode } from "react";

const base =
  "w-full rounded-2xl bg-transparent px-5 py-4 text-[0.98rem] outline-none transition-colors surface focus:!border-[color:var(--accent)] aria-[invalid=true]:!border-[#e5484d]";

export function Field({
  label,
  name,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
        {required && <span className="text-accent ml-1" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-faint mt-2 text-xs">{hint}</p>}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-[#e5484d]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement> & { name: string; invalid?: boolean }) {
  const { invalid, ...rest } = props;
  return <input id={props.name} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${props.name}-error` : undefined} className={base} {...rest} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string; invalid?: boolean }) {
  const { invalid, ...rest } = props;
  return <textarea id={props.name} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${props.name}-error` : undefined} className={`${base} min-h-40 resize-y`} {...rest} />;
}

export function Select({
  name,
  options,
  invalid,
  value,
  onChange,
}: {
  name: string;
  options: readonly string[];
  invalid?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <select
      id={name}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${name}-error` : undefined}
      className={`${base} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23B8D94A%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1.25rem_center] bg-no-repeat [&>option]:bg-[#122906] [&>option]:text-[#F6F8EE]`}
    >
      <option value="">Select…</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

/** Visually hidden honeypot field — humans never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function Chips({
  name,
  options,
  value,
  onChange,
  invalid,
}: {
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
}) {
  return (
    <div role="radiogroup" id={name} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${name}-error` : undefined} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            type="button"
            role="radio"
            aria-checked={on}
            key={o}
            onClick={() => onChange(o)}
            className={`rounded-full px-4 py-2.5 text-sm transition-colors ${on ? "bg-lime text-forest" : `surface hover:border-[color:var(--accent)] ${invalid ? "!border-[#e5484d]/60" : ""}`}`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

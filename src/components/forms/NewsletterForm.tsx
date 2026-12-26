"use client";
import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<{ status: "idle" | "loading" | "success" | "error"; msg?: string }>({ status: "idle" });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setState({ status: "error", msg: "Please enter a valid email address." });
    if (!consent) return setState({ status: "error", msg: "Please confirm you agree to receive emails." });
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, company: "" }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string };
      if (!res.ok || !data.ok) throw new Error(data.message || "Subscription failed.");
      setState({ status: "success", msg: data.message || "You're subscribed." });
      setEmail("");
    } catch (err) {
      setState({ status: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  };

  if (state.status === "success")
    return (
      <p role="status" className="surface rounded-2xl p-5 font-medium">
        ✓ {state.msg}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-lg">
      <div className="surface flex items-center gap-2 rounded-full p-1.5 pl-5">
        <label htmlFor="nl-email" className="sr-only">
          Email address
        </label>
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="min-w-0 flex-1 bg-transparent py-2 outline-none"
        />
        <button
          type="submit"
          disabled={state.status === "loading"}
          className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-sm font-medium text-ink disabled:opacity-60"
        >
          {state.status === "loading" && <Loader2 size={14} className="animate-spin" />}
          Subscribe
        </button>
      </div>
      <label className="text-muted mt-4 flex items-start gap-3 text-sm">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[color:var(--accent)]" />
        <span>
          I agree to receive occasional emails from ELIANO and can unsubscribe at any time. See our{" "}
          <a href="/privacy" className="text-accent underline underline-offset-2">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {state.status === "error" && (
        <p role="alert" className="mt-3 text-sm font-medium text-[#e5484d]">
          {state.msg}
        </p>
      )}
    </form>
  );
}

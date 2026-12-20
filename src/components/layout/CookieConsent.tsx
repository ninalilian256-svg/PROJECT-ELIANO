"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, X } from "lucide-react";

/**
 * Cookie consent. The site itself only uses essential storage.
 * Optional categories are stored here so analytics/marketing scripts can be
 * gated on `readConsent().analytics` etc. if you add them later.
 */
export type Consent = { essential: true; analytics: boolean; marketing: boolean; updatedAt: string };
const KEY = "eliano-consent-v1";
const OPEN_EVENT = "eliano:cookie-settings";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function CookieSettingsButton() {
  return (
    <button onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className="u-link hover:text-[color:var(--fg)]">
      Cookie preferences
    </button>
  );
}

export function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [modal, setModal] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) {
      const t = setTimeout(() => setBanner(true), 1800);
      return () => clearTimeout(t);
    }
    setAnalytics(c.analytics);
    setMarketing(c.marketing);
  }, []);

  useEffect(() => {
    const open = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setMarketing(c?.marketing ?? false);
      setModal(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const save = (a: boolean, m: boolean) => {
    const c: Consent = { essential: true, analytics: a, marketing: m, updatedAt: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(c));
    window.dispatchEvent(new CustomEvent("eliano:consent", { detail: c }));
    setBanner(false);
    setModal(false);
  };

  return (
    <>
      <AnimatePresence>
        {banner && !modal && (
          <motion.div
            role="region"
            aria-label="Cookie consent"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-3 bottom-3 left-3 z-[70] max-w-md rounded-3xl border border-white/10 bg-forest/90 p-6 text-cream shadow-2xl backdrop-blur-xl sm:left-auto sm:right-6 sm:bottom-6"
          >
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 shrink-0 text-lime" size={20} />
              <p className="text-sm leading-relaxed text-cream/75">
                We use essential storage to run this site. Optional analytics or marketing cookies are only used with your
                consent. Read our{" "}
                <Link href="/cookies" className="text-lime underline underline-offset-2">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={() => save(true, true)} className="rounded-full bg-lime px-4 py-2 text-sm font-medium text-forest">
                Accept all
              </button>
              <button onClick={() => save(false, false)} className="rounded-full border border-white/15 px-4 py-2 text-sm">
                Essential only
              </button>
              <button onClick={() => setModal(true)} className="rounded-full px-3 py-2 text-sm text-cream/70 underline-offset-2 hover:underline">
                Customise
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-title"
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-forest p-8 text-cream"
            >
              <div className="flex items-center justify-between">
                <h2 id="cookie-title" className="display text-2xl">
                  Cookie preferences
                </h2>
                <button aria-label="Close" onClick={() => setModal(false)} className="grid h-9 w-9 place-items-center rounded-full border border-white/15">
                  <X size={16} />
                </button>
              </div>
              <div className="mt-6 space-y-4">
                <Toggle label="Essential" desc="Required for core functionality such as remembering these preferences." checked disabled />
                <Toggle label="Analytics" desc="Helps us understand how the site is used. Not active unless enabled." checked={analytics} onChange={setAnalytics} />
                <Toggle label="Marketing" desc="Used to measure campaigns. Not active unless enabled." checked={marketing} onChange={setMarketing} />
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <button onClick={() => save(analytics, marketing)} className="rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-forest">
                  Save preferences
                </button>
                <button onClick={() => save(false, false)} className="rounded-full border border-white/15 px-5 py-2.5 text-sm">
                  Reject optional
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Toggle({
  label,
  desc,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className={`flex items-start justify-between gap-4 rounded-2xl border border-white/10 p-4 ${disabled ? "opacity-70" : "cursor-pointer"}`}>
      <span>
        <span className="block font-medium">{label}</span>
        <span className="mt-1 block text-sm text-cream/60">{desc}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-lime ${checked ? "bg-lime" : "bg-white/15"}`}
      >
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-forest transition-all ${checked ? "left-6" : "left-1 bg-cream"}`} />
      </span>
    </label>
  );
}

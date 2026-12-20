import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { CookieSettingsButton } from "@/components/layout/CookieConsent";

export const metadata: Metadata = { title: "Cookie Policy", description: "How ELIANO uses cookies and similar technologies." };

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" label="Cookie Policy" updated="To be confirmed">
      <p>This Cookie Policy explains how this website uses cookies and similar storage technologies.</p>
      <h2>1. What we use</h2>
      <ul>
        <li>
          <strong>Essential storage</strong> — remembers your cookie choices and whether the intro animation has played (local/session storage).
        </li>
        <li>
          <strong>Analytics</strong> — not currently active. If added, it will only load after you opt in.
        </li>
        <li>
          <strong>Marketing</strong> — not currently active. If added, it will only load after you opt in.
        </li>
      </ul>
      <h2>2. Managing your preferences</h2>
      <p>You can change your choices at any time:</p>
      <p>
        <span className="not-prose rounded-full border border-current px-4 py-2 text-sm">
          <CookieSettingsButton />
        </span>
      </p>
      <h2>3. Third-party content</h2>
      <p>Share links on article pages open external services only when you click them; they do not load third-party scripts on this site.</p>
      <h2>4. Changes</h2>
      <p>We will update this policy if our use of cookies changes.</p>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How ELIANO collects, uses and protects personal data." };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" label="Privacy Policy" updated="To be confirmed">
      <p>
        This Privacy Policy explains how {site.legalName} (&quot;ELIANO&quot;, &quot;we&quot;) collects and uses personal information when you visit
        this website or contact us.
      </p>
      <h2>1. Information we collect</h2>
      <ul>
        <li>Project inquiries: name, business email, company, project details and any file you choose to attach.</li>
        <li>Job applications: name, email, role of interest, portfolio link, message and optional CV.</li>
        <li>Newsletter: email address and the date you gave consent.</li>
        <li>Technical data: a one-way salted hash of your IP address, used only to prevent spam and abuse.</li>
      </ul>
      <h2>2. How we use information</h2>
      <p>We use this information to respond to inquiries, assess applications, send newsletters you requested, and keep the website secure.</p>
      <h2>3. Legal basis</h2>
      <p>[To be completed: e.g. consent, legitimate interests, or steps prior to entering a contract — depending on applicable law.]</p>
      <h2>4. Retention</h2>
      <p>[To be completed: define how long inquiries, applications and subscriber data are kept before deletion.]</p>
      <h2>5. Sharing</h2>
      <p>We do not sell personal data. [List any processors, such as hosting or email providers, once confirmed.]</p>
      <h2>6. Your rights</h2>
      <p>
        Depending on your location, you may have rights to access, correct, delete or restrict the processing of your data. Contact{" "}
        <a href={`mailto:${site.contact.privacyEmail}`}>{site.contact.privacyEmail}</a> to make a request.
      </p>
      <h2>7. Cookies</h2>
      <p>
        See our <a href="/cookies">Cookie Policy</a> for details on cookies and similar technologies.
      </p>
      <h2>8. Contact</h2>
      <p>
        Questions about this policy can be sent to <a href={`mailto:${site.contact.privacyEmail}`}>{site.contact.privacyEmail}</a>.
      </p>
    </LegalPage>
  );
}

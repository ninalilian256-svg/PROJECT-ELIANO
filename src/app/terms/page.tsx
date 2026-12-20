import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms governing use of the ELIANO website." };

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" label="Terms & Conditions" updated="To be confirmed">
      <p>These Terms govern your use of this website operated by {site.legalName}. By using the website you agree to these Terms.</p>
      <h2>1. Website content</h2>
      <p>
        Content on this website is provided for general information. Projects labelled as demonstrations are illustrative concepts and do not
        represent real client engagements.
      </p>
      <h2>2. Intellectual property</h2>
      <p>Unless stated otherwise, the content, design and brand assets on this website belong to ELIANO and may not be reused without permission.</p>
      <h2>3. Project engagements</h2>
      <p>Any services provided by ELIANO are governed by a separate written agreement. Nothing on this website constitutes a binding offer.</p>
      <h2>4. Liability</h2>
      <p>[To be completed with appropriate limitation of liability wording under applicable law.]</p>
      <h2>5. External links</h2>
      <p>We are not responsible for the content of external websites linked from this site.</p>
      <h2>6. Governing law</h2>
      <p>[To be completed: specify jurisdiction.]</p>
      <h2>7. Contact</h2>
      <p>
        Questions about these Terms: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}

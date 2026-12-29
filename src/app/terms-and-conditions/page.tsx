import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

// NOTE: Have these terms reviewed by a qualified legal professional for the
// jurisdictions Devsoftic operates in before relying on them.

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `The terms and conditions that govern use of the ${siteConfig.name} website.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const name = siteConfig.name;
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      updated="December 15, 2026"
      intro={`These terms govern your use of the ${name} website. By using the website, you agree to them.`}
    >
      <h2>1. About these terms</h2>
      <p>
        These Terms &amp; Conditions apply to your use of {siteConfig.url} (the &quot;Website&quot;), operated by{" "}
        {name} (&quot;Devsoftic&quot;, &quot;we&quot;, &quot;us&quot;). Any software development or other services we
        provide are governed by a separate written agreement, which takes precedence over these terms.
      </p>

      <h2>2. Use of the Website</h2>
      <ul>
        <li>You may use the Website for lawful purposes only.</li>
        <li>You must not attempt to disrupt, damage or gain unauthorized access to the Website or its systems.</li>
        <li>You must not submit false, misleading or malicious information through our forms.</li>
      </ul>

      <h2>3. Intellectual property</h2>
      <p>
        The Website&apos;s content, design, logo and branding are owned by or licensed to {name} and are protected by
        intellectual property laws. You may view and share pages for personal, non-commercial purposes, but you may
        not copy, modify or republish substantial parts of the Website without our written permission.
      </p>

      <h2>4. Information on the Website</h2>
      <p>
        We aim to keep the Website accurate and up to date, but its content is provided for general information only.
        It does not constitute professional advice or a binding offer. Proposals, prices and timelines are confirmed
        only in a written agreement.
      </p>

      <h2>5. Enquiries</h2>
      <p>
        Submitting an enquiry does not create a contract or obligate either party. Information you submit is handled
        in line with our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>6. Third-party links</h2>
      <p>
        The Website may link to third-party websites. We are not responsible for their content, policies or
        practices.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {name} is not liable for any indirect or consequential loss arising
        from your use of the Website. The Website is provided &quot;as is&quot; without warranties of any kind.
        Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of the Website after changes are published means
        you accept the updated terms.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about these terms? Please <Link href="/contact">contact us</Link>.
      </p>
    </LegalPage>
  );
}

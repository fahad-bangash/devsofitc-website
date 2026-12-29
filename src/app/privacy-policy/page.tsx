import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

// NOTE: Have this policy reviewed by a qualified legal professional for the
// jurisdictions Devsoftic operates in before relying on it.

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects personal information submitted through devsoftic.com.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const name = siteConfig.name;
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="December 15, 2026"
      intro={`This policy explains how ${name} handles personal information when you visit our website or contact us.`}
    >
      <h2>1. Who we are</h2>
      <p>
        {name} (&quot;Devsoftic&quot;, &quot;we&quot;, &quot;us&quot;) provides software development and IT
        services. This policy applies to information collected through {siteConfig.url} (the &quot;Website&quot;).
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide:</strong> when you submit our contact form, we collect your name, email
          address, phone number, and optionally your company name, the service you&apos;re interested in, your budget
          range and your project description.
        </li>
        <li>
          <strong>Technical information:</strong> like most websites, our hosting infrastructure may process basic
          technical data such as IP address, browser type and pages visited, for security and performance purposes.
        </li>
      </ul>

      <h2>3. How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and discuss potential projects.</li>
        <li>To prepare proposals and provide the services you request.</li>
        <li>To protect the Website against spam, abuse and security threats.</li>
        <li>To improve the Website and our services.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>4. Legal basis</h2>
      <p>
        Where applicable law requires a legal basis, we process your information to take steps at your request before
        entering into a contract, for our legitimate interests in running and securing our business, or with your
        consent.
      </p>

      <h2>5. Sharing your information</h2>
      <p>
        We share information only with trusted service providers who help us operate the Website and manage
        enquiries (for example, hosting, email delivery and customer relationship tools), and only as needed for
        those purposes. We may also disclose information where required by law.
      </p>

      <h2>6. Cookies</h2>
      {siteConfig.google.analyticsId ? (
        <p>
          With your permission, the Website uses Google Analytics, loaded through Google Tag Manager, to understand which pages are visited and how visitors
          find us. Google Analytics sets cookies and processes technical data such as your browser type, approximate
          location and the pages you view. It loads only if you choose &quot;Accept&quot;, and you can change your
          choice at any time with &quot;Cookie settings&quot; at the bottom of every page. All other cookies and similar
          technologies are limited to those necessary for the Website to function securely.
        </p>
      ) : (
        <p>
          The Website uses only the cookies and similar technologies that are necessary for it to function securely. If
          we introduce analytics or marketing cookies in the future, we will update this policy and request consent
          where required.
        </p>
      )}

      <h2>7. Data retention</h2>
      <p>
        We keep enquiry information only for as long as needed to respond to you, manage any resulting business
        relationship, and meet legal obligations, after which it is deleted or anonymized.
      </p>

      <h2>8. Security</h2>
      <p>
        We use reasonable technical and organizational measures to protect personal information, including encrypted
        connections (HTTPS). No method of transmission over the internet is completely secure, however.
      </p>

      <h2>9. Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete or restrict the use of your
        personal information, or to object to its processing. To make a request, please{" "}
        <Link href="/contact">contact us</Link>.
      </p>

      <h2>10. International transfers</h2>
      <p>
        We work with clients worldwide, so your information may be processed in countries other than your own. Where
        required, we take appropriate steps to protect it.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &quot;Last updated&quot; date above shows when it was last
        revised.
      </p>

      <h2>12. Contact</h2>
      <p>
        If you have questions about this policy or your personal information, please reach us through our{" "}
        <Link href="/contact">contact page</Link>
        {siteConfig.contact.email ? (
          <>
            {" "}or by email at <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          </>
        ) : null}
        .
      </p>
    </LegalPage>
  );
}

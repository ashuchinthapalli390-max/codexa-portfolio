import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT, DOMAIN } from "@/config/agency";

export const metadata = {
  title: "Terms of Service — CodeXa Agency",
  description: "The terms that apply to your use of the CodeXa Agency main website.",
};

const email = (purpose: string) => CONTACT.find((c) => c.purpose === purpose)!.email;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These Terms of Service apply to your use of the CodeXa Agency main website at ${DOMAIN}. By using the website you agree to these terms. If you do not agree, please do not use the website.`}
      sections={[
        {
          h: "About the website",
          p: [
            "The website provides information about CodeXa Agency, its services, products, research, internships, careers and leadership. It does not sell anything and has no accounts, payments or application forms.",
          ],
        },
        {
          h: "Acceptable use",
          p: ["You may browse the website and share links to it. You agree not to:"],
          list: [
            "use the website in a way that breaks any law or harms others;",
            "try to gain unauthorised access to the website, its servers or connected systems;",
            "interfere with the website, for example by overloading it, scraping it at scale or introducing malicious code;",
            "pretend to be CodeXa Agency or any member of our team.",
          ],
        },
        {
          h: "Intellectual property",
          p: [
            "The CodeXa name, logo, text, graphics, 3D scenes, videos and code on this website belong to CodeXa Agency or its licensors and are protected by law.",
            "You may not copy, modify, republish or use them for commercial purposes without our written permission. Third-party names and logos shown on the site belong to their owners.",
          ],
        },
        {
          h: "Services and engagements",
          p: [
            "Information about our services is a general description, not an offer. Any project, internship or other engagement with CodeXa is governed by a separate agreement or by the terms shown on the relevant CodeXa site.",
          ],
        },
        {
          h: "Products and other CodeXa sites",
          p: [
            "Product information is provided for reference; features, availability and status may change without notice. Login, contact, internships, applications, the store, docs and dashboards run on separate CodeXa sites, which have their own terms.",
          ],
        },
        {
          h: "External links",
          p: ["The website may link to third-party websites. We do not control them and are not responsible for their content, policies or practices."],
        },
        {
          h: "No warranty",
          p: [
            "The website is provided \"as is\" and \"as available\". We try to keep it accurate and online, but we do not guarantee that it is complete, current, error-free or always available.",
          ],
        },
        {
          h: "Limitation of liability",
          p: [
            "To the extent permitted by law, CodeXa Agency is not liable for any indirect or consequential loss, or for any loss arising from your use of, or reliance on, the website or its content.",
          ],
        },
        {
          h: "Changes to these terms",
          p: ["We may update these terms from time to time. The date at the top shows when they last changed. Continuing to use the website after a change means you accept the updated terms."],
        },
        {
          h: "Governing law",
          p: ["These terms are governed by the laws of India. Any dispute relating to the website is subject to the jurisdiction of the courts of India."],
        },
        {
          h: "Contact",
          p: [`Questions about these terms can be sent to ${email("General Inquiries")}.`],
        },
      ]}
    />
  );
}

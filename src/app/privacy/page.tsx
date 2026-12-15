import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT, DOMAIN } from "@/config/agency";

export const metadata = {
  title: "Privacy Policy — CodeXa Agency",
  description: "How CodeXa Agency collects, uses and protects information on its main website.",
};

const email = (purpose: string) => CONTACT.find((c) => c.purpose === purpose)!.email;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This Privacy Policy explains what information CodeXa Agency ("CodeXa", "we", "us") collects when you visit our main website at ${DOMAIN}, how we use it, and the choices you have. The main website is an information site: it has no sign-up, payment or application forms.`}
      sections={[
        {
          h: "Who we are",
          p: [
            `CodeXa Agency is a technology agency operating from India. We are responsible for the information described in this policy. You can reach us at ${email("General Inquiries")}.`,
          ],
        },
        {
          h: "Information we collect",
          p: ["You can browse the main website without creating an account or giving us your name. We collect only the following:"],
          list: [
            "Information you send us: when you email one of our addresses, we receive your email address, your name if you include it, and the contents of your message and any attachments.",
            "Usage information: basic, aggregated details about how the site is used, such as pages visited, approximate region, device and browser type, and referring page. This is collected through Google Analytics for Firebase.",
            "Technical information: our hosting provider receives standard request data such as IP address, browser type and request time, which is needed to deliver the website and protect it from abuse.",
          ],
        },
        {
          h: "How we use information",
          p: ["We use the information above only to:"],
          list: [
            "reply to your emails and questions;",
            "keep the website running, secure and free of abuse;",
            "understand which pages are useful so we can improve the site;",
            "comply with legal obligations.",
          ],
        },
        {
          h: "Legal basis",
          p: [
            "We process your information with your consent (for example when you choose to email us), for our legitimate interest in operating and improving the website, and where the law requires it. We handle personal data in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023.",
          ],
        },
        {
          h: "Sharing",
          p: ["We do not sell or rent personal information. We share it only with:"],
          list: [
            "service providers that host the website, deliver email and provide analytics, who process data on our behalf;",
            "authorities, when the law requires it or to protect our rights, users or the public.",
          ],
        },
        {
          h: "Cookies and similar technologies",
          p: [
            "The website uses a small amount of browser storage, for example to remember that you have already watched the intro animation during your visit, and analytics cookies set by Google Analytics for Firebase. See our Cookie Policy for details and for how to turn them off.",
          ],
        },
        {
          h: "Third-party services",
          p: [
            "The website loads fonts from Google Fonts and analytics from Google. These providers may receive your IP address and browser details when the page loads. Their own privacy policies apply to that data.",
          ],
        },
        {
          h: "Other CodeXa sites",
          p: [
            "Login, contact, internships, applications, the store and dashboards run on separate CodeXa sites. Information you give there is handled under the privacy notice shown on each of those sites.",
          ],
        },
        {
          h: "Data retention",
          p: [
            "We keep emails for as long as needed to answer you and to keep a record of our conversation, and then delete them. Analytics data is kept in aggregated form and for the retention period set in our analytics account.",
          ],
        },
        {
          h: "Data security",
          p: [
            `We use reasonable technical and organisational measures, including encrypted connections (HTTPS), to protect information. No method of transmission over the internet is fully secure. If you find a security issue, please report it to ${email("Security")}.`,
          ],
        },
        {
          h: "Your rights",
          p: ["Subject to applicable law, you can ask us to:"],
          list: [
            "tell you what personal information we hold about you;",
            "correct information that is wrong or incomplete;",
            "delete your information;",
            "withdraw consent you have given.",
          ],
        },
        {
          h: "Children",
          p: ["The website is not directed at children under 18, and we do not knowingly collect their personal information."],
        },
        {
          h: "Changes to this policy",
          p: ["We may update this policy from time to time. The date at the top shows when it last changed. Significant changes will be highlighted on this page."],
        },
        {
          h: "Contact and grievances",
          p: [
            `To use your rights or raise a concern about how we handle your information, email ${email("General Inquiries")}. We aim to reply within 30 days.`,
          ],
        },
      ]}
    />
  );
}

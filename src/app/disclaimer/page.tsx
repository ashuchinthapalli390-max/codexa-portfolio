import { LegalPage } from "@/components/site/LegalPage";
import { DOMAIN } from "@/config/agency";

export const metadata = {
  title: "Disclaimer — CodeXa Agency",
  description: "Limits on the information published on the CodeXa Agency main website.",
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      intro={`The information on the CodeXa Agency main website at ${DOMAIN} is published in good faith for general information only. Please read this disclaimer before relying on it.`}
      sections={[
        {
          h: "General information",
          p: [
            "Content about our services, products, research, internships and careers is a general description. It is not professional, legal, financial or technical advice for your specific situation.",
          ],
        },
        {
          h: "Accuracy",
          p: [
            "We work to keep the website accurate and up to date, but we make no guarantee that all information is complete, current or free of errors. We may change content at any time without notice.",
          ],
        },
        {
          h: "Products and research",
          p: [
            "Products, features and research areas may be in development, in beta or changed over time. Their description on this website does not promise availability, timelines or specific results.",
          ],
        },
        {
          h: "Internships and careers",
          p: [
            "Information about internships and open roles is indicative. Final details, eligibility and selection are set out on the relevant CodeXa site and in the offer or agreement you receive.",
          ],
        },
        {
          h: "External links",
          p: [
            "Links to third-party websites are provided for convenience. We do not endorse and are not responsible for the content, accuracy or practices of those websites.",
          ],
        },
        {
          h: "Names and trademarks",
          p: [
            "Technology names and logos shown on the website, such as frameworks and platforms we work with, belong to their respective owners. Showing them does not imply endorsement by, or partnership with, those owners.",
          ],
        },
        {
          h: "Limitation",
          p: [
            "Any action you take based on information on this website is at your own risk. To the extent permitted by law, CodeXa Agency is not liable for any loss or damage arising from it. See our Terms of Service for more.",
          ],
        },
      ]}
    />
  );
}

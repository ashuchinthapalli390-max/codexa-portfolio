import { LegalPage } from "@/components/site/LegalPage";
import { DOMAIN } from "@/config/agency";

export const metadata = {
  title: "Cookie Policy — CodeXa Agency",
  description: "Which cookies and browser storage the CodeXa Agency main website uses, and how to control them.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro={`This Cookie Policy explains how the CodeXa Agency main website at ${DOMAIN} uses cookies and similar browser storage, and how you can control them.`}
      sections={[
        {
          h: "What cookies are",
          p: [
            "Cookies are small text files a website stores in your browser. Similar technologies, such as session storage, keep small pieces of information in your browser for a short time. They help a site work and show how it is used.",
          ],
        },
        {
          h: "What we use",
          p: ["The main website uses only a small set:"],
          list: [
            "Essential session storage: remembers that you have already seen the opening intro animation, so it is not replayed on every page during your visit. It is cleared when you close the tab.",
            "Analytics cookies: Google Analytics for Firebase sets cookies (such as _ga) to count visits and see which pages are used, in aggregated form. These help us improve the site.",
          ],
        },
        {
          h: "What we don't use",
          p: [
            "We do not use advertising or retargeting cookies, and we do not sell information collected through cookies. The main website has no login, so it sets no account or session cookies.",
          ],
        },
        {
          h: "Third parties",
          p: [
            "Fonts are loaded from Google Fonts and analytics from Google. When your browser contacts these services they receive standard request data such as your IP address. Google's privacy policy applies to that data.",
          ],
        },
        {
          h: "Managing cookies",
          p: ["You stay in control:"],
          list: [
            "Most browsers let you block or delete cookies in their settings. Blocking analytics cookies does not affect how the website works.",
            "You can install the Google Analytics opt-out browser add-on to stop Google Analytics from collecting data.",
            "Privacy extensions and ad blockers can also block analytics scripts.",
          ],
        },
        {
          h: "Other CodeXa sites",
          p: [
            "Login, dashboards and other CodeXa sites may use additional cookies, for example to keep you signed in. Each of those sites explains its own cookies.",
          ],
        },
        {
          h: "Changes",
          p: ["We will update this page if the cookies we use change. The date at the top shows when it last changed."],
        },
      ]}
    />
  );
}

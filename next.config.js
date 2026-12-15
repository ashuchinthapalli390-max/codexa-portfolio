// One shared .env for every CodeXa site lives in the folder that holds them all (see shared-env.js).
require("./shared-env")(require("path").resolve(__dirname, "../.."));
const { MAIN_URL, AUTH_URL, DASH_URL } = require("./site-urls");

/**
 * CodeXa main site — public agency details only: no login code, no forms, no applications.
 * Login lives on the auth site, dashboards on the dash site; apply / intern / store and the
 * other CodeXa sites are linked to. Public data (leadership, projects, certificate verify)
 * is served by this site's own read-only /api routes.
 */
const STORE_URL = "https://store.codxa-agency.online";
const CONTACT_URL = "https://contact.codxa-agency.online";
/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  env: {
    NEXT_PUBLIC_MAIN_URL: MAIN_URL,
    NEXT_PUBLIC_AUTH_URL: AUTH_URL,
    NEXT_PUBLIC_DASH_URL: DASH_URL,
  },
  async redirects() {
    const toDash = (source) => ({ source, destination: `${DASH_URL}${source}`, permanent: false });
    return [
      // old pages that are now on other CodeXa sites or merged into the homepage
      ...["/mobile", "/apps", "/update", "/app-update", "/download", "/downloads"].map((source) => ({
        source,
        destination: STORE_URL,
        permanent: false,
      })),
      { source: "/team", destination: "/#leadership", permanent: false },
      { source: "/team/:username", destination: "/#leadership", permanent: false },
      { source: "/profile/:username", destination: "/#leadership", permanent: false },
      { source: "/team-projects", destination: "/projects", permanent: false },
      // contact and leadership details live on the contact site
      ...["/contact", "/project-request/:path*", "/start-project", "/project/success"].map((source) => ({
        source,
        destination: CONTACT_URL,
        permanent: false,
      })),
      { source: "/leadership/:slug", destination: `${CONTACT_URL}/leadership/:slug`, permanent: false },
      { source: "/payment-policy", destination: "/terms", permanent: false },
      // common legal URLs
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/cookie-policy", destination: "/cookies", permanent: true },
      { source: "/legal", destination: "/privacy", permanent: false },
      { source: "/order/:path*", destination: "/", permanent: false },
      // login → auth site (query string such as ?redirect= is passed along)
      { source: "/login", destination: `${AUTH_URL}/login`, permanent: false },
      { source: "/admin/login", destination: `${AUTH_URL}/login`, permanent: false },
      // dashboards → dash site
      toDash("/dashboard/:path*"),
      toDash("/owner/:path*"),
      toDash("/admin/:path*"),
      toDash("/setup-account"),
      toDash("/feed/:path*"),
    ];
  },
  experimental: {
    serverComponentsExternalPackages: ["firebase-admin"],
  },
};

module.exports = nextConfig;

/** Where the other CodeXa sites live (set in next.config.js from site-urls.js). */
export const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3002";
export const DASH_URL = process.env.NEXT_PUBLIC_DASH_URL || "http://localhost:3003";
const dev = process.env.NODE_ENV !== "production";
export const APPLY_URL = process.env.NEXT_PUBLIC_APPLY_URL || (dev ? "http://localhost:3004" : "https://apply.codxa-agency.online");
export const INTERN_URL = process.env.NEXT_PUBLIC_INTERN_URL || (dev ? "http://localhost:3006" : "https://intern.codxa-agency.online");

/** Link for an ecosystem site; Apply and Intern point at the local servers during development. */
export function ecosystemHref(domain: string): string {
  if (domain.startsWith("apply.")) return APPLY_URL;
  if (domain.startsWith("intern.")) return INTERN_URL;
  return `https://${domain}`;
}

/** Login page on the auth site. `redirect` is a dash path to open after login. */
export function loginUrl(redirect?: string): string {
  if (!redirect) return `${AUTH_URL}/login`;
  return `${AUTH_URL}/login?redirect=${encodeURIComponent(redirect)}`;
}

/** Sign-up page on the auth site (public CodeXa account). */
export function registerUrl(): string {
  return `${AUTH_URL}/register`;
}

/** The dash page a signed-in user belongs on. */
export function portalUrl(role?: string | null): string {
  const path = role === "OWNER" ? "/owner" : role === "ADMIN" ? "/admin" : "/dashboard";
  return `${DASH_URL}${path}`;
}

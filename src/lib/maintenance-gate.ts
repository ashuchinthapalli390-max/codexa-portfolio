// Maintenance mode for this site, switched from the CodeXa admin console (Ecosystem page).
// Works in middleware (edge) and in server components. The state comes from the Dash API and is
// cached for 20 seconds; if Dash can't be reached the site simply stays open.
import { NextResponse, type NextRequest } from "next/server";

type State = Record<string, { on: boolean; message: string }>;
let cache: { at: number; sites: State } | null = null;

const DASH =
  (process.env.NEXT_PUBLIC_DASH_URL || (process.env.NODE_ENV === "production" ? "https://dash.codxa-agency.online" : "http://localhost:3003")).replace(/\/+$/, "");

export const MAINT_BYPASS_COOKIE = "cxa_maint_preview";

export async function maintenanceFor(site: string): Promise<{ on: boolean; message: string } | null> {
  const now = Date.now();
  if (!cache || now - cache.at > 20_000) {
    try {
      const r = await fetch(`${DASH}/api/public/maintenance`, { cache: "no-store", signal: AbortSignal.timeout(1500) });
      const d = await r.json();
      cache = { at: now, sites: d?.sites || {} };
    } catch {
      cache = { at: now, sites: cache?.sites || {} };
    }
  }
  const s = cache.sites[site];
  return s?.on ? s : null;
}

/**
 * Call at the top of middleware. Returns a response when the visitor should see the maintenance
 * page (or when a preview cookie is being set), otherwise null and the request carries on.
 * `?maintenance_preview=1` (the admin console's "Open" link) lets the team look at the real site.
 */
export async function maintenanceGate(req: NextRequest, site: string): Promise<NextResponse | null> {
  const path = req.nextUrl.pathname;
  if (path.startsWith("/api") || path.startsWith("/_next") || path === "/maintenance") return null;
  if (req.nextUrl.searchParams.get("maintenance_preview") === "1") {
    const res = NextResponse.next();
    res.cookies.set(MAINT_BYPASS_COOKIE, "1", { path: "/", maxAge: 60 * 60 * 4, sameSite: "lax" });
    return res;
  }
  if (req.cookies.get(MAINT_BYPASS_COOKIE)?.value === "1") return null;
  const m = await maintenanceFor(site);
  if (!m) return null;
  return NextResponse.rewrite(new URL("/maintenance", req.url), { headers: { "Cache-Control": "no-store", "Retry-After": "600" } });
}

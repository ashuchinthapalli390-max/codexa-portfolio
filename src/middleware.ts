import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { maintenanceGate } from "@/lib/maintenance-gate";

/** Main site: only the maintenance switch from the admin console. */
export async function middleware(req: NextRequest) {
  return (await maintenanceGate(req, "main")) || NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|api/|assets/|favicon|.*\\.(?:png|jpe?g|gif|svg|ico|webp|avif|glb|gltf|mp4|webm|woff2?|ttf|txt|xml|json)$).*)"],
};

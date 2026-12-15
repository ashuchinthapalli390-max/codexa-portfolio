import { NextRequest, NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mainOnly = searchParams.get("main") === "true";
  const publicOnly = searchParams.get("public") === "true";
  const featuredOnly = searchParams.get("featured") === "true";
  const category = searchParams.get("category") || undefined;
  const developerId = searchParams.get("developerId") || undefined;
  const search = searchParams.get("search") || undefined;

  try {
    const filter: any = {};
    if (mainOnly) filter.isMainProject = true;
    if (publicOnly) filter.isPublic = true;
    if (featuredOnly) filter.isFeatured = true;
    if (category) filter.category = category;
    if (developerId) filter.developerId = developerId;
    if (search) filter.search = search;

    const projects = await dataStore.getProjects(filter);
    return NextResponse.json(
      { success: true, projects },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
        },
      }
    );
  } catch (err: any) {
    console.error("[GET /api/projects]", err);
    const fallbackProjects = await dataStore.getProjects();
    return NextResponse.json(
      { success: true, projects: fallbackProjects },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
        },
      }
    );
  }
}

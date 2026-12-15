/**
 * /api/projects/[id]
 * GET: Get single project by ID or Slug
 * PATCH: Edit project. (Creators edit own; Owner can approve as Main Project or feature)
 * DELETE: Delete project (Creator or Owner)
 */
import { NextRequest, NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export const runtime = "nodejs";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const project = await dataStore.getProjectBySlug(params.id);
    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true, project });
  } catch (err: any) {
    console.error("[GET /api/projects/[id]]", err);
    return NextResponse.json({ error: "Failed to load project." }, { status: 500 });
  }
}

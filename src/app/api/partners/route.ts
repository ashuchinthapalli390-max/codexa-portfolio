import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const partnerships = await db.$queryRaw<any[]>`
      SELECT id, organization_name AS "organizationName", public_display_name AS "publicDisplayName",
             slug, category, short_description AS "shortDescription", detailed_description AS "detailedDescription",
             website_url AS "websiteUrl", discord_invite_url AS "discordInviteUrl", logo_url AS "logoUrl",
             status, start_date AS "startDate", expiry_date AS "expiryDate"
      FROM agency_partnerships
      WHERE status = 'ACTIVE' AND is_public = true
      ORDER BY public_display_name ASC
    `;
    const collaborations = await db.$queryRaw<any[]>`
      SELECT id, title, organization_name AS "organizationName", collaboration_type AS "collaborationType",
             summary, website_url AS "websiteUrl", discord_invite_url AS "discordInviteUrl", status
      FROM agency_collaborations
      WHERE status = 'ACTIVE' AND is_public = true
      ORDER BY created_at DESC
    `;
    const announcements = await db.$queryRaw<any[]>`
      SELECT id, title, content, destinations, created_at AS "createdAt"
      FROM agency_announcements
      WHERE is_published = true
      ORDER BY created_at DESC
      LIMIT 15
    `;
    return NextResponse.json(
      { ok: true, partnerships, collaborations, announcements },
      { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } }
    );
  } catch (err: any) {
    console.error("[GET /api/partners]", err?.message);
    return NextResponse.json({ ok: true, partnerships: [], collaborations: [], announcements: [] });
  }
}

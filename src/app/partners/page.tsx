import React from "react";
import { db } from "@/lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function OfficialPartnersPage() {
  let partnerships: any[] = [];
  let collaborations: any[] = [];
  try {
    partnerships = await db.$queryRaw<any[]>`
      SELECT id, public_display_name AS "publicDisplayName", category, short_description AS "shortDescription",
             website_url AS "websiteUrl", discord_invite_url AS "discordInviteUrl", logo_url AS "logoUrl"
      FROM agency_partnerships
      WHERE status = 'ACTIVE' AND is_public = true
      ORDER BY public_display_name ASC
    `;
    collaborations = await db.$queryRaw<any[]>`
      SELECT id, title, organization_name AS "organizationName", collaboration_type AS "collaborationType",
             summary, website_url AS "websiteUrl"
      FROM agency_collaborations
      WHERE status = 'ACTIVE' AND is_public = true
      ORDER BY created_at DESC
    `;
  } catch {
    partnerships = [];
    collaborations = [];
  }

  return (
    <main className="min-h-screen bg-[#070707] px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="space-y-3 border-b border-white/10 pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-500">CodeXa Ecosystem</p>
          <h1 className="text-3xl font-black tracking-tight sm:text-5xl">Official Partners & Collaborations</h1>
          <p className="max-w-2xl text-sm text-white/60">
            Verified technology, community, educational, and strategic partners synchronized live across CodeXa platforms and Discord.
          </p>
          <div className="pt-2">
            <Link href="/" className="text-xs font-semibold text-red-400 hover:text-red-300">← Back to CodeXa Agency</Link>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-bold tracking-wide text-white">Official Partners ({partnerships.length})</h2>
          {partnerships.length === 0 ? (
            <p className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-sm text-white/50">
              No public partners are currently listed. Apply via the official CodeXa Discord server or Contact portal.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {partnerships.map((p) => (
                <article key={p.id} className="rounded-2xl border border-white/10 bg-[#0d0d10] p-6">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-red-400">{p.category}</div>
                  <h3 className="mt-2 text-lg font-bold text-white">{p.publicDisplayName}</h3>
                  {p.shortDescription && <p className="mt-2 text-xs leading-relaxed text-white/65">{p.shortDescription}</p>}
                  <div className="mt-4 flex flex-wrap gap-3 text-xs">
                    {p.websiteUrl && (
                      <a href={p.websiteUrl} target="_blank" rel="noreferrer" className="rounded-lg bg-red-600/20 px-3 py-1.5 font-semibold text-red-300 hover:bg-red-600/30">
                        Visit Website
                      </a>
                    )}
                    {p.discordInviteUrl && (
                      <a href={p.discordInviteUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 px-3 py-1.5 text-white/80 hover:bg-white/5">
                        Discord Server
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold tracking-wide text-white">Active Collaborations ({collaborations.length})</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {collaborations.map((c) => (
              <article key={c.id} className="rounded-2xl border border-white/10 bg-[#0d0d10] p-6">
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/50">{c.collaborationType}</div>
                <h3 className="mt-1 text-base font-bold text-white">{c.title}</h3>
                <p className="text-xs text-red-400">{c.organizationName}</p>
                {c.summary && <p className="mt-2 text-xs text-white/65">{c.summary}</p>}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

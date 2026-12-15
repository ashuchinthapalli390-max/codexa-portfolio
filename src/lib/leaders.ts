"use client";

import { useEffect, useState } from "react";
import { LEADERSHIP, Leader } from "@/config/agency";

/** Public profile fields returned by /api/leadership/public. */
type PublicProfile = {
  username: string;
  headline?: string | null;
  bio?: string | null;
  publicBio?: string | null;
  quote?: string | null;
  mediaUrl?: string | null;
  objectPosition?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  portfolioUrl?: string | null;
  skills?: string[] | null;
};

export type LeaderView = Leader & {
  photo: string | null;
  bio: string | null;
  quote: string | null;
  objectPosition: string;
  expertiseAll: string[];
  socials: { label: string; href: string }[];
};

const FALLBACK_LOGO = "/assets/images/logo.jpeg";

function merge(l: Leader, p?: PublicProfile): LeaderView {
  const photo = p?.mediaUrl && p.mediaUrl !== FALLBACK_LOGO ? p.mediaUrl : null;
  const socials = [
    p?.linkedinUrl && { label: "LinkedIn", href: p.linkedinUrl },
    p?.githubUrl && { label: "GitHub", href: p.githubUrl },
    p?.portfolioUrl && { label: "Portfolio", href: p.portfolioUrl },
  ].filter(Boolean) as { label: string; href: string }[];
  const skills = (p?.skills || []).filter(Boolean);
  return {
    ...l,
    photo,
    bio: p?.publicBio || p?.bio || null,
    quote: p?.quote || null,
    objectPosition: p?.objectPosition || "50% 30%",
    expertiseAll: Array.from(new Set([...l.expertise, ...skills])).slice(0, 10),
    socials,
  };
}

/** Leadership from the site config, enriched with photos, bios and links from public profiles. */
export function useLeaders() {
  const [leaders, setLeaders] = useState<LeaderView[]>(() => LEADERSHIP.map((l) => merge(l)));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/leadership/public")
      .then((r) => r.json())
      .then((d) => {
        const byUser = new Map<string, PublicProfile>(
          (d.profiles || []).map((p: PublicProfile) => [String(p.username || "").toLowerCase(), p])
        );
        setLeaders(LEADERSHIP.map((l) => merge(l, l.username ? byUser.get(l.username) : undefined)));
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  return { leaders, loaded };
}

export const initials = (name: string) =>
  name
    .replace(/\./g, "")
    .split(" ")
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

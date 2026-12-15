/**
 * CodeXa Agency — Canonical Five-Track Internship & Schedule Configuration
 * Centralized Single Source of Truth (Client & Server Safe).
 * Database table `training_domains` mirrors this authoritative 5-track schema.
 */

export const INTERNSHIP_TIMEZONE = "Asia/Kolkata" as const;

export type TrackCode = "FSE" | "AIA" | "CSE" | "DIA" | "CDE";

export interface InternshipDurationOption {
  months: 1 | 2;
  label: "1 Month" | "2 Months";
  startDate: string; // YYYY-MM-DD (Asia/Kolkata)
  endDate: string;   // YYYY-MM-DD (Asia/Kolkata)
  startDateDisplay: string;
  endDateDisplay: string;
  timeZone: typeof INTERNSHIP_TIMEZONE;
}

export const INTERNSHIP_DURATIONS: readonly InternshipDurationOption[] = [
  {
    months: 1,
    label: "1 Month",
    startDate: "2026-12-14",
    endDate: "2027-01-13",
    startDateDisplay: "14 December 2026",
    endDateDisplay: "13 January 2027",
    timeZone: INTERNSHIP_TIMEZONE,
  },
  {
    months: 2,
    label: "2 Months",
    startDate: "2026-12-14",
    endDate: "2027-02-13",
    startDateDisplay: "14 December 2026",
    endDateDisplay: "13 February 2027",
    timeZone: INTERNSHIP_TIMEZONE,
  },
] as const;

export function getInternshipSchedule(months?: number | string | null): InternshipDurationOption {
  const num = typeof months === "string" ? parseInt(months, 10) : months;
  if (num === 1) return INTERNSHIP_DURATIONS[0];
  return INTERNSHIP_DURATIONS[1];
}

export interface InternshipDomainConfig {
  id: string;
  trackNumber: string;
  code: TrackCode;
  key: string;
  label: string;
  name: string;
  displayName: string;
  shortDescription: string;
  technologiesList: string[];
  technologiesSummary: string;
  durationMonths: 1 | 2;
  durationLabel: string;
  durationOptions: readonly string[];
  programmeDetails: string;
  isActive: boolean;
  aliases: string[];
}

export type WorkforceCategory = "LEARNING_INTERN" | "INTERN" | "EMPLOYEE";

export interface WorkforceRoleOption {
  value: WorkforceCategory;
  label: string;
  orgRole: "INTERN" | "EMPLOYEE";
  description: string;
}

export const CANONICAL_WORKFORCE_ROLES: WorkforceRoleOption[] = [
  {
    value: "LEARNING_INTERN",
    label: "Learning Intern",
    orgRole: "INTERN",
    description: "Intern enrolled in structured Dec 2026 technical track.",
  },
  {
    value: "INTERN",
    label: "Intern",
    orgRole: "INTERN",
    description: "Standard active operational intern.",
  },
  {
    value: "EMPLOYEE",
    label: "Employee",
    orgRole: "EMPLOYEE",
    description: "Core full-time or contract employee.",
  },
];

export const INTERNSHIP_DOMAINS: InternshipDomainConfig[] = [
  {
    id: "TRK01",
    trackNumber: "TRACK 01",
    code: "FSE",
    key: "fse",
    label: "AI-Powered Full Stack Engineering",
    name: "AI-Powered Full Stack Engineering",
    displayName: "TRACK 01 — FSE: AI-Powered Full Stack Engineering",
    shortDescription:
      "Architect modern frontend interfaces, scalable backend APIs, relational databases, and AI-enabled web applications ready for live deployment.",
    technologiesList: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Python",
      "Node.js",
      "Databases",
      "REST APIs",
      "AI Integrations",
      "Deployment",
    ],
    technologiesSummary:
      "HTML, CSS, JavaScript, React, Next.js, Python, Node.js, databases, REST APIs, AI integrations and deployment.",
    durationMonths: 2,
    durationLabel: "1 Month / 2 Months",
    durationOptions: ["1 Month", "2 Months"],
    programmeDetails:
      "Project-driven full-stack track covering Git workflows, code reviews, REST & database systems, AI API integration, and production shipping.",
    isActive: true,
    aliases: [
      "fse",
      "trk01",
      "track 01",
      "ai-powered full stack engineering",
      "ai powered full stack engineering",
      "full-stack development with ai",
      "full stack development with ai",
      "programming full stack — python",
      "programming full stack - python",
      "programming full stack — java",
      "programming full stack - java",
      "web development",
      "ui/ux design",
      "mobile app development",
      "fs_ai",
      "py",
      "java",
      "web",
      "uiux",
      "mobile",
    ],
  },
  {
    id: "TRK02",
    trackNumber: "TRACK 02",
    code: "AIA",
    key: "aia",
    label: "Agentic AI & Intelligent Automation",
    name: "Agentic AI & Intelligent Automation",
    displayName: "TRACK 02 — AIA: Agentic AI & Intelligent Automation",
    shortDescription:
      "Build intelligent AI assistants, retrieval-augmented pipelines, autonomous multi-step agents, and automated business workflows.",
    technologiesList: [
      "Python",
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "LLMs",
      "AI Agents",
      "RAG",
      "n8n",
      "Workflow Automation",
    ],
    technologiesSummary:
      "Python, Artificial Intelligence, Machine Learning fundamentals, Generative AI, LLMs, AI Agents, RAG, n8n and workflow automation.",
    durationMonths: 2,
    durationLabel: "1 Month / 2 Months",
    durationOptions: ["1 Month", "2 Months"],
    programmeDetails:
      "Hands-on track building LLM systems, retrieval pipelines, autonomous agents, and production workflow automations with n8n and Python.",
    isActive: true,
    aliases: [
      "aia",
      "trk02",
      "track 02",
      "agentic ai & intelligent automation",
      "agentic ai and intelligent automation",
      "ai & machine learning",
      "generative ai & ai agents",
      "ai & machine learning + generative ai & ai agents",
      "aiml",
      "ai9",
      "ag3",
      "automations",
    ],
  },
  {
    id: "TRK03",
    trackNumber: "TRACK 03",
    code: "CSE",
    key: "cse",
    label: "Cyber Defence & Security Engineering",
    name: "Cyber Defence & Security Engineering",
    displayName: "TRACK 03 — CSE: Cyber Defence & Security Engineering",
    shortDescription:
      "Master defensive security architecture, network hardening, Linux administration, authorized web penetration testing, SOC monitoring, and forensics.",
    technologiesList: [
      "Cybersecurity",
      "Networking",
      "Linux",
      "Ethical Hacking",
      "Web Application Security",
      "Penetration Testing",
      "SOC Fundamentals",
      "Digital Forensics",
    ],
    technologiesSummary:
      "Cybersecurity, Networking, Linux, Ethical Hacking, Web Application Security, authorized Penetration Testing, SOC fundamentals and Digital Forensics.",
    durationMonths: 2,
    durationLabel: "1 Month / 2 Months",
    durationOptions: ["1 Month", "2 Months"],
    programmeDetails:
      "Practical security engineering focused on Linux systems, vulnerability assessment, web application security testing, incident triage, and forensics.",
    isActive: true,
    aliases: [
      "cse",
      "trk03",
      "track 03",
      "cyber defence & security engineering",
      "cyber defense & security engineering",
      "cybersecurity",
      "ethical hacking",
      "cybersecurity — ethical hacking + penetration testing",
      "cybersecurity - ethical hacking + penetration testing",
      "penetration testing / bug bounty / vapt",
      "cy2",
      "eth",
      "pentest",
    ],
  },
  {
    id: "TRK04",
    trackNumber: "TRACK 04",
    code: "DIA",
    key: "dia",
    label: "Data Intelligence & Analytics",
    name: "Data Intelligence & Analytics",
    displayName: "TRACK 04 — DIA: Data Intelligence & Analytics",
    shortDescription:
      "Transform raw operational datasets into executive dashboards, statistical insights, and predictive models using Python, SQL, and Power BI.",
    technologiesList: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Data Science",
      "Power BI",
      "Data Visualization",
      "Predictive Analytics",
    ],
    technologiesSummary:
      "Python, SQL, Pandas, NumPy, Data Science, Power BI, Data Visualization and Predictive Analytics.",
    durationMonths: 2,
    durationLabel: "1 Month / 2 Months",
    durationOptions: ["1 Month", "2 Months"],
    programmeDetails:
      "Applied analytics track spanning relational querying, Python data wrangling, interactive Power BI reporting, and forecasting workflows.",
    isActive: true,
    aliases: [
      "dia",
      "trk04",
      "track 04",
      "data intelligence & analytics",
      "data intelligence and analytics",
      "data science",
      "data analytics",
      "power bi",
    ],
  },
  {
    id: "TRK05",
    trackNumber: "TRACK 05",
    code: "CDE",
    key: "cde",
    label: "Cloud & DevOps Engineering",
    name: "Cloud & DevOps Engineering",
    displayName: "TRACK 05 — CDE: Cloud & DevOps Engineering",
    shortDescription:
      "Design resilient cloud infrastructure, container orchestration pipelines, CI/CD automation, and production observability systems.",
    technologiesList: [
      "Linux",
      "Git",
      "GitHub",
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Cloud Deployment",
      "Monitoring",
    ],
    technologiesSummary:
      "Linux, Git, GitHub, AWS, Docker, Kubernetes fundamentals, CI/CD, cloud deployment and infrastructure monitoring.",
    durationMonths: 2,
    durationLabel: "1 Month / 2 Months",
    durationOptions: ["1 Month", "2 Months"],
    programmeDetails:
      "Cloud engineering track covering Linux servers, AWS services, Docker containers, Kubernetes orchestration basics, CI/CD workflows, and monitoring.",
    isActive: true,
    aliases: [
      "cde",
      "trk05",
      "track 05",
      "cloud & devops engineering",
      "cloud and devops engineering",
      "cloud & devops",
      "devops",
      "cloud engineering",
    ],
  },
];

export const ACTIVE_TRACK_NAMES = INTERNSHIP_DOMAINS.map((d) => d.name);

export function getTrackByCodeOrName(input?: string | null): InternshipDomainConfig | null {
  if (!input) return null;
  const cleaned = input.trim().toLowerCase();
  for (const track of INTERNSHIP_DOMAINS) {
    if (
      track.id.toLowerCase() === cleaned ||
      track.code.toLowerCase() === cleaned ||
      track.key === cleaned ||
      track.name.toLowerCase() === cleaned ||
      track.displayName.toLowerCase() === cleaned ||
      track.aliases.includes(cleaned)
    ) {
      return track;
    }
  }
  if (cleaned.includes("cloud") || cleaned.includes("devops") || cleaned.includes("kubernetes")) {
    return INTERNSHIP_DOMAINS[4];
  }
  if (cleaned.includes("data") || cleaned.includes("power bi") || cleaned.includes("analytics")) {
    return INTERNSHIP_DOMAINS[3];
  }
  if (cleaned.includes("cyber") || cleaned.includes("security") || cleaned.includes("ethical") || cleaned.includes("pentest")) {
    return INTERNSHIP_DOMAINS[2];
  }
  if (cleaned.includes("agentic") || cleaned.includes("automation") || cleaned.includes("machine learning") || cleaned.includes("generative ai") || cleaned.includes("rag")) {
    return INTERNSHIP_DOMAINS[1];
  }
  if (cleaned.includes("full") || cleaned.includes("stack") || cleaned.includes("web") || cleaned.includes("ui") || cleaned.includes("mobile") || cleaned.includes("python") || cleaned.includes("java")) {
    return INTERNSHIP_DOMAINS[0];
  }
  return null;
}

export function normalizeDomain(rawDomain?: string | null): string {
  const matched = getTrackByCodeOrName(rawDomain);
  return matched ? matched.name : INTERNSHIP_DOMAINS[0].name;
}

export function getDomainCode(rawDomain?: string | null): TrackCode {
  const matched = getTrackByCodeOrName(rawDomain);
  return matched ? matched.code : "FSE";
}

export function getDomainDurationMonths(_domainOrRaw?: string | null): number {
  return 2;
}

export function getDomainDurationLabel(_domainOrRaw?: string | null): string {
  return "2 Months";
}

export function getDomainsByDuration(_months: 1 | 2 | 3 | 6 | 9): InternshipDomainConfig[] {
  return INTERNSHIP_DOMAINS;
}

export function isCanonicalDomain(domainName: string): boolean {
  const lower = domainName.trim().toLowerCase();
  return INTERNSHIP_DOMAINS.some(
    (d) => d.name.toLowerCase() === lower || d.code.toLowerCase() === lower
  );
}

/**
 * Formats a date reliably in Asia/Kolkata timezone (e.g. "14 Dec 2026" or "14 December 2026").
 */
export function formatISTDate(val?: Date | string | null, style: "short" | "long" = "short"): string {
  if (!val) return "—";
  try {
    const d = typeof val === "string" ? new Date(val) : val;
    if (isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: style === "long" ? "long" : "short",
      year: "numeric",
      timeZone: INTERNSHIP_TIMEZONE,
    });
  } catch {
    return "—";
  }
}

export function getTodayISTDateKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: INTERNSHIP_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export interface InternshipCountdown {
  phase: "UPCOMING" | "ACTIVE" | "WINDOW_ENDED";
  daysUntilStart: number;
  daysRemaining: number;
  elapsedDays: number;
  totalDays: number;
  progressPercent: number;
  statusLabel: string;
}

/**
 * Computes schedule countdown strictly in Asia/Kolkata calendar days.
 * Never marks internship completed solely because endDate has passed.
 */
export function computeInternshipCountdown(
  startDate?: Date | string | null,
  endDate?: Date | string | null,
  completionRequirementsMet = false
): InternshipCountdown {
  const startKey = startDate ? getTodayISTDateKey(new Date(startDate)) : "2026-12-14";
  const endKey = endDate ? getTodayISTDateKey(new Date(endDate)) : "2027-02-13";
  const todayKey = getTodayISTDateKey();

  const toDayMs = (ymd: string) => new Date(`${ymd}T00:00:00Z`).getTime();
  const startMs = toDayMs(startKey);
  const endMs = toDayMs(endKey);
  const todayMs = toDayMs(todayKey);
  const dayMs = 86400000;

  const totalDays = Math.max(1, Math.round((endMs - startMs) / dayMs) + 1);

  if (todayMs < startMs) {
    const daysUntilStart = Math.max(1, Math.round((startMs - todayMs) / dayMs));
    return {
      phase: "UPCOMING",
      daysUntilStart,
      daysRemaining: totalDays,
      elapsedDays: 0,
      totalDays,
      progressPercent: 0,
      statusLabel: `Starts in ${daysUntilStart} day${daysUntilStart === 1 ? "" : "s"}`,
    };
  }

  if (todayMs <= endMs) {
    const elapsedDays = Math.max(1, Math.round((todayMs - startMs) / dayMs) + 1);
    const daysRemaining = Math.max(0, Math.round((endMs - todayMs) / dayMs));
    const progressPercent = Math.min(100, Math.max(0, Math.round((elapsedDays / totalDays) * 100)));
    return {
      phase: "ACTIVE",
      daysUntilStart: 0,
      daysRemaining,
      elapsedDays,
      totalDays,
      progressPercent,
      statusLabel: `${daysRemaining} day${daysRemaining === 1 ? "" : "s"} remaining`,
    };
  }

  return {
    phase: "WINDOW_ENDED",
    daysUntilStart: 0,
    daysRemaining: 0,
    elapsedDays: totalDays,
    totalDays,
    progressPercent: completionRequirementsMet ? 100 : 95,
    statusLabel: completionRequirementsMet
      ? "Programme requirements verified"
      : "End date passed — pending requirement verification",
  };
}

export function getWorkforceDisplayLabel(role?: string | null, workforceType?: string | null): string {
  if (role === "FOUNDER" || role === "OWNER") return "Founder";
  if (role === "CO_FOUNDER") return "Co-Founder";
  if (role === "CEO") return "CEO";
  if (role === "CTO") return "CTO";
  if (role === "HR") return "HR";
  if (role === "COO") return "COO";

  if (workforceType === "LEARNING_INTERN") return "Learning Intern";
  if (workforceType === "INTERN" || role === "INTERN") return "Intern";
  if (workforceType === "EMPLOYEE" || role === "EMPLOYEE") return "Employee";

  return role || "Member";
}

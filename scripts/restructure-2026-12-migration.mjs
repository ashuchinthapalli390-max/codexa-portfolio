#!/usr/bin/env node
/**
 * CodeXa Agency — Internship System Restructuring Migration Runner
 *
 * Modes:
 *   --dry-run (DEFAULT): Read-only validation against target PostgreSQL DB + local sources. Zero DB mutations.
 *   --apply --confirm-backup-verified: Applies DDL migration + ACID transactional restructuring.
 *
 * Usage:
 *   node scripts/restructure-2026-12-migration.mjs --dry-run --env "../site ide/.env"
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(new URL('../package.json', import.meta.url));
const { PrismaClient } = require('@prisma/client');
const { Client } = require('pg');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

const args = process.argv.slice(2);
const isApply = args.includes('--apply');
const confirmBackup = args.includes('--confirm-backup-verified');
const envArgIdx = args.indexOf('--env');
const customEnvPath = envArgIdx !== -1 ? args[envArgIdx + 1] : null;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envPath = customEnvPath ? path.resolve(process.cwd(), customEnvPath) : path.join(ROOT, '.env');

if (fs.existsSync(envPath)) {
  const parsed = dotenv.parse(fs.readFileSync(envPath, 'utf8'));
  if ((customEnvPath || !process.env.DATABASE_URL) && parsed.DATABASE_URL) {
    process.env.DATABASE_URL = parsed.DATABASE_URL;
  }
}

const targetDbUrl = process.env.DATABASE_URL;
if (!targetDbUrl) {
  console.error('ERROR: DATABASE_URL is not configured. Pass --env "<path>" or set DATABASE_URL.');
  process.exit(1);
}

if (isApply && !confirmBackup) {
  console.error('REFUSING --apply: pass --confirm-backup-verified only after verifying the backup and obtaining admin approval.');
  process.exit(1);
}

const BACKUP_DIR = path.join(ROOT, 'backups', 'pre-restructure-2026-12-03');
const MIGRATION_SQL_PATH = path.join(ROOT, 'prisma', 'migrations', '20261203000000_internship_restructuring', 'migration.sql');
const CSV_PATH = path.join(ROOT, 'CodeXa_Interns_Master_Details_39_Updated_2026-10-07.csv');

// ─── CANONICAL 5 TRACKS (Single Centralized DB Source of Truth) ───────────────
export const CANONICAL_5_TRACKS = [
  {
    id: 'TRK01',
    trackNumber: 'TRACK 01',
    code: 'FSE',
    name: 'AI-Powered Full Stack Engineering',
    displayName: 'TRACK 01 — FSE: AI-Powered Full Stack Engineering',
    durationMonths: 2,
    technologies: 'HTML, CSS, JavaScript, React, Next.js, Python, Node.js, databases, REST APIs, AI integrations and deployment.',
    description: 'End-to-end modern web & full-stack software engineering powered by AI workflows, Python/Node backends, databases, REST APIs and production cloud deployment.',
  },
  {
    id: 'TRK02',
    trackNumber: 'TRACK 02',
    code: 'AIA',
    name: 'Agentic AI & Intelligent Automation',
    displayName: 'TRACK 02 — AIA: Agentic AI & Intelligent Automation',
    durationMonths: 2,
    technologies: 'Python, Artificial Intelligence, Machine Learning fundamentals, Generative AI, LLMs, AI Agents, RAG, n8n and workflow automation.',
    description: 'Practical Generative AI, LLM application development, retrieval-augmented generation (RAG), multi-step AI agents and automated n8n workflows.',
  },
  {
    id: 'TRK03',
    trackNumber: 'TRACK 03',
    code: 'CSE',
    name: 'Cyber Defence & Security Engineering',
    displayName: 'TRACK 03 — CSE: Cyber Defence & Security Engineering',
    durationMonths: 2,
    technologies: 'Cybersecurity, Networking, Linux, Ethical Hacking, Web Application Security, authorized Penetration Testing, SOC fundamentals and Digital Forensics.',
    description: 'Defensive & offensive cybersecurity fundamentals including networking, Linux security, web application testing, SOC triage and digital forensics.',
  },
  {
    id: 'TRK04',
    trackNumber: 'TRACK 04',
    code: 'DIA',
    name: 'Data Intelligence & Analytics',
    displayName: 'TRACK 04 — DIA: Data Intelligence & Analytics',
    durationMonths: 2,
    technologies: 'Python, SQL, Pandas, NumPy, Data Science, Power BI, Data Visualization and Predictive Analytics.',
    description: 'SQL analytics, Python data engineering with Pandas and NumPy, interactive Power BI dashboards and predictive modeling.',
  },
  {
    id: 'TRK05',
    trackNumber: 'TRACK 05',
    code: 'CDE',
    name: 'Cloud & DevOps Engineering',
    displayName: 'TRACK 05 — CDE: Cloud & DevOps Engineering',
    durationMonths: 2,
    technologies: 'Linux, Git, GitHub, AWS, Docker, Kubernetes fundamentals, CI/CD, cloud deployment and infrastructure monitoring.',
    description: 'Cloud infrastructure, containerization with Docker, Kubernetes fundamentals, GitHub Actions CI/CD pipelines and production observability.',
  },
];

// ─── HISTORICAL 12 DOMAINS TO ARCHIVE ─────────────────────────────────────────
const LEGACY_12_DOMAINS = [
  { id: 'DOM01', code: 'FS_AI', name: 'Full-Stack Development with AI', durationMonths: 3 },
  { id: 'DOM02', code: 'PY', name: 'Programming Full Stack — Python', durationMonths: 6 },
  { id: 'DOM03', code: 'AIML', name: 'AI & Machine Learning', durationMonths: 6 },
  { id: 'DOM04', code: 'CY2', name: 'Cybersecurity', durationMonths: 2 },
  { id: 'DOM05', code: 'PENTEST', name: 'Cybersecurity — Ethical Hacking + Penetration Testing', durationMonths: 9 },
  { id: 'DOM06', code: 'AI9', name: 'AI & Machine Learning + Generative AI & AI Agents', durationMonths: 9 },
  { id: 'DOM07', code: 'ETH', name: 'Ethical Hacking', durationMonths: 6 },
  { id: 'DOM08', code: 'AG3', name: 'Generative AI & AI Agents', durationMonths: 3 },
  { id: 'DOM09', code: 'MOBILE', name: 'Mobile App Development', durationMonths: 3 },
  { id: 'DOM10', code: 'JAVA', name: 'Programming Full Stack — Java', durationMonths: 6 },
  { id: 'DOM11', code: 'UIUX', name: 'UI/UX Design', durationMonths: 3 },
  { id: 'DOM12', code: 'WEB', name: 'Web Development', durationMonths: 6 },
];

// ─── FINALIZED 39-INTERN ROSTER (SECTION 5) ───────────────────────────────────
// Schedule: 2 Months Internship | Start: 14 December 2026 | End: 13 February 2027 (Asia/Kolkata)
const START_DATE_ISO = '2026-12-14T00:00:00.000Z';
const END_DATE_ISO = '2027-02-13T00:00:00.000Z';

const FINALIZED_39_ROSTER = [
  { suffix: '001', fullName: 'Srideep Rajesh', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '002', fullName: 'B. Naga Yasaswini', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '003', fullName: 'Shaik Umar', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '004', fullName: 'A. Lakshmi Gayathri', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '005', fullName: 'Aparanji', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '006', fullName: 'Bukkisetti Bhargav Naidu', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '007', fullName: 'Byra Geethika', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '008', fullName: 'C Hemanth Kumar', domainCode: 'FSE', provisional: true, transferNote: 'Provisional domain transfer from UI/UX Design to FSE — pending administrator confirmation' },
  { suffix: '009', fullName: 'Gopu Pravallika Srilakshmi', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '010', fullName: 'Kanagala Lakshmi Pallavi', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '011', fullName: 'Maguluri Sai Ram Charan Mokshagna', domainCode: 'FSE', provisional: true, transferNote: 'Provisional domain transfer from Mobile App Development to FSE — pending administrator confirmation' },
  { suffix: '012', fullName: 'Neelam Aishwarya', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '013', fullName: 'Pragada Varun Tej', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '014', fullName: 'Pusapati Gayathri', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '015', fullName: 'Santhoshi Kandakatla', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '016', fullName: 'Shaik Izaz', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '017', fullName: 'Vallabharaju Sneha', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '018', fullName: 'Valluri Ganesh', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '019', fullName: 'Venkata Sai Harish Babu Gummadi', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '020', fullName: 'Bogadapati Priya Hasini', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '021', fullName: 'Gummadi Venkata Siva Gayatri', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '022', fullName: 'M Vardhan', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '023', fullName: 'M. Jayasri', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '024', fullName: 'N. Sri Bhargav Utshav', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '025', fullName: 'Shaik Farhana Kousar', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '026', fullName: 'Thota Anitha', domainCode: 'AIA', provisional: false, transferNote: null },
  { suffix: '027', fullName: 'Jaswanthi Reddy Pasam', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '028', fullName: 'Kolisetty Jaya Sai Krishna', domainCode: 'AIA', provisional: false, transferNote: null },
  { suffix: '029', fullName: 'Meenakshi', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '030', fullName: 'Yechuri Sarayu', domainCode: 'CSE', provisional: false, transferNote: null },
  { suffix: '031', fullName: 'Kakarla Rohith', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '032', fullName: 'Devarasetty Chiru Ram', domainCode: 'AIA', provisional: false, transferNote: null },
  { suffix: '033', fullName: 'Chinnam Likith Venkata Karthikeya', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '034', fullName: 'Gummalla Karthika Siri', domainCode: 'AIA', provisional: false, transferNote: null },
  { suffix: '035', fullName: 'SK Asiya', domainCode: 'AIA', provisional: false, transferNote: null },
  { suffix: '036', fullName: 'Shaik Arifa', domainCode: 'AIA', provisional: false, transferNote: null },
  { suffix: '037', fullName: 'Shaik Suhana', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '038', fullName: 'Shaik Noor Shamsh Thabre Alem Pashi', domainCode: 'FSE', provisional: false, transferNote: null },
  { suffix: '039', fullName: 'Shaik Bhadar Mahammad Thahir', domainCode: 'FSE', provisional: false, transferNote: 'Reassigned from CXA-INT-2026-046 to CXA-INT-2026-039; fee marked PAID via admin override without fabricated TXN ID' },
];

function verifyBackupIntegrity() {
  const manifestPath = path.join(BACKUP_DIR, 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Backup manifest not found at ${manifestPath}`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  for (const t of manifest.tables) {
    const filePath = path.join(BACKUP_DIR, t.file);
    const content = fs.readFileSync(filePath, 'utf8');
    const hash = crypto.createHash('sha256').update(content).digest('hex');
    if (hash !== t.sha256) {
      throw new Error(`Backup checksum verification failed for ${t.file}`);
    }
  }
  return { tableCount: manifest.tableCount, totalRows: manifest.totalRows, createdAt: manifest.createdAt };
}

function parseCsv(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const lines = [];
  let row = [], cur = '', inQ = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQ) {
      if (ch === '"' && clean[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else {
      if (ch === '"') inQ = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\r') {}
      else if (ch === '\n') { row.push(cur); lines.push(row); row = []; cur = ''; }
      else cur += ch;
    }
  }
  if (cur.length || row.length) { row.push(cur); lines.push(row); }
  const headers = lines[0];
  return lines.slice(1).filter(r => r.some(c => c.trim())).map(r => {
    const obj = {};
    headers.forEach((h, idx) => obj[h.trim()] = (r[idx] ?? '').trim());
    return obj;
  });
}

function loadCsvEnrichment() {
  if (!fs.existsSync(CSV_PATH)) return { byEmail: new Map(), byName: new Map() };
  const rows = parseCsv(fs.readFileSync(CSV_PATH, 'utf8'));
  const byEmail = new Map();
  const byName = new Map();
  const norm = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const r of rows) {
    if (r['Email']) byEmail.set(r['Email'].toLowerCase(), r);
    if (r['Filled Form Email']) byEmail.set(r['Filled Form Email'].toLowerCase(), r);
    if (r['Full Name']) byName.set(norm(r['Full Name']), r);
  }
  return { byEmail, byName, norm };
}

const prisma = new PrismaClient({ datasources: { db: { url: targetDbUrl } } });

async function main() {
  const backupInfo = verifyBackupIntegrity();
  const csv = loadCsvEnrichment();
  const trackMap = new Map(CANONICAL_5_TRACKS.map(t => [t.code, t]));

  // Read current live state safely via raw SQL (compatible before AND after DDL migration)
  const users = await prisma.$queryRawUnsafe(`SELECT * FROM "User"`);
  const emps = await prisma.$queryRawUnsafe(`SELECT * FROM "EmploymentProfile"`);
  const pays = await prisma.$queryRawUnsafe(`SELECT * FROM "PaymentRequest"`);
  const sessions = await prisma.$queryRawUnsafe(`SELECT id, "userId", "revokedAt" FROM "Session"`);
  const mobileSessions = await prisma.$queryRawUnsafe(`SELECT id, "userId" FROM "MobileSession"`);
  const adminIdentities = await prisma.$queryRawUnsafe(`SELECT id, "userId", email, role, "isActive" FROM "AdminLoginIdentity"`);
  const classesCountRes = await prisma.$queryRawUnsafe(`SELECT COUNT(*)::int AS cnt FROM "scheduled_classes"`);
  const assignmentsCountRes = await prisma.$queryRawUnsafe(`SELECT COUNT(*)::int AS cnt FROM "assignments"`);

  const empByEmpId = new Map(emps.map(e => [e.employeeId, e]));
  const empByUserId = new Map(emps.map(e => [e.userId, e]));
  const userById = new Map(users.map(u => [u.id, u]));
  const payByUserId = new Map();
  for (const p of pays) {
    if (!payByUserId.has(p.userId)) payByUserId.set(p.userId, []);
    payByUserId.get(p.userId).push(p);
  }

  // Build authoritative 39-intern migration plan
  const activePlans = [];
  const activeUserIds = new Set();

  for (const entry of FINALIZED_39_ROSTER) {
    const newInternId = `CXA-INT-2026-${entry.suffix}`;
    const sourceLookupId = entry.suffix === '039' ? 'CXA-INT-2026-046' : newInternId;
    const emp = empByEmpId.get(sourceLookupId);
    if (!emp) {
      throw new Error(`Missing EmploymentProfile for source ID ${sourceLookupId} (${entry.fullName})`);
    }
    const u = userById.get(emp.userId);
    if (!u || u.role !== 'INTERN') {
      throw new Error(`User mismatch or non-INTERN role for ${sourceLookupId}`);
    }
    activeUserIds.add(u.id);

    const track = trackMap.get(entry.domainCode);
    const uPays = payByUserId.get(u.id) || [];
    const primaryPay = uPays[0] || null;
    const csvRow = csv.byEmail.get(u.email.toLowerCase()) || csv.byName.get(csv.norm(entry.fullName)) || null;

    // Phone & WhatsApp: preserve registered DB phone (never overwrite Siva Gayatri's 7893345617 or Farhana's 9573154529 with outdated CSV entry)
    const phone = emp.phone || u.phone || csvRow?.['Phone / WhatsApp'] || csvRow?.['Filled Form Phone'] || null;
    const whatsappNumber = phone;
    const college = emp.college || csvRow?.['College'] || null;
    const collegeLocation = emp.collegeLocation || csvRow?.['College Location'] || null;
    const yearOfStudy = emp.yearOfStudy || csvRow?.['Year of Study'] || null;
    const academicBranch = emp.academicBranch || csvRow?.['Branch / Department'] || null;

    const isThahir = entry.suffix === '039';
    const targetPayStatus = isThahir ? 'APPROVED' : (primaryPay?.paymentStatus || 'APPROVED');

    activePlans.push({
      userId: u.id,
      username: u.username,
      fullName: entry.fullName,
      email: u.email,
      oldInternId: emp.employeeId,
      oldCsvInternId: csvRow?.['Intern ID'] || null,
      newInternId,
      referenceNumber: `CXA/INT/2026/${entry.suffix}`,
      oldDomain: emp.internshipDomain,
      oldDuration: emp.internshipDuration,
      trackId: track.id,
      domainCode: track.code,
      newDomainName: track.name,
      durationLabel: '2 Months',
      durationMonths: 2,
      startDate: START_DATE_ISO,
      endDate: END_DATE_ISO,
      college,
      collegeLocation,
      yearOfStudy,
      academicBranch,
      phone,
      whatsappNumber,
      paymentRequestId: primaryPay?.id || null,
      paymentReference: primaryPay?.referenceId || null,
      oldPaymentStatus: primaryPay?.paymentStatus || null,
      targetPaymentStatus: targetPayStatus,
      provisionalTransfer: entry.provisional,
      transferNote: entry.transferNote,
    });
  }

  // Verify domain distribution invariant
  const dist = { FSE: 0, AIA: 0, CSE: 0, DIA: 0, CDE: 0 };
  for (const p of activePlans) dist[p.domainCode]++;
  if (dist.FSE !== 26 || dist.AIA !== 6 || dist.CSE !== 7 || dist.DIA !== 0 || dist.CDE !== 0) {
    throw new Error(`Domain distribution check failed: ${JSON.stringify(dist)}`);
  }

  // Identify 15 INTERN accounts to disable & archive (non-active cohort)
  const disablePlans = users
    .filter(u => u.role === 'INTERN' && !activeUserIds.has(u.id))
    .map(u => {
      const emp = empByUserId.get(u.id);
      const uPays = payByUserId.get(u.id) || [];
      const primaryPay = uPays[0] || null;
      const category = emp ? 'DISABLED_PENDING_PAYMENT' : 'DISABLED_UNVERIFIED_OAUTH';
      const reason = emp
        ? `Removed from active roster: payment pending (${primaryPay?.referenceId || 'NO_REF'})`
        : 'Removed from active roster: unverified Google OAuth auto-provisioned non-roster account';
      return {
        userId: u.id,
        username: u.username,
        fullName: u.fullName,
        email: u.email,
        oldInternId: emp?.employeeId || null,
        oldDomain: emp?.internshipDomain || null,
        oldDuration: emp?.internshipDuration || null,
        college: emp?.college || null,
        phone: emp?.phone || u.phone || null,
        paymentReference: primaryPay?.referenceId || null,
        paymentStatus: primaryPay?.paymentStatus || null,
        archiveCategory: category,
        archiveReason: reason,
        empSnapshot: emp || null,
      };
    });

  // Ensure ZERO non-INTERN accounts are touched
  const preservedExecutives = users
    .filter(u => u.role !== 'INTERN')
    .map(u => ({ id: u.id, username: u.username, role: u.role, orgRole: u.orgRole, email: u.email, isActive: u.isActive }));

  const activeInternSessionCount = sessions.filter(s => !s.revokedAt && activeUserIds.has(s.userId)).length;
  const disabledInternSessionCount = sessions.filter(s => !s.revokedAt && disablePlans.some(d => d.userId === s.userId)).length;
  const adminIdentitiesToDeactivate = adminIdentities.filter(a => disablePlans.some(d => d.userId === a.userId));

  const dryRunSummary = {
    mode: isApply ? 'APPLY' : 'DRY_RUN',
    timezone: 'Asia/Kolkata',
    backupVerified: backupInfo,
    migrationSqlExists: fs.existsSync(MIGRATION_SQL_PATH),
    tracksCount: CANONICAL_5_TRACKS.length,
    domainDistribution: dist,
    activeInternsCount: activePlans.length,
    disabledAccountsCount: disablePlans.length,
    preservedNonInternsCount: preservedExecutives.length,
    preservedExecutives,
    thahirReassignment: activePlans.find(p => p.newInternId === 'CXA-INT-2026-039'),
    previous039Owner: disablePlans.find(d => d.oldInternId === 'CXA-INT-2026-039'),
    provisionalTransfers: activePlans.filter(p => p.provisionalTransfer).map(p => ({
      id: p.newInternId, name: p.fullName, from: p.oldDomain, to: p.newDomainName, branchKept: p.academicBranch, note: p.transferNote
    })),
    legacyTimetableArchive: {
      scheduledClassesToArchive: classesCountRes[0].cnt,
      assignmentsToArchive: assignmentsCountRes[0].cnt,
    },
    sessionsToRevoke: {
      activeInternSessions: activeInternSessionCount,
      disabledInternSessions: disabledInternSessionCount,
      adminIdentitiesToDeactivate: adminIdentitiesToDeactivate.map(a => ({ id: a.id, email: a.email })),
      mobileSessionsToDelete: mobileSessions.filter(m => disablePlans.some(d => d.userId === m.userId) || activeUserIds.has(m.userId)).length,
    },
    financialSummary: {
      paidActiveRosterCount: activePlans.filter(p => p.targetPaymentStatus === 'APPROVED').length,
      paidAmountInr: activePlans.filter(p => p.targetPaymentStatus === 'APPROVED').length * 450,
      archivedPendingCount: disablePlans.filter(d => d.paymentStatus === 'PENDING_PAYMENT').length,
    },
  };

  if (!isApply) {
    console.log(JSON.stringify(dryRunSummary, null, 2));
    return;
  }

  // ─── APPLY MODE (Requires --apply --confirm-backup-verified) ────────────────
  const ddl = fs.readFileSync(MIGRATION_SQL_PATH, 'utf8');
  const pgClient = new Client({ connectionString: targetDbUrl, ssl: { rejectUnauthorized: false } });
  await pgClient.connect();

  try {
    await pgClient.query('BEGIN');
    await pgClient.query(ddl);

    // 1. Archive legacy 12 domains into archived_domains
    for (const d of LEGACY_12_DOMAINS) {
      await pgClient.query(`
        INSERT INTO "archived_domains" ("id", "code", "name", "display_name", "duration_months", "description")
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT ("code") DO UPDATE SET "name" = EXCLUDED."name", "duration_months" = EXCLUDED."duration_months"
      `, [d.id, d.code, d.name, d.name, d.durationMonths, 'Archived legacy domain prior to Dec 2026 5-track restructuring']);
    }

    // 2. Replace active training_domains with exact 5 canonical tracks
    await pgClient.query(`UPDATE "training_domains" SET "is_active" = false`);
    for (const t of CANONICAL_5_TRACKS) {
      await pgClient.query(`
        INSERT INTO "training_domains" ("id", "code", "name", "display_name", "track_number", "technologies", "duration_months", "description", "is_active")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)
        ON CONFLICT ("code") DO UPDATE SET
          "name" = EXCLUDED."name",
          "display_name" = EXCLUDED."display_name",
          "track_number" = EXCLUDED."track_number",
          "technologies" = EXCLUDED."technologies",
          "duration_months" = EXCLUDED."duration_months",
          "description" = EXCLUDED."description",
          "is_active" = true,
          "updated_at" = CURRENT_TIMESTAMP
      `, [t.id, t.code, t.name, t.displayName, t.trackNumber, t.technologies, t.durationMonths, t.description]);
    }

    // 3. Disable & archive the 15 non-roster INTERN accounts FIRST so old ID CXA-INT-2026-039 is vacated cleanly
    for (const d of disablePlans) {
      const revokedSecretHash = bcrypt.hashSync(crypto.randomBytes(32).toString('hex'), 10);
      await pgClient.query(`
        INSERT INTO "archived_intern_records" ("id", "user_id", "username", "full_name", "email", "old_intern_id", "old_domain", "old_duration", "college", "phone", "payment_reference", "payment_status", "archive_category", "archive_reason", "snapshot_json")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15::jsonb)
        ON CONFLICT ("id") DO NOTHING
      `, [
        `arch_dis_${d.userId}`,
        d.userId, d.username, d.fullName, d.email, d.oldInternId, d.oldDomain, d.oldDuration, d.college, d.phone,
        d.paymentReference, d.paymentStatus, d.archiveCategory, d.archiveReason, JSON.stringify(d)
      ]);

      if (d.oldInternId) {
        await pgClient.query(`
          UPDATE "EmploymentProfile"
          SET "employeeId" = $1, "status" = 'ARCHIVED', "completion_status" = 'ARCHIVED', "updatedAt" = CURRENT_TIMESTAMP
          WHERE "userId" = $2 AND "employeeId" = $3
        `, [`ARCHIVED-${d.oldInternId}`, d.userId, d.oldInternId]);
      }

      await pgClient.query(`
        UPDATE "User"
        SET "isActive" = false, "mustChangePassword" = true, "passwordHash" = $1, "updatedAt" = CURRENT_TIMESTAMP
        WHERE "id" = $2 AND "role" = 'INTERN'
      `, [revokedSecretHash, d.userId]);

      await pgClient.query(`UPDATE "TeamProfile" SET "isPublic" = false, "updatedAt" = CURRENT_TIMESTAMP WHERE "userId" = $1`, [d.userId]);
      await pgClient.query(`UPDATE "AdminLoginIdentity" SET "isActive" = false WHERE "userId" = $1 AND "role" = 'INTERN'`, [d.userId]);
      await pgClient.query(`UPDATE "Session" SET "revokedAt" = CURRENT_TIMESTAMP WHERE "userId" = $1 AND "revokedAt" IS NULL`, [d.userId]);
      await pgClient.query(`DELETE FROM "MobileSession" WHERE "userId" = $1`, [d.userId]);
    }

    // 4. Migrate & enrich the 39 finalized active interns (rotating away from legacy shared password hashes)
    for (const p of activePlans) {
      const freshRandomHash = bcrypt.hashSync(crypto.randomBytes(32).toString('hex'), 10);

      await pgClient.query(`
        INSERT INTO "archived_intern_records" ("id", "user_id", "username", "full_name", "email", "old_intern_id", "old_csv_intern_id", "old_domain", "old_duration", "college", "phone", "payment_reference", "payment_status", "archive_category", "archive_reason", "snapshot_json")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, 'PRE_MIGRATION_SNAPSHOT', 'Pre-restructuring snapshot of active intern prior to Dec 2026 migration', $14::jsonb)
        ON CONFLICT ("id") DO NOTHING
      `, [
        `arch_pre_${p.userId}`,
        p.userId, p.username, p.fullName, p.email, p.oldInternId, p.oldCsvInternId, p.oldDomain, p.oldDuration,
        p.college, p.phone, p.paymentReference, p.oldPaymentStatus, JSON.stringify(p)
      ]);

      await pgClient.query(`
        INSERT INTO "intern_id_mappings" ("id", "user_id", "old_intern_id", "old_csv_intern_id", "new_intern_id", "old_domain", "new_domain_code", "is_provisional_transfer", "transfer_flag_note")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT ("new_intern_id") DO UPDATE SET
          "old_intern_id" = EXCLUDED."old_intern_id",
          "new_domain_code" = EXCLUDED."new_domain_code",
          "is_provisional_transfer" = EXCLUDED."is_provisional_transfer",
          "transfer_flag_note" = EXCLUDED."transfer_flag_note"
      `, [
        `map_${p.userId}`, p.userId, p.oldInternId, p.oldCsvInternId, p.newInternId,
        p.oldDomain, p.domainCode, p.provisionalTransfer, p.transferNote
      ]);

      await pgClient.query(`
        UPDATE "User" SET
          "fullName" = $1,
          "department" = $2,
          "phone" = $3,
          "passwordHash" = $4,
          "isActive" = true,
          "internServicePaymentPaid" = true,
          "mustChangePassword" = true,
          "updatedAt" = CURRENT_TIMESTAMP
        WHERE "id" = $5 AND "role" = 'INTERN'
      `, [p.fullName, p.newDomainName, p.phone, freshRandomHash, p.userId]);

      await pgClient.query(`
        UPDATE "TeamProfile" SET
          "displayName" = $1,
          "primaryRole" = $2,
          "updatedAt" = CURRENT_TIMESTAMP
        WHERE "userId" = $3
      `, [p.fullName, `Intern — ${p.newDomainName}`, p.userId]);

      await pgClient.query(`
        UPDATE "EmploymentProfile" SET
          "employeeId" = $1,
          "referenceNumber" = $2,
          "workforceType" = 'LEARNING_INTERN',
          "department" = $3,
          "designation" = $4,
          "internshipDomain" = $5,
          "domain_id" = $6,
          "domain_code" = $7,
          "internshipDuration" = $8,
          "internshipDurationMonths" = $9,
          "joiningDate" = $10::timestamp,
          "endDate" = $11::timestamp,
          "internshipStartDate" = $10::timestamp,
          "internshipEndDate" = $11::timestamp,
          "college" = COALESCE($12::text, "college"),
          "collegeLocation" = COALESCE($13::text, "collegeLocation"),
          "yearOfStudy" = COALESCE($14::text, "yearOfStudy"),
          "academicBranch" = COALESCE($15::text, "academicBranch"),
          "phone" = $16::text,
          "whatsapp_number" = $17::text,
          "provisional_transfer" = $18::boolean,
          "transfer_note" = $19::text,
          "schedule_terms_approved" = true,
          "completion_status" = 'IN_PROGRESS',
          "completion_requirements_met" = false,
          "status" = 'ACTIVE',
          "updatedAt" = CURRENT_TIMESTAMP
        WHERE "userId" = $20
      `, [
        p.newInternId, p.referenceNumber, p.newDomainName, `Intern — ${p.newDomainName}`,
        p.newDomainName, p.trackId, p.domainCode, p.durationLabel, p.durationMonths,
        p.startDate, p.endDate, p.college, p.collegeLocation, p.yearOfStudy, p.academicBranch,
        p.phone, p.whatsappNumber, p.provisionalTransfer, p.transferNote, p.userId
      ]);

      if (p.paymentRequestId) {
        if (p.newInternId === 'CXA-INT-2026-039') {
          await pgClient.query(`
            UPDATE "PaymentRequest" SET
              "internId" = $1,
              "employeeId" = $1,
              "userName" = $2,
              "domain" = $3,
              "paymentStatus" = 'APPROVED',
              "verificationSource" = 'ADMIN_OVERRIDE',
              "verifiedByName" = 'Founder / Admin Roster Restructuring',
              "verifiedAt" = CURRENT_TIMESTAMP,
              "paidAt" = COALESCE("paidAt", CURRENT_TIMESTAMP),
              "adminNotes" = 'Roster restructuring Dec 2026: Reassigned CXA-INT-2026-046 -> CXA-INT-2026-039 and marked PAID per finalized roster (no fabricated gateway TXN ID).',
              "updatedAt" = CURRENT_TIMESTAMP
            WHERE "id" = $4
          `, [p.newInternId, p.fullName, p.newDomainName, p.paymentRequestId]);
        } else {
          await pgClient.query(`
            UPDATE "PaymentRequest" SET
              "internId" = $1,
              "employeeId" = $1,
              "userName" = $2,
              "domain" = $3,
              "updatedAt" = CURRENT_TIMESTAMP
            WHERE "id" = $4
          `, [p.newInternId, p.fullName, p.newDomainName, p.paymentRequestId]);
        }
      }

      await pgClient.query(`UPDATE "Session" SET "revokedAt" = CURRENT_TIMESTAMP WHERE "userId" = $1 AND "revokedAt" IS NULL`, [p.userId]);
      await pgClient.query(`DELETE FROM "MobileSession" WHERE "userId" = $1`, [p.userId]);
    }

    // 5. Archive legacy Oct 24 timetable & assignments so old 12-domain sessions do not pollute active portal views
    await pgClient.query(`
      UPDATE "scheduled_classes" SET "status" = 'SUPERSEDED_LEGACY_DRAFT', "time_zone" = 'Asia/Kolkata', "updated_at" = CURRENT_TIMESTAMP
      WHERE "class_date" < '2026-12-14' OR "domain" NOT IN ('AI-Powered Full Stack Engineering', 'Agentic AI & Intelligent Automation', 'Cyber Defence & Security Engineering', 'Data Intelligence & Analytics', 'Cloud & DevOps Engineering')
    `);
    await pgClient.query(`
      UPDATE "assignments" SET "status" = 'SUPERSEDED_LEGACY', "updated_at" = CURRENT_TIMESTAMP
      WHERE "domain" NOT IN ('AI-Powered Full Stack Engineering', 'Agentic AI & Intelligent Automation', 'Cyber Defence & Security Engineering', 'Data Intelligence & Analytics', 'Cloud & DevOps Engineering')
    `);

    // 6. Write AuditLog entry
    await pgClient.query(`
      INSERT INTO "AuditLog" ("id", "actorId", "actorName", "action", "details", "createdAt")
      VALUES ($1, $2, 'System Migration', 'INTERNSHIP_SYSTEM_RESTRUCTURED', $3, CURRENT_TIMESTAMP)
    `, [
      `audit_restructure_${Date.now()}`,
      preservedExecutives.find(e => e.role === 'OWNER')?.id || null,
      JSON.stringify({ tracks: CANONICAL_5_TRACKS.map(t => t.code), activeInterns: activePlans.length, disabledAccounts: disablePlans.length, distribution: dist })
    ]);

    await pgClient.query('COMMIT');
  } catch (applyErr) {
    await pgClient.query('ROLLBACK').catch(() => {});
    throw applyErr;
  } finally {
    await pgClient.end();
  }

  console.log(JSON.stringify({ ...dryRunSummary, status: 'APPLIED_SUCCESSFULLY' }, null, 2));
}

main()
  .catch((err) => {
    console.error('[MIGRATION ERROR]', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

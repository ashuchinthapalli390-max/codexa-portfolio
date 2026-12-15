#!/usr/bin/env node
/**
 * CodeXa Agency — Internship Restructuring Rollback Utility
 *
 * Restores pre-migration User, EmploymentProfile, TeamProfile, PaymentRequest,
 * AdminLoginIdentity, scheduled_classes, and assignments from verified JSON backup.
 *
 * Usage:
 *   node scripts/rollback-restructure-2026-12.mjs --dry-run --env "../site ide/.env"
 *   node scripts/rollback-restructure-2026-12.mjs --execute --confirm-rollback --env "../site ide/.env"
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(new URL('../package.json', import.meta.url));
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

const args = process.argv.slice(2);
const isExecute = args.includes('--execute');
const confirm = args.includes('--confirm-rollback');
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

if (isExecute && !confirm) {
  console.error('REFUSING --execute: pass --confirm-rollback explicitly.');
  process.exit(1);
}

const BACKUP_DIR = path.join(ROOT, 'backups', 'pre-restructure-2026-12-03');
const manifest = JSON.parse(fs.readFileSync(path.join(BACKUP_DIR, 'manifest.json'), 'utf8'));

for (const t of manifest.tables) {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(path.join(BACKUP_DIR, t.file), 'utf8')).digest('hex');
  if (hash !== t.sha256) throw new Error(`Backup verification failed on ${t.file}`);
}

const loadBackup = (t) => JSON.parse(fs.readFileSync(path.join(BACKUP_DIR, 'tables', `${t}.json`), 'utf8'));

const users = loadBackup('User');
const emps = loadBackup('EmploymentProfile');
const pays = loadBackup('PaymentRequest');
const teams = loadBackup('TeamProfile');
const adminIds = loadBackup('AdminLoginIdentity');
const classes = loadBackup('scheduled_classes');
const assignments = loadBackup('assignments');

if (!isExecute) {
  console.log(JSON.stringify({
    mode: 'ROLLBACK_DRY_RUN',
    backupCreatedAt: manifest.createdAt,
    verifiedTables: manifest.tableCount,
    recordsReadyToRestore: {
      users: users.length,
      employmentProfiles: emps.length,
      paymentRequests: pays.length,
      teamProfiles: teams.length,
      adminIdentities: adminIds.length,
      scheduledClasses: classes.length,
      assignments: assignments.length,
    }
  }, null, 2));
  process.exit(0);
}

const asDate = (v) => (v ? new Date(v) : null);

const prisma = new PrismaClient({ datasources: { db: { url: targetDbUrl } } });
async function main() {
  await prisma.$transaction(async (tx) => {
    for (const u of users) {
      await tx.$executeRawUnsafe(`
        UPDATE "User" SET "fullName" = $1, "department" = $2, "phone" = $3, "passwordHash" = $4, "isActive" = $5,
        "mustChangePassword" = $6, "internServicePaymentPaid" = $7, "updatedAt" = $8
        WHERE "id" = $9
      `, u.fullName, u.department, u.phone, u.passwordHash, u.isActive, u.mustChangePassword, u.internServicePaymentPaid, asDate(u.updatedAt), u.id);
    }
    for (const e of emps) {
      await tx.$executeRawUnsafe(`
        UPDATE "EmploymentProfile" SET "employeeId" = $1, "referenceNumber" = $2, "department" = $3,
        "designation" = $4, "internshipDomain" = $5, "internshipDuration" = $6, "internshipDurationMonths" = $7,
        "joiningDate" = $8, "endDate" = $9, "internshipStartDate" = $10, "internshipEndDate" = $11,
        "college" = $12, "collegeLocation" = $13, "yearOfStudy" = $14, "academicBranch" = $15,
        "phone" = $16, "status" = $17, "updatedAt" = $18
        WHERE "id" = $19
      `, e.employeeId, e.referenceNumber, e.department, e.designation, e.internshipDomain,
        e.internshipDuration, e.internshipDurationMonths, asDate(e.joiningDate), asDate(e.endDate),
        asDate(e.internshipStartDate), asDate(e.internshipEndDate), e.college, e.collegeLocation,
        e.yearOfStudy, e.academicBranch, e.phone, e.status, asDate(e.updatedAt), e.id);
    }
    for (const p of pays) {
      await tx.$executeRawUnsafe(`
        UPDATE "PaymentRequest" SET "internId" = $1, "employeeId" = $2, "userName" = $3, "domain" = $4,
        "paymentStatus" = $5, "verificationSource" = $6, "verifiedByName" = $7, "verifiedAt" = $8,
        "paidAt" = $9, "adminNotes" = $10, "updatedAt" = $11
        WHERE "id" = $12
      `, p.internId, p.employeeId, p.userName, p.domain, p.paymentStatus, p.verificationSource,
        p.verifiedByName, asDate(p.verifiedAt), asDate(p.paidAt), p.adminNotes, asDate(p.updatedAt), p.id);
    }
    for (const t of teams) {
      await tx.$executeRawUnsafe(`UPDATE "TeamProfile" SET "isPublic" = $1, "displayName" = $2, "primaryRole" = $3 WHERE "id" = $4`, t.isPublic, t.displayName, t.primaryRole, t.id);
    }
    for (const a of adminIds) {
      await tx.$executeRawUnsafe(`UPDATE "AdminLoginIdentity" SET "isActive" = $1 WHERE "id" = $2`, a.isActive, a.id);
    }
    for (const c of classes) {
      await tx.$executeRawUnsafe(`UPDATE "scheduled_classes" SET "status" = $1 WHERE "id" = $2`, c.status, c.id);
    }
    for (const a of assignments) {
      await tx.$executeRawUnsafe(`UPDATE "assignments" SET "status" = $1 WHERE "id" = $2`, a.status, a.id);
    }
    await tx.$executeRawUnsafe(`UPDATE "training_domains" SET "is_active" = false WHERE "id" LIKE 'TRK%'`);
  }, { timeout: 120000 });
  console.log('ROLLBACK COMPLETED SUCCESSFULLY');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());

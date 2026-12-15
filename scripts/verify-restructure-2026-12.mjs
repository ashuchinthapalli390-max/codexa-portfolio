/**
 * CodeXa Agency — Comprehensive Live Restructuring Verification Suite
 * Validates live database invariants against Supabase production target.
 */

import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const prisma = new PrismaClient();

const EXPECTED_ROSTER = new Map([
  ["CXA-INT-2026-001", { name: "Srideep Rajesh", code: "FSE" }],
  ["CXA-INT-2026-002", { name: "B. Naga Yasaswini", code: "FSE" }],
  ["CXA-INT-2026-003", { name: "Shaik Umar", code: "CSE" }],
  ["CXA-INT-2026-004", { name: "A. Lakshmi Gayathri", code: "FSE" }],
  ["CXA-INT-2026-005", { name: "Aparanji", code: "FSE" }],
  ["CXA-INT-2026-006", { name: "Bukkisetti Bhargav Naidu", code: "FSE" }],
  ["CXA-INT-2026-007", { name: "Byra Geethika", code: "FSE" }],
  ["CXA-INT-2026-008", { name: "C Hemanth Kumar", code: "FSE" }],
  ["CXA-INT-2026-009", { name: "Gopu Pravallika Srilakshmi", code: "FSE" }],
  ["CXA-INT-2026-010", { name: "Kanagala Lakshmi Pallavi", code: "FSE" }],
  ["CXA-INT-2026-011", { name: "Maguluri Sai Ram Charan Mokshagna", code: "FSE" }],
  ["CXA-INT-2026-012", { name: "Neelam Aishwarya", code: "FSE" }],
  ["CXA-INT-2026-013", { name: "Pragada Varun Tej", code: "FSE" }],
  ["CXA-INT-2026-014", { name: "Pusapati Gayathri", code: "FSE" }],
  ["CXA-INT-2026-015", { name: "Santhoshi Kandakatla", code: "FSE" }],
  ["CXA-INT-2026-016", { name: "Shaik Izaz", code: "FSE" }],
  ["CXA-INT-2026-017", { name: "Vallabharaju Sneha", code: "FSE" }],
  ["CXA-INT-2026-018", { name: "Valluri Ganesh", code: "FSE" }],
  ["CXA-INT-2026-019", { name: "Venkata Sai Harish Babu Gummadi", code: "FSE" }],
  ["CXA-INT-2026-020", { name: "Bogadapati Priya Hasini", code: "CSE" }],
  ["CXA-INT-2026-021", { name: "Gummadi Venkata Siva Gayatri", code: "FSE" }],
  ["CXA-INT-2026-022", { name: "M Vardhan", code: "FSE" }],
  ["CXA-INT-2026-023", { name: "M. Jayasri", code: "CSE" }],
  ["CXA-INT-2026-024", { name: "N. Sri Bhargav Utshav", code: "FSE" }],
  ["CXA-INT-2026-025", { name: "Shaik Farhana Kousar", code: "CSE" }],
  ["CXA-INT-2026-026", { name: "Thota Anitha", code: "AIA" }],
  ["CXA-INT-2026-027", { name: "Jaswanthi Reddy Pasam", code: "CSE" }],
  ["CXA-INT-2026-028", { name: "Kolisetty Jaya Sai Krishna", code: "AIA" }],
  ["CXA-INT-2026-029", { name: "Meenakshi", code: "CSE" }],
  ["CXA-INT-2026-030", { name: "Yechuri Sarayu", code: "CSE" }],
  ["CXA-INT-2026-031", { name: "Kakarla Rohith", code: "FSE" }],
  ["CXA-INT-2026-032", { name: "Devarasetty Chiru Ram", code: "AIA" }],
  ["CXA-INT-2026-033", { name: "Chinnam Likith Venkata Karthikeya", code: "FSE" }],
  ["CXA-INT-2026-034", { name: "Gummalla Karthika Siri", code: "AIA" }],
  ["CXA-INT-2026-035", { name: "SK Asiya", code: "AIA" }],
  ["CXA-INT-2026-036", { name: "Shaik Arifa", code: "AIA" }],
  ["CXA-INT-2026-037", { name: "Shaik Suhana", code: "FSE" }],
  ["CXA-INT-2026-038", { name: "Shaik Noor Shamsh Thabre Alem Pashi", code: "FSE" }],
  ["CXA-INT-2026-039", { name: "Shaik Bhadar Mahammad Thahir", code: "FSE" }],
]);

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function main() {
  const results = [];
  const check = (name, fn) => results.push({ name, fn });

  check("1. Exactly 5 active flagship tracks (FSE, AIA, CSE, DIA, CDE) and legacy archived", async () => {
    const activeDomains = await prisma.trainingDomain.findMany({ where: { isActive: true }, orderBy: { id: "asc" } });
    const archivedDomains = await prisma.archivedDomain.findMany();
    assert(activeDomains.length === 5, `Expected 5 active domains, found ${activeDomains.length}`);
    const codes = activeDomains.map((d) => d.code).sort();
    assert(JSON.stringify(codes) === JSON.stringify(["AIA", "CDE", "CSE", "DIA", "FSE"]), `Unexpected track codes: ${codes.join(",")}`);
    assert(archivedDomains.length === 12, `Expected 12 archived domains, found ${archivedDomains.length}`);
    return { activeCodes: codes, archivedDomainsCount: archivedDomains.length };
  });

  check("2. Exactly 39 active paid interns with sequential IDs 001..039 & exact track distribution", async () => {
    const activeInterns = await prisma.user.findMany({
      where: { role: "INTERN", isActive: true },
      include: { employmentProfile: true },
      orderBy: { employmentProfile: { employeeId: "asc" } },
    });
    assert(activeInterns.length === 39, `Expected 39 active interns, found ${activeInterns.length}`);

    const dist = { FSE: 0, AIA: 0, CSE: 0, DIA: 0, CDE: 0 };
    const seenIds = new Set();
    const hashes = new Set();

    for (const u of activeInterns) {
      const emp = u.employmentProfile;
      assert(emp && emp.status === "ACTIVE", `Missing or non-ACTIVE employment profile for ${u.email}`);
      const id = emp.employeeId;
      assert(!seenIds.has(id), `Duplicate active intern ID ${id}`);
      seenIds.add(id);

      const expected = EXPECTED_ROSTER.get(id);
      assert(expected, `Unexpected intern ID in active roster: ${id}`);
      assert(emp.domainCode === expected.code, `Track mismatch for ${id}: expected ${expected.code}, got ${emp.domainCode}`);
      dist[emp.domainCode]++;

      assert(emp.internshipDuration === "2 Months" && emp.internshipDurationMonths === 2, `Invalid duration for ${id}`);
      const sKey = new Date(emp.internshipStartDate).toISOString().slice(0, 10);
      const eKey = new Date(emp.internshipEndDate).toISOString().slice(0, 10);
      assert(sKey === "2026-12-14", `Invalid start date for ${id}: ${sKey}`);
      assert(eKey === "2027-02-13", `Invalid end date for ${id}: ${eKey}`);
      assert(emp.completionRequirementsMet === false && emp.status !== "COMPLETED", `Premature completion on ${id}`);
      assert(u.internServicePaymentPaid === true, `Intern ${id} not marked paid`);
      assert(u.passwordHash && u.passwordHash.startsWith("$2") && !hashes.has(u.passwordHash), `Shared or weak hash detected on ${id}`);
      hashes.add(u.passwordHash);
    }

    assert(dist.FSE === 26 && dist.AIA === 6 && dist.CSE === 7 && dist.DIA === 0 && dist.CDE === 0, `Unexpected track dist: ${JSON.stringify(dist)}`);
    return dist;
  });

  check("3. Thahir migrated 046 -> 039, provisional flags on 008 & 011, Avula archived cleanly", async () => {
    const thahir = await prisma.employmentProfile.findFirst({ where: { employeeId: "CXA-INT-2026-039" }, include: { user: true } });
    assert(thahir && /Thahir/i.test(thahir.user.fullName || ""), "CXA-INT-2026-039 does not belong to Thahir");
    assert(thahir.domainCode === "FSE", "Thahir domainCode should be FSE");

    const hemanth = await prisma.employmentProfile.findFirst({ where: { employeeId: "CXA-INT-2026-008" } });
    const mokshagna = await prisma.employmentProfile.findFirst({ where: { employeeId: "CXA-INT-2026-011" } });
    assert(hemanth?.provisionalTransfer === true && mokshagna?.provisionalTransfer === true, "Missing provisionalTransfer flags on 008/011");

    const old039 = await prisma.employmentProfile.findFirst({ where: { employeeId: "ARCHIVED-CXA-INT-2026-039" } });
    assert(old039 && old039.status === "ARCHIVED", "Previous owner of 039 not archived cleanly");

    const mappings = await prisma.internIdMapping.findMany();
    const thahirMap = mappings.find((m) => m.oldInternId === "CXA-INT-2026-046" && m.newInternId === "CXA-INT-2026-039");
    assert(thahirMap, "Missing InternIdMapping 046 -> 039");
    return { thahirName: thahir.user.fullName, mappingsCount: mappings.length };
  });

  check("4. 15 non-active/pending intern accounts disabled & zero active sessions, 53 payment records preserved", async () => {
    const disabledInterns = await prisma.user.findMany({ where: { role: "INTERN", isActive: false } });
    assert(disabledInterns.length === 15, `Expected 15 disabled interns, found ${disabledInterns.length}`);

    const activeSessionsOnDisabled = await prisma.session.count({
      where: { userId: { in: disabledInterns.map((u) => u.id) }, revokedAt: null },
    });
    assert(activeSessionsOnDisabled === 0, `Found ${activeSessionsOnDisabled} active (unrevoked) sessions on disabled accounts`);

    const unrevokedLegacyInternSessions = await prisma.session.count({
      where: { user: { role: "INTERN" }, revokedAt: null },
    });
    assert(unrevokedLegacyInternSessions === 0, `Found ${unrevokedLegacyInternSessions} unrevoked legacy intern sessions`);

    const totalPayments = await prisma.paymentRequest.count();
    const approvedPayments = await prisma.paymentRequest.count({ where: { paymentStatus: "APPROVED" } });
    assert(totalPayments >= 53, `Payment records lost: total=${totalPayments}`);
    assert(approvedPayments === 39, `Expected 39 APPROVED payments, found ${approvedPayments}`);
    return { disabledInterns: disabledInterns.length, totalPayments, approvedPayments };
  });

  check("5. Executive/admin accounts intact & active (6 non-interns)", async () => {
    const nonInterns = await prisma.user.findMany({
      where: { role: { not: "INTERN" } },
      select: { email: true, role: true, isActive: true },
    });
    assert(nonInterns.length === 6 && nonInterns.every((u) => u.isActive), `Unexpected executive state: ${JSON.stringify(nonInterns)}`);
    return { executivesActive: nonInterns.length };
  });

  check("6. Backup integrity & RLS enabled on newly created public tables", async () => {
    const manifestPath = path.join(process.cwd(), "backups", "pre-restructure-2026-12-03", "manifest.json");
    assert(fs.existsSync(manifestPath), "Backup manifest missing");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const count = manifest.tableCount ?? manifest.tables?.length;
    assert(count >= 86, `Expected >=86 tables in backup manifest, got ${count}`);

    const rlsRows = await prisma.$queryRawUnsafe(
      `SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('archived_domains','intern_id_mappings','archived_intern_records','password_setup_tokens') ORDER BY tablename;`
    );
    assert(rlsRows.length === 4 && rlsRows.every((r) => r.rowsecurity === true), `RLS missing on new tables: ${JSON.stringify(rlsRows)}`);
    return { backupTables: count, rlsTablesVerified: rlsRows.length };
  });

  const summary = [];
  for (const item of results) {
    const out = await item.fn();
    summary.push({ test: item.name, status: "PASS", details: out });
  }

  console.log(JSON.stringify({ ok: true, passed: summary.length, results: summary }, null, 2));
}

main()
  .catch((err) => {
    console.error("VERIFICATION FAILED:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

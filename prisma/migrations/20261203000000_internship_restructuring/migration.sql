-- CodeXa Agency — Internship System Restructuring Migration (Phase 2 Schema, Security & Archive Tables)
-- Non-destructive additive DDL aligned with Prisma schema + archival audit tables + RLS.
-- Target timezone standard: Asia/Kolkata

-- 1. Centralized Internship Tracks Table (5 active tracks; legacy tracks archived separately)
CREATE TABLE IF NOT EXISTS "training_domains" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "code" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL UNIQUE,
  "display_name" TEXT NOT NULL,
  "track_number" TEXT,
  "technologies" TEXT,
  "duration_months" INTEGER NOT NULL DEFAULT 2,
  "description" TEXT,
  "is_active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE "training_domains" ADD COLUMN IF NOT EXISTS "track_number" TEXT;
ALTER TABLE "training_domains" ADD COLUMN IF NOT EXISTS "technologies" TEXT;

-- 2. Historical Domain Archive (preserves the 12 legacy domains for audit & historical lookups)
CREATE TABLE IF NOT EXISTS "archived_domains" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "code" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "display_name" TEXT NOT NULL,
  "duration_months" INTEGER NOT NULL,
  "description" TEXT,
  "archived_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "archive_reason" TEXT NOT NULL DEFAULT 'RESTRUCTURE_2026_12_REPLACED_BY_5_TRACKS'
);

-- 3. Class-Domain Link & Extended Training Tables (matches prisma/schema.prisma)
CREATE TABLE IF NOT EXISTS "class_domains" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "class_id" TEXT NOT NULL,
  "domain_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS "class_domains_class_id_domain_id_key" ON "class_domains"("class_id", "domain_id");
CREATE INDEX IF NOT EXISTS "class_domains_class_id_idx" ON "class_domains"("class_id");
CREATE INDEX IF NOT EXISTS "class_domains_domain_id_idx" ON "class_domains"("domain_id");

DO $$ BEGIN
  ALTER TABLE "class_domains"
    ADD CONSTRAINT "class_domains_class_id_fkey"
    FOREIGN KEY ("class_id") REFERENCES "scheduled_classes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  ALTER TABLE "class_domains"
    ADD CONSTRAINT "class_domains_domain_id_fkey"
    FOREIGN KEY ("domain_id") REFERENCES "training_domains"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "source_key" TEXT;
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "sequence_number" INTEGER;
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "attending_domains" JSONB;
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "learning_goals" JSONB;
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "trainer_demo" TEXT;
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "time_zone" TEXT DEFAULT 'Asia/Kolkata';
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "instructor_notes" TEXT;
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "start_at" TIMESTAMP(3);
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "end_at" TIMESTAMP(3);
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "published_at" TIMESTAMP(3);
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "completed_at" TIMESTAMP(3);
ALTER TABLE "scheduled_classes" ADD COLUMN IF NOT EXISTS "cancelled_at" TIMESTAMP(3);
CREATE UNIQUE INDEX IF NOT EXISTS "scheduled_classes_source_key_key" ON "scheduled_classes"("source_key");

ALTER TABLE "assignments" ADD COLUMN IF NOT EXISTS "source_key" TEXT;
ALTER TABLE "assignments" ADD COLUMN IF NOT EXISTS "evidence_required" TEXT;
ALTER TABLE "assignments" ADD COLUMN IF NOT EXISTS "release_at" TIMESTAMP(3);
ALTER TABLE "assignments" ADD COLUMN IF NOT EXISTS "published_at" TIMESTAMP(3);
ALTER TABLE "assignments" ADD COLUMN IF NOT EXISTS "attending_domains" JSONB;
CREATE UNIQUE INDEX IF NOT EXISTS "assignments_source_key_key" ON "assignments"("source_key");

CREATE TABLE IF NOT EXISTS "training_class_attendance" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "class_id" TEXT NOT NULL,
  "intern_id" TEXT NOT NULL,
  "user_id" TEXT,
  "status" TEXT NOT NULL,
  "is_excused_exam" BOOLEAN NOT NULL DEFAULT false,
  "makeup_required" BOOLEAN NOT NULL DEFAULT false,
  "makeup_completed" BOOLEAN NOT NULL DEFAULT false,
  "marked_by" TEXT,
  "notes" TEXT,
  "marked_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS "training_class_attendance_class_id_intern_id_key" ON "training_class_attendance"("class_id", "intern_id");

CREATE TABLE IF NOT EXISTS "student_exam_blackouts" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "college" TEXT NOT NULL,
  "year_batch" INTEGER NOT NULL,
  "exam_start_date" DATE NOT NULL,
  "exam_end_date" DATE NOT NULL,
  "blackout_start" DATE NOT NULL,
  "blackout_end" DATE NOT NULL,
  "verified_by" TEXT,
  "notes" TEXT,
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "training_makeup_queue" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "intern_id" TEXT NOT NULL,
  "original_class_id" TEXT NOT NULL,
  "reason" TEXT NOT NULL DEFAULT 'SEMESTER_EXAM_BLACKOUT',
  "status" TEXT NOT NULL DEFAULT 'PENDING',
  "makeup_class_id" TEXT,
  "completed_at" TIMESTAMP(3),
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS "training_makeup_queue_intern_id_original_class_id_key" ON "training_makeup_queue"("intern_id", "original_class_id");

CREATE TABLE IF NOT EXISTS "training_change_audit" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "actor_id" TEXT NOT NULL,
  "actor_name" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "entity_type" TEXT NOT NULL,
  "entity_id" TEXT NOT NULL,
  "before_json" JSONB,
  "after_json" JSONB,
  "reason" TEXT,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 4. EmploymentProfile Restructuring & Compliance Columns
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "domain_id" TEXT;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "domain_code" TEXT;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "whatsapp_number" TEXT;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "provisional_transfer" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "transfer_note" TEXT;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "schedule_terms_approved" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "completion_status" TEXT NOT NULL DEFAULT 'IN_PROGRESS';
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "completion_requirements_met" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "EmploymentProfile" ADD COLUMN IF NOT EXISTS "completed_at" TIMESTAMP(3);

CREATE INDEX IF NOT EXISTS "EmploymentProfile_domain_id_idx" ON "EmploymentProfile"("domain_id");
CREATE INDEX IF NOT EXISTS "EmploymentProfile_domain_code_idx" ON "EmploymentProfile"("domain_code");

DO $$ BEGIN
  ALTER TABLE "EmploymentProfile"
    ADD CONSTRAINT "EmploymentProfile_domain_id_fkey"
    FOREIGN KEY ("domain_id") REFERENCES "training_domains"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 5. Old-to-New Public Intern ID Mapping & Archival Snapshot Tables
CREATE TABLE IF NOT EXISTS "intern_id_mappings" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "user_id" TEXT NOT NULL,
  "old_intern_id" TEXT,
  "old_csv_intern_id" TEXT,
  "new_intern_id" TEXT NOT NULL UNIQUE,
  "old_domain" TEXT,
  "new_domain_code" TEXT NOT NULL,
  "is_provisional_transfer" BOOLEAN NOT NULL DEFAULT false,
  "transfer_flag_note" TEXT,
  "migrated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "intern_id_mappings_user_id_idx" ON "intern_id_mappings"("user_id");
CREATE INDEX IF NOT EXISTS "intern_id_mappings_old_intern_id_idx" ON "intern_id_mappings"("old_intern_id");

DO $$ BEGIN
  ALTER TABLE "intern_id_mappings"
    ADD CONSTRAINT "intern_id_mappings_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "archived_intern_records" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "user_id" TEXT NOT NULL,
  "username" TEXT NOT NULL,
  "full_name" TEXT,
  "email" TEXT NOT NULL,
  "old_intern_id" TEXT,
  "old_csv_intern_id" TEXT,
  "old_domain" TEXT,
  "old_duration" TEXT,
  "college" TEXT,
  "phone" TEXT,
  "payment_reference" TEXT,
  "payment_status" TEXT,
  "archive_category" TEXT NOT NULL,
  "archive_reason" TEXT NOT NULL,
  "snapshot_json" JSONB NOT NULL,
  "archived_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "archived_intern_records_user_id_idx" ON "archived_intern_records"("user_id");
CREATE INDEX IF NOT EXISTS "archived_intern_records_old_intern_id_idx" ON "archived_intern_records"("old_intern_id");

-- 6. Secure Single-Use Password Setup & Invitation Tokens (Zero Plaintext Secrets)
CREATE TABLE IF NOT EXISTS "password_setup_tokens" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "user_id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "purpose" TEXT NOT NULL DEFAULT 'INTERN_ONBOARDING_SETUP',
  "token_hash" TEXT NOT NULL UNIQUE,
  "expires_at" TIMESTAMP(3) NOT NULL,
  "used_at" TIMESTAMP(3),
  "revoked_at" TIMESTAMP(3),
  "created_by_id" TEXT,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "password_setup_tokens_user_id_idx" ON "password_setup_tokens"("user_id");
CREATE INDEX IF NOT EXISTS "password_setup_tokens_email_idx" ON "password_setup_tokens"("email");

DO $$ BEGIN
  ALTER TABLE "password_setup_tokens"
    ADD CONSTRAINT "password_setup_tokens_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 7. Row Level Security (Supabase PostgREST lockdown while server postgres/Prisma role operates normally)
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "EmploymentProfile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PaymentRequest" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AuditLog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "training_domains" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "archived_domains" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "intern_id_mappings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "archived_intern_records" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "password_setup_tokens" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "training_change_audit" ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read active training domains"
    ON "training_domains"
    FOR SELECT
    TO anon, authenticated
    USING ("is_active" = true);
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

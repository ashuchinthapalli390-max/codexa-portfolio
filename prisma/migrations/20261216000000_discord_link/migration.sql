-- Link a Discord account to a CodeXa user (mandatory before using the sites).
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "discordId" TEXT,
  ADD COLUMN IF NOT EXISTS "discordUsername" TEXT,
  ADD COLUMN IF NOT EXISTS "discordAvatar" TEXT,
  ADD COLUMN IF NOT EXISTS "discordLinkedAt" TIMESTAMP(3);

CREATE UNIQUE INDEX IF NOT EXISTS "User_discordId_key" ON "User"("discordId");

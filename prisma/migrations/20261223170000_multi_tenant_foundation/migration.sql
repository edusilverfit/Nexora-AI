-- Multi-tenant foundation. Existing rows, if any, are assigned to one
-- legacy workspace before tenant foreign keys become mandatory.

CREATE TYPE "MembershipRole" AS ENUM ('OWNER', 'ADMIN', 'MANAGER', 'AGENT');

CREATE TABLE "organizations" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "organizations_slug_key" ON "organizations"("slug");

ALTER TABLE "customers" ADD COLUMN "organizationId" TEXT;
ALTER TABLE "departments" ADD COLUMN "organizationId" TEXT;

CREATE TABLE "memberships" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" "MembershipRole" NOT NULL DEFAULT 'AGENT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "memberships_pkey" PRIMARY KEY ("id")
);

-- Preserve legacy records by placing them in a clearly identified workspace.
DO $$
DECLARE
    legacy_organization_id TEXT;
BEGIN
    IF EXISTS (SELECT 1 FROM "users")
       OR EXISTS (SELECT 1 FROM "customers")
       OR EXISTS (SELECT 1 FROM "departments") THEN
        legacy_organization_id := gen_random_uuid()::text;

        INSERT INTO "organizations" ("id", "name", "slug", "status", "updatedAt")
        VALUES (
            legacy_organization_id,
            'Organização legada',
            'legacy-workspace',
            'ACTIVE',
            CURRENT_TIMESTAMP
        );

        UPDATE "customers"
        SET "organizationId" = legacy_organization_id;

        UPDATE "departments"
        SET "organizationId" = legacy_organization_id;

        INSERT INTO "memberships" (
            "id", "organizationId", "userId", "role", "createdAt", "updatedAt"
        )
        SELECT
            gen_random_uuid()::text,
            legacy_organization_id,
            "id",
            CASE UPPER("role")
                WHEN 'OWNER' THEN 'OWNER'::"MembershipRole"
                WHEN 'ADMIN' THEN 'ADMIN'::"MembershipRole"
                WHEN 'MANAGER' THEN 'MANAGER'::"MembershipRole"
                ELSE 'AGENT'::"MembershipRole"
            END,
            CURRENT_TIMESTAMP,
            CURRENT_TIMESTAMP
        FROM "users";
    END IF;
END $$;

ALTER TABLE "customers" ALTER COLUMN "organizationId" SET NOT NULL;
ALTER TABLE "departments" ALTER COLUMN "organizationId" SET NOT NULL;

DROP INDEX "customers_email_key";
DROP INDEX "departments_name_key";

ALTER TABLE "users" DROP COLUMN "role";

CREATE UNIQUE INDEX "customers_organizationId_email_key"
    ON "customers"("organizationId", "email");
CREATE INDEX "customers_organizationId_idx"
    ON "customers"("organizationId");

CREATE UNIQUE INDEX "departments_organizationId_name_key"
    ON "departments"("organizationId", "name");
CREATE INDEX "departments_organizationId_idx"
    ON "departments"("organizationId");

CREATE UNIQUE INDEX "memberships_organizationId_userId_key"
    ON "memberships"("organizationId", "userId");
CREATE INDEX "memberships_userId_idx"
    ON "memberships"("userId");

ALTER TABLE "memberships"
    ADD CONSTRAINT "memberships_organizationId_fkey"
    FOREIGN KEY ("organizationId") REFERENCES "organizations"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "memberships"
    ADD CONSTRAINT "memberships_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "users"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "customers"
    ADD CONSTRAINT "customers_organizationId_fkey"
    FOREIGN KEY ("organizationId") REFERENCES "organizations"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "departments"
    ADD CONSTRAINT "departments_organizationId_fkey"
    FOREIGN KEY ("organizationId") REFERENCES "organizations"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

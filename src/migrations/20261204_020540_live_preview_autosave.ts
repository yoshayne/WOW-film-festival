import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Move any saved theatre data first, so the stricter category list can be applied safely.
  await db.execute(sql`
   UPDATE "events" SET "category" = 'film' WHERE "category" = 'theatre';
  DELETE FROM "home_page_categories" WHERE "icon" = 'theatre';`)
  await db.execute(sql`
   ALTER TABLE "events" ALTER COLUMN "category" SET DATA TYPE text;
  ALTER TABLE "events" ALTER COLUMN "category" SET DEFAULT 'film'::text;
  DROP TYPE "public"."enum_events_category";
  CREATE TYPE "public"."enum_events_category" AS ENUM('film', 'panels', 'workshops', 'competitions');
  ALTER TABLE "events" ALTER COLUMN "category" SET DEFAULT 'film'::"public"."enum_events_category";
  ALTER TABLE "events" ALTER COLUMN "category" SET DATA TYPE "public"."enum_events_category" USING "category"::"public"."enum_events_category";
  ALTER TABLE "home_page_categories" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "home_page_categories" ALTER COLUMN "icon" SET DEFAULT 'film'::text;
  DROP TYPE "public"."enum_home_page_categories_icon";
  CREATE TYPE "public"."enum_home_page_categories_icon" AS ENUM('film', 'panels', 'workshops', 'competitions');
  ALTER TABLE "home_page_categories" ALTER COLUMN "icon" SET DEFAULT 'film'::"public"."enum_home_page_categories_icon";
  ALTER TABLE "home_page_categories" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_home_page_categories_icon" USING "icon"::"public"."enum_home_page_categories_icon";
  ALTER TABLE "home_page" ALTER COLUMN "tagline" SET DEFAULT 'A celebration of film, television and creative storytelling.';
  ALTER TABLE "site_settings" ALTER COLUMN "footer_tagline" SET DEFAULT 'A creative community
  for film and television';
  ALTER TABLE "_pages_v" ADD COLUMN "autosave" boolean;
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_events_category" ADD VALUE 'theatre' BEFORE 'panels';
  ALTER TYPE "public"."enum_home_page_categories_icon" ADD VALUE 'theatre' BEFORE 'panels';
  DROP INDEX "_pages_v_autosave_idx";
  ALTER TABLE "home_page" ALTER COLUMN "tagline" SET DEFAULT 'A celebration of film, theatre and creative storytelling.';
  ALTER TABLE "site_settings" ALTER COLUMN "footer_tagline" SET DEFAULT 'A creative community
  for film, theatre and culture';
  ALTER TABLE "_pages_v" DROP COLUMN "autosave";`)
}

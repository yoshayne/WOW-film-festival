import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sponsors_tier" AS ENUM('presenting', 'gold', 'silver', 'bronze', 'community', 'media');
  CREATE TABLE "sponsors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"logo_is_light" boolean DEFAULT false,
  	"website_url" varchar,
  	"tier" "enum_sponsors_tier" DEFAULT 'community' NOT NULL,
  	"sort_order" numeric DEFAULT 100,
  	"year" numeric DEFAULT 2027,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "events" ALTER COLUMN "year" SET DEFAULT 2027;
  ALTER TABLE "guests" ALTER COLUMN "year" SET DEFAULT 2027;
  ALTER TABLE "home_page" ALTER COLUMN "city_year" SET DEFAULT 'Columbia, SC 2027';
  ALTER TABLE "home_page" ALTER COLUMN "dates" SET DEFAULT 'Apr 22 – 25, 2027';
  ALTER TABLE "media" ADD COLUMN "sizes_logo_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_logo_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_logo_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_logo_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_logo_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_logo_filename" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "sponsors_id" integer;
  ALTER TABLE "home_page" ADD COLUMN "show_sponsors" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "sponsors_heading" varchar DEFAULT 'Our Sponsors & Partners';
  ALTER TABLE "site_settings" ADD COLUMN "festival_year" numeric DEFAULT 2027;
  ALTER TABLE "site_settings" ADD COLUMN "sponsor_inquiry_url" varchar;
  ALTER TABLE "sponsors" ADD CONSTRAINT "sponsors_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "sponsors_logo_idx" ON "sponsors" USING btree ("logo_id");
  CREATE INDEX "sponsors_updated_at_idx" ON "sponsors" USING btree ("updated_at");
  CREATE INDEX "sponsors_created_at_idx" ON "sponsors" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sponsors_fk" FOREIGN KEY ("sponsors_id") REFERENCES "public"."sponsors"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_sizes_logo_sizes_logo_filename_idx" ON "media" USING btree ("sizes_logo_filename");
  CREATE INDEX "payload_locked_documents_rels_sponsors_id_idx" ON "payload_locked_documents_rels" USING btree ("sponsors_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sponsors" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "sponsors" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_sponsors_fk";
  
  DROP INDEX "media_sizes_logo_sizes_logo_filename_idx";
  DROP INDEX "payload_locked_documents_rels_sponsors_id_idx";
  ALTER TABLE "events" ALTER COLUMN "year" SET DEFAULT 2026;
  ALTER TABLE "guests" ALTER COLUMN "year" SET DEFAULT 2026;
  ALTER TABLE "home_page" ALTER COLUMN "city_year" SET DEFAULT 'Columbia, SC 2026';
  ALTER TABLE "home_page" ALTER COLUMN "dates" SET DEFAULT 'Apr 30 – May 02, 2026';
  ALTER TABLE "media" DROP COLUMN "sizes_logo_url";
  ALTER TABLE "media" DROP COLUMN "sizes_logo_width";
  ALTER TABLE "media" DROP COLUMN "sizes_logo_height";
  ALTER TABLE "media" DROP COLUMN "sizes_logo_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_logo_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_logo_filename";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "sponsors_id";
  ALTER TABLE "home_page" DROP COLUMN "show_sponsors";
  ALTER TABLE "home_page" DROP COLUMN "sponsors_heading";
  ALTER TABLE "site_settings" DROP COLUMN "festival_year";
  ALTER TABLE "site_settings" DROP COLUMN "sponsor_inquiry_url";
  DROP TYPE "public"."enum_sponsors_tier";`)
}

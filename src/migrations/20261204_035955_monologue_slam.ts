import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_monologue_entries_genre" AS ENUM('comedy', 'drama', 'either');
  CREATE TYPE "public"."enum_monologue_entries_status" AS ENUM('new', 'shortlisted', 'selected', 'declined');
  CREATE TABLE "monologue_entries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"city" varchar,
  	"genre" "enum_monologue_entries_genre" DEFAULT 'either',
  	"tape_url" varchar NOT NULL,
  	"headshot_url" varchar NOT NULL,
  	"resume_url" varchar,
  	"bio" varchar,
  	"status" "enum_monologue_entries_status" DEFAULT 'new',
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "monologue_entries_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "monologue_open" boolean DEFAULT true;
  CREATE INDEX "monologue_entries_updated_at_idx" ON "monologue_entries" USING btree ("updated_at");
  CREATE INDEX "monologue_entries_created_at_idx" ON "monologue_entries" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_monologue_entries_fk" FOREIGN KEY ("monologue_entries_id") REFERENCES "public"."monologue_entries"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_monologue_entries_id_idx" ON "payload_locked_documents_rels" USING btree ("monologue_entries_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "monologue_entries" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "monologue_entries" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_monologue_entries_fk";
  
  DROP INDEX "payload_locked_documents_rels_monologue_entries_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "monologue_entries_id";
  ALTER TABLE "site_settings" DROP COLUMN "monologue_open";
  DROP TYPE "public"."enum_monologue_entries_genre";
  DROP TYPE "public"."enum_monologue_entries_status";`)
}

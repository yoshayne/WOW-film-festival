import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_submission_signups_project_type" AS ENUM('short', 'feature', 'tv', 'doc', 'unsure');
  CREATE TABLE "submission_signups" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"project_type" "enum_submission_signups_project_type" DEFAULT 'unsure',
  	"notified" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "submission_signups_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "submissions_url" varchar;
  CREATE INDEX "submission_signups_updated_at_idx" ON "submission_signups" USING btree ("updated_at");
  CREATE INDEX "submission_signups_created_at_idx" ON "submission_signups" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_submission_signups_fk" FOREIGN KEY ("submission_signups_id") REFERENCES "public"."submission_signups"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_submission_signups_id_idx" ON "payload_locked_documents_rels" USING btree ("submission_signups_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "submission_signups" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "submission_signups" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_submission_signups_fk";
  
  DROP INDEX "payload_locked_documents_rels_submission_signups_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "submission_signups_id";
  ALTER TABLE "site_settings" DROP COLUMN "submissions_url";
  DROP TYPE "public"."enum_submission_signups_project_type";`)
}

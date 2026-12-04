import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_passes_status" AS ENUM('available', 'soldout', 'soon');
  CREATE TABLE "passes_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "passes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL,
  	"price_note" varchar,
  	"description" varchar,
  	"status" "enum_passes_status" DEFAULT 'available',
  	"highlighted" boolean DEFAULT false,
  	"badge" varchar,
  	"button_label" varchar DEFAULT 'Get this pass',
  	"button_url" varchar,
  	"sort_order" numeric DEFAULT 100,
  	"year" numeric DEFAULT 2027,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "passes_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "passes_intro" varchar DEFAULT 'Choose the pass that fits how you want to experience the festival.';
  ALTER TABLE "site_settings" ADD COLUMN "passes_note" varchar;
  ALTER TABLE "passes_features" ADD CONSTRAINT "passes_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."passes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "passes_features_order_idx" ON "passes_features" USING btree ("_order");
  CREATE INDEX "passes_features_parent_id_idx" ON "passes_features" USING btree ("_parent_id");
  CREATE INDEX "passes_updated_at_idx" ON "passes" USING btree ("updated_at");
  CREATE INDEX "passes_created_at_idx" ON "passes" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_passes_fk" FOREIGN KEY ("passes_id") REFERENCES "public"."passes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_passes_id_idx" ON "payload_locked_documents_rels" USING btree ("passes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "passes_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "passes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "passes_features" CASCADE;
  DROP TABLE "passes" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_passes_fk";
  
  DROP INDEX "payload_locked_documents_rels_passes_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "passes_id";
  ALTER TABLE "site_settings" DROP COLUMN "passes_intro";
  ALTER TABLE "site_settings" DROP COLUMN "passes_note";
  DROP TYPE "public"."enum_passes_status";`)
}

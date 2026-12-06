import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_schedule_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_passes_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sponsors_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_notify_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"soon_text" varchar DEFAULT 'Submissions are opening soon. Leave your details and we will email you the moment they open.',
  	"open_text" varchar DEFAULT 'Submissions are open. Send us your film or television project.',
  	"heading" varchar DEFAULT 'Get notified when submissions open',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_monologue_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"side_heading" varchar DEFAULT 'How it works',
  	"side_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_schedule_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_passes_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sponsors_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_notify_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"soon_text" varchar DEFAULT 'Submissions are opening soon. Leave your details and we will email you the moment they open.',
  	"open_text" varchar DEFAULT 'Submissions are open. Send us your film or television project.',
  	"heading" varchar DEFAULT 'Get notified when submissions open',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_monologue_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"side_heading" varchar DEFAULT 'How it works',
  	"side_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_schedule_list" ADD CONSTRAINT "pages_blocks_schedule_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_passes_list" ADD CONSTRAINT "pages_blocks_passes_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sponsors_list" ADD CONSTRAINT "pages_blocks_sponsors_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_notify_form" ADD CONSTRAINT "pages_blocks_notify_form_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_notify_form" ADD CONSTRAINT "pages_blocks_notify_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_monologue_form" ADD CONSTRAINT "pages_blocks_monologue_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_schedule_list" ADD CONSTRAINT "_pages_v_blocks_schedule_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_passes_list" ADD CONSTRAINT "_pages_v_blocks_passes_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sponsors_list" ADD CONSTRAINT "_pages_v_blocks_sponsors_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_notify_form" ADD CONSTRAINT "_pages_v_blocks_notify_form_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_notify_form" ADD CONSTRAINT "_pages_v_blocks_notify_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_monologue_form" ADD CONSTRAINT "_pages_v_blocks_monologue_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_schedule_list_order_idx" ON "pages_blocks_schedule_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_schedule_list_parent_id_idx" ON "pages_blocks_schedule_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_schedule_list_path_idx" ON "pages_blocks_schedule_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_passes_list_order_idx" ON "pages_blocks_passes_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_passes_list_parent_id_idx" ON "pages_blocks_passes_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_passes_list_path_idx" ON "pages_blocks_passes_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_sponsors_list_order_idx" ON "pages_blocks_sponsors_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_sponsors_list_parent_id_idx" ON "pages_blocks_sponsors_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sponsors_list_path_idx" ON "pages_blocks_sponsors_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_notify_form_order_idx" ON "pages_blocks_notify_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_notify_form_parent_id_idx" ON "pages_blocks_notify_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_notify_form_path_idx" ON "pages_blocks_notify_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_notify_form_image_idx" ON "pages_blocks_notify_form" USING btree ("image_id");
  CREATE INDEX "pages_blocks_monologue_form_order_idx" ON "pages_blocks_monologue_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_monologue_form_parent_id_idx" ON "pages_blocks_monologue_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_monologue_form_path_idx" ON "pages_blocks_monologue_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_schedule_list_order_idx" ON "_pages_v_blocks_schedule_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_schedule_list_parent_id_idx" ON "_pages_v_blocks_schedule_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_schedule_list_path_idx" ON "_pages_v_blocks_schedule_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_passes_list_order_idx" ON "_pages_v_blocks_passes_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_passes_list_parent_id_idx" ON "_pages_v_blocks_passes_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_passes_list_path_idx" ON "_pages_v_blocks_passes_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_sponsors_list_order_idx" ON "_pages_v_blocks_sponsors_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sponsors_list_parent_id_idx" ON "_pages_v_blocks_sponsors_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sponsors_list_path_idx" ON "_pages_v_blocks_sponsors_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_notify_form_order_idx" ON "_pages_v_blocks_notify_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_notify_form_parent_id_idx" ON "_pages_v_blocks_notify_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_notify_form_path_idx" ON "_pages_v_blocks_notify_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_notify_form_image_idx" ON "_pages_v_blocks_notify_form" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_monologue_form_order_idx" ON "_pages_v_blocks_monologue_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_monologue_form_parent_id_idx" ON "_pages_v_blocks_monologue_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_monologue_form_path_idx" ON "_pages_v_blocks_monologue_form" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_schedule_list" CASCADE;
  DROP TABLE "pages_blocks_passes_list" CASCADE;
  DROP TABLE "pages_blocks_sponsors_list" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "pages_blocks_notify_form" CASCADE;
  DROP TABLE "pages_blocks_monologue_form" CASCADE;
  DROP TABLE "_pages_v_blocks_schedule_list" CASCADE;
  DROP TABLE "_pages_v_blocks_passes_list" CASCADE;
  DROP TABLE "_pages_v_blocks_sponsors_list" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "_pages_v_blocks_notify_form" CASCADE;
  DROP TABLE "_pages_v_blocks_monologue_form" CASCADE;`)
}

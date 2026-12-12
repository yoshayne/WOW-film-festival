import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ADD COLUMN "share_image_id" integer;
  ALTER TABLE "pages" ADD COLUMN "share_description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_share_image_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_share_description" varchar;
  ALTER TABLE "home_page" ADD COLUMN "share_image_id" integer;
  ALTER TABLE "home_page" ADD COLUMN "share_description" varchar;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_share_image_id_media_id_fk" FOREIGN KEY ("version_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_share_image_idx" ON "pages" USING btree ("share_image_id");
  CREATE INDEX "_pages_v_version_version_share_image_idx" ON "_pages_v" USING btree ("version_share_image_id");
  CREATE INDEX "home_page_share_image_idx" ON "home_page" USING btree ("share_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP CONSTRAINT "pages_share_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT "_pages_v_version_share_image_id_media_id_fk";
  
  ALTER TABLE "home_page" DROP CONSTRAINT "home_page_share_image_id_media_id_fk";
  
  DROP INDEX "pages_share_image_idx";
  DROP INDEX "_pages_v_version_version_share_image_idx";
  DROP INDEX "home_page_share_image_idx";
  ALTER TABLE "pages" DROP COLUMN "share_image_id";
  ALTER TABLE "pages" DROP COLUMN "share_description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_share_image_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_share_description";
  ALTER TABLE "home_page" DROP COLUMN "share_image_id";
  ALTER TABLE "home_page" DROP COLUMN "share_description";`)
}

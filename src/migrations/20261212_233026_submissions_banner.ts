import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page" ADD COLUMN "show_submissions_banner" boolean DEFAULT true;
  ALTER TABLE "home_page" ADD COLUMN "banner_soon_text" varchar;
  ALTER TABLE "home_page" ADD COLUMN "banner_open_text" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page" DROP COLUMN "show_submissions_banner";
  ALTER TABLE "home_page" DROP COLUMN "banner_soon_text";
  ALTER TABLE "home_page" DROP COLUMN "banner_open_text";`)
}

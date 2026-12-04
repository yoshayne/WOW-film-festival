import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_card_grid_cards" ADD COLUMN "tag" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD COLUMN "tag" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "applied_patches" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_card_grid_cards" DROP COLUMN "tag";
  ALTER TABLE "_pages_v_blocks_card_grid_cards" DROP COLUMN "tag";
  ALTER TABLE "site_settings" DROP COLUMN "applied_patches";`)
}

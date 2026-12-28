import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE works_content ADD COLUMN display_image_id integer REFERENCES media(id) ON DELETE SET NULL;`)
  await db.run(sql`CREATE INDEX works_content_display_image_idx ON works_content (display_image_id);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP INDEX works_content_display_image_idx;`)
  await db.run(sql`ALTER TABLE works_content DROP COLUMN display_image_id;`)
}

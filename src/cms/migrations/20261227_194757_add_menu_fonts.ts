import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_typography\` ADD \`menu_font_id\` integer REFERENCES fonts(id) ON DELETE set null;`)
  await db.run(sql`CREATE INDEX \`site_typography_menu_font_idx\` ON \`site_typography\` (\`menu_font_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_typography\` (
    \`id\` integer PRIMARY KEY NOT NULL,
    \`active_font_id\` integer,
    \`updated_at\` text,
    \`created_at\` text,
    FOREIGN KEY (\`active_font_id\`) REFERENCES \`fonts\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_typography\`("id", "active_font_id", "updated_at", "created_at") SELECT "id", "active_font_id", "updated_at", "created_at" FROM \`site_typography\`;`)
  await db.run(sql`DROP TABLE \`site_typography\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_typography\` RENAME TO \`site_typography\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_typography_active_font_idx\` ON \`site_typography\` (\`active_font_id\`);`)
}

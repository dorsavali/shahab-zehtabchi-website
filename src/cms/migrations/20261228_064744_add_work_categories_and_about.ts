import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`work_categories\` (
    \`id\` integer PRIMARY KEY NOT NULL,
    \`_order\` text,
    \`title\` text NOT NULL,
    \`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
    \`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`work_categories__order_idx\` ON \`work_categories\` (\`_order\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`work_categories_title_idx\` ON \`work_categories\` (\`title\`);`)
  await db.run(sql`CREATE INDEX \`work_categories_updated_at_idx\` ON \`work_categories\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`work_categories_created_at_idx\` ON \`work_categories\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`about\` (
    \`id\` integer PRIMARY KEY NOT NULL,
    \`about\` text,
    \`contact\` text,
    \`updated_at\` text,
    \`created_at\` text
  );
  `)
  await db.run(sql`ALTER TABLE \`works\` ADD \`category_id\` integer REFERENCES work_categories(id) ON DELETE SET NULL;`)
  await db.run(sql`CREATE INDEX \`works_category_idx\` ON \`works\` (\`category_id\`);`)
  await db.run(sql`INSERT INTO work_categories (title)
    SELECT category FROM works GROUP BY category ORDER BY min(id);`)
  await db.run(sql`UPDATE works SET category_id = (SELECT id FROM work_categories WHERE title = works.category);`)
  await db.run(sql`UPDATE works_content SET text = json_object('root', json_object(
    'type', 'root', 'version', 1, 'direction', NULL, 'format', '', 'indent', 0,
    'children', json_array(json_object('type', 'paragraph', 'version', 1, 'direction', NULL,
      'format', '', 'indent', 0, 'children', json_array(json_object('type', 'text', 'version', 1,
        'detail', 0, 'format', 0, 'mode', 'normal', 'style', '', 'text', text))))))
    WHERE text IS NOT NULL AND text <> '';`)
  await db.run(sql`ALTER TABLE \`works\` DROP COLUMN \`category\`;`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`work_categories_id\` integer REFERENCES work_categories(id) ON DELETE CASCADE;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_work_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`work_categories_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE works ADD COLUMN category text NOT NULL DEFAULT '';`)
  await db.run(sql`UPDATE works SET category = COALESCE((SELECT title FROM work_categories WHERE id = category_id), '');`)
  await db.run(sql`UPDATE works_content SET text = (SELECT group_concat(value, char(10)) FROM json_tree(works_content.text) WHERE key = 'text')
    WHERE text IS NOT NULL AND json_valid(text);`)
  await db.run(sql`DROP INDEX works_category_idx;`)
  await db.run(sql`ALTER TABLE works DROP COLUMN category_id;`)
  await db.run(sql`DROP INDEX payload_locked_documents_rels_work_categories_id_idx;`)
  await db.run(sql`ALTER TABLE payload_locked_documents_rels DROP COLUMN work_categories_id;`)
  await db.run(sql`DROP TABLE work_categories;`)
  await db.run(sql`DROP TABLE about;`)
}

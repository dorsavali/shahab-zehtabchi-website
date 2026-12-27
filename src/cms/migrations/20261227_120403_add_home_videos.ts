import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`home_videos\` (
    \`id\` integer PRIMARY KEY NOT NULL,
    \`left_video_id\` integer,
    \`right_video_id\` integer,
    \`updated_at\` text,
    \`created_at\` text,
    FOREIGN KEY (\`left_video_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
    FOREIGN KEY (\`right_video_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`home_videos_left_video_idx\` ON \`home_videos\` (\`left_video_id\`);`)
  await db.run(sql`CREATE INDEX \`home_videos_right_video_idx\` ON \`home_videos\` (\`right_video_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`home_videos\`;`)
}

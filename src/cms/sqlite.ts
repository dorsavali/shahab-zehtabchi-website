import { sqliteAdapter } from "@payloadcms/db-sqlite";
import type { Config } from "payload";

export function getSQLiteConfig(migrationDir: string): Pick<Config, "db"> {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error("Set DATABASE_URL before starting Payload with SQLite.");
  }

  return { db: sqliteAdapter({ client: { url }, migrationDir }) };
}

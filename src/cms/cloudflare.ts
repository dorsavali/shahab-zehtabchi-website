import { getCloudflareContext } from "@opennextjs/cloudflare";
import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { r2Storage } from "@payloadcms/storage-r2";
import type { Config } from "payload";

declare global {
  interface CloudflareEnv {
    D1: Parameters<typeof sqliteD1Adapter>[0]["binding"];
    R2: Parameters<typeof r2Storage>[0]["bucket"];
  }
}

export function cloudflareStorage(env: CloudflareEnv, migrationDir: string): Pick<Config, "db" | "plugins"> {
  return {
    db: sqliteD1Adapter({ binding: env.D1, migrationDir, push: false }),
    plugins: [r2Storage({ bucket: env.R2, collections: { media: true, fonts: { prefix: "fonts" } } })],
  };
}

export async function getCloudflareConfig(migrationDir: string) {
  const { env } = await getCloudflareContext({ async: true });
  return cloudflareStorage(env, migrationDir);
}

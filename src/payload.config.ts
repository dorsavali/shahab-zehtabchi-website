import { resolve } from "node:path";

import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { buildConfig } from "payload";

import { Users } from "./cms/collections/users";

const secret = process.env.PAYLOAD_SECRET;
const databaseURL = process.env.DATABASE_URL;
const cmsDirectory = resolve("src", "cms");

if (!secret || !databaseURL) {
  throw new Error("Set PAYLOAD_SECRET and DATABASE_URL before starting Payload.");
}

export default buildConfig({
  admin: { user: Users.slug },
  collections: [Users],
  db: sqliteAdapter({
    client: { url: databaseURL },
    migrationDir: resolve(cmsDirectory, "migrations"),
  }),
  graphQL: { disable: true },
  secret,
  typescript: {
    outputFile: resolve(cmsDirectory, "payload-types.ts"),
  },
});

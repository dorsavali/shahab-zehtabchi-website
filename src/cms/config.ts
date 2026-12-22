import { resolve } from "node:path";

import { buildConfig, type Config } from "payload";

import { Media } from "./collections/media";
import { Users } from "./collections/users";

const cmsDirectory = resolve("src", "cms");
export const migrationDir = resolve(cmsDirectory, "migrations");

export function createPayloadConfig(storage: Pick<Config, "db" | "plugins">) {
  const secret = process.env.PAYLOAD_SECRET;

  if (!secret) {
    throw new Error("Set PAYLOAD_SECRET before starting Payload.");
  }

  return buildConfig({
    ...storage,
    admin: { user: Users.slug },
    collections: [Users, Media],
    graphQL: { disable: true },
    secret,
    typescript: { outputFile: resolve(cmsDirectory, "payload-types.ts") },
  });
}

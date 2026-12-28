import { resolve } from "node:path";

import { FixedToolbarFeature, lexicalEditor, LinkFeature } from "@payloadcms/richtext-lexical";
import { buildConfig, type Config } from "payload";

import { Media } from "./collections/media";
import { Fonts } from "./collections/fonts";
import { Users } from "./collections/users";
import { WorkCategories } from "./collections/work-categories";
import { Works } from "./collections/works";
import { About } from "./globals/about";
import { HomeVideos } from "./globals/home-videos";
import { SiteTypography } from "./globals/site-typography";

const cmsDirectory = resolve("src", "cms");
export const migrationDir = resolve(cmsDirectory, "migrations");

export function createPayloadConfig(storage: Pick<Config, "db" | "plugins">) {
  const secret = process.env.PAYLOAD_SECRET;

  if (!secret) {
    throw new Error("Set PAYLOAD_SECRET before starting Payload.");
  }

  return buildConfig({
    ...storage,
    admin: {
      user: Users.slug,
      components: { Nav: "/src/cms/admin/site-navigation#SiteNavigation" },
    },
    collections: [Users, Media, Fonts, WorkCategories, Works],
    editor: lexicalEditor({
      features: ({ defaultFeatures }) => [
        ...defaultFeatures.filter(({ key }) => !["upload", "relationship", "link"].includes(key)),
        FixedToolbarFeature(),
        LinkFeature({ enabledCollections: [] }),
      ],
    }),
    globals: [HomeVideos, About, SiteTypography],
    graphQL: { disable: true },
    secret,
    typescript: { outputFile: resolve(cmsDirectory, "payload-types.ts") },
  });
}

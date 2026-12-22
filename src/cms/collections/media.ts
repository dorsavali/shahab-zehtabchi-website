import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticDir: "media",
    mimeTypes: ["image/avif", "image/gif", "image/jpeg", "image/png", "image/webp", "audio/*", "video/*"],
  },
  fields: [
    { name: "alt", type: "text" },
    // Keep the SQLite schema compatible with the object key used by R2.
    { name: "_objectKey", type: "text", admin: { hidden: true, readOnly: true } },
  ],
};

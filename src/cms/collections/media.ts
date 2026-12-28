import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: async ({ req }) => {
      if (req.user) return true;

      const { leftVideo, rightVideo } = await req.payload.findGlobal({
        slug: "home-videos",
        depth: 0,
        overrideAccess: true,
        req,
      });
      const videoIds = [leftVideo, rightVideo].filter((id) => typeof id === "number");
      const filename = req.routeParams?.filename;
      if (typeof filename === "string") {
        const { docs: [file] } = await req.payload.find({
          collection: "media",
          depth: 0,
          limit: 1,
          overrideAccess: true,
          req,
          select: { filename: true },
          where: { filename: { equals: filename } },
        });
        if (file && !videoIds.includes(file.id)) {
          const { totalDocs } = await req.payload.count({
            collection: "works",
            overrideAccess: true,
            req,
            where: {
              published: { equals: true },
              category: { exists: true },
              or: [
                { "content.image": { equals: file.id } },
                { "content.displayImage": { equals: file.id } },
              ],
            },
          });
          if (totalDocs > 0) videoIds.push(file.id);
        }
      }
      return videoIds.length ? { id: { in: videoIds } } : false;
    },
  },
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

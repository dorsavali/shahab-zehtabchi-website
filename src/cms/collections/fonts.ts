import { APIError, type CollectionConfig } from "payload";

import { readFontWeights } from "../font-weights";

export const Fonts: CollectionConfig = {
  slug: "fonts",
  admin: { hidden: true, useAsTitle: "filename" },
  access: {
    read: async ({ req }) => {
      if (req.user) return true;

      const { activeFont, menuFont } = await req.payload.findGlobal({
        slug: "site-typography",
        depth: 0,
        overrideAccess: true,
        req,
      });
      const fontIds = [activeFont, menuFont].filter((id) => typeof id === "number");
      return fontIds.length ? { id: { in: fontIds } } : false;
    },
  },
  upload: {
    staticDir: "fonts",
    mimeTypes: ["font/woff2", "font/ttf"],
    displayPreview: false,
  },
  hooks: {
    beforeValidate: [({ data, req }) => {
      if (!req.file || !data) return data;

      const weights = readFontWeights(req.file.data);
      if (!weights) {
        throw new APIError("Upload a readable WOFF2 or TrueType font.", 400, null, true);
      }

      return { ...data, ...weights };
    }],
  },
  fields: [
    { name: "minWeight", type: "number", admin: { hidden: true, readOnly: true } },
    { name: "maxWeight", type: "number", admin: { hidden: true, readOnly: true } },
    { name: "prefix", type: "text", admin: { hidden: true, readOnly: true } },
    { name: "_objectKey", type: "text", admin: { hidden: true, readOnly: true } },
  ],
};

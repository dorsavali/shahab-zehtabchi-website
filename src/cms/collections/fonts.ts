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
    beforeOperation: [({ operation, req }) => {
      if (operation !== "create" && operation !== "update") return;
      const file = req.file;
      if (!file || file.data.length < 4) return;

      // Some browsers submit these fonts as application/octet-stream.
      // Payload checks the file contents and the validation hook checks the font tables.
      const signature = file.data.readUInt32BE(0);
      if (signature === 0x00010000) file.mimetype = "font/ttf";
      if (signature === 0x774f4632) file.mimetype = "font/woff2";
    }],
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

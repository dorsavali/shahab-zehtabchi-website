import type { CollectionConfig } from "payload";

export const WorkCategories: CollectionConfig = {
  slug: "work-categories",
  admin: { hidden: true, useAsTitle: "title" },
  orderable: true,
  fields: [{ name: "title", type: "text", required: true, unique: true }],
};

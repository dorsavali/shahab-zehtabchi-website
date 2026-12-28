import { ValidationError, type CollectionConfig } from "payload";

export const Works: CollectionConfig = {
  slug: "works",
  admin: {
    group: "Site",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "published"],
    components: { beforeListTable: ["/src/cms/admin/work-category-manager#WorkCategoryManager"] },
  },
  orderable: true,
  access: { read: ({ req }) => req.user ? true : { published: { equals: true } } },
  hooks: {
    beforeValidate: [({ data, originalDoc }) => {
      const published = data?.published ?? originalDoc?.published;
      const category = data?.category === undefined ? originalDoc?.category : data.category;
      if (published && !category) {
        throw new ValidationError({
          collection: "works",
          errors: [{ path: "category", message: "Choose a category before publishing." }],
        });
      }
      return data;
    }],
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "category", type: "relationship", relationTo: "work-categories", index: true },
    { name: "published", type: "checkbox", defaultValue: false, index: true },
    { name: "detailTitle", type: "text", label: "Title within the project" },
    {
      name: "content",
      type: "array",
      admin: { description: "Add and reorder as many image or text rows as you need." },
      fields: [
        {
          name: "image",
          label: "Original image (heavy)",
          type: "upload",
          relationTo: "media",
          filterOptions: { mimeType: { like: "image/" } },
        },
        {
          name: "displayImage",
          label: "Lightweight display image",
          type: "upload",
          relationTo: "media",
          filterOptions: { mimeType: { like: "image/" } },
          admin: { description: "Optional. Use the same crop as the original. The site uses the original when this is empty." },
        },
        { name: "text", type: "richText" },
      ],
    },
  ],
};

import type { GlobalConfig } from "payload";

export const SiteTypography: GlobalConfig = {
  slug: "site-typography",
  label: "Site Fonts",
  admin: { group: "Site" },
  fields: [
    {
      name: "activeFont",
      label: "Body font",
      type: "upload",
      relationTo: "fonts",
      admin: {
        description: "Choose or upload a WOFF2 or TTF for body text. Clear to use Courier New.",
      },
    },
    {
      name: "menuFont",
      label: "Menu font",
      type: "upload",
      relationTo: "fonts",
      admin: {
        description: "Used for menu items on desktop and mobile. Clear to use the body font.",
      },
    },
    {
      name: "fontPreview",
      type: "ui",
      admin: { components: { Field: "/src/cms/admin/font-preview-link#FontPreviewLink" } },
    },
  ],
};

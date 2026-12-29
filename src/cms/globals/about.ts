import type { GlobalConfig } from "payload";

export const About: GlobalConfig = {
  slug: "about",
  label: "About",
  admin: { group: "Site" },
  fields: [
    { name: "about", type: "richText", label: "About" },
    { name: "contact", type: "richText", label: "Contact" },
  ],
};

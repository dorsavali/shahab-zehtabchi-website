import { headers } from "next/headers";
import { getPayload } from "payload";

import config from "@payload-config";
import type { Font, SiteTypography } from "@/cms/payload-types";

type FontSelection = Pick<SiteTypography, "activeFont" | "menuFont">;

function fontFace(font: Font | number | null | undefined, family: string) {
  if (!font || typeof font === "number") return "";
  const { filename, minWeight, maxWeight } = font;
  if (!filename || typeof minWeight !== "number" || typeof maxWeight !== "number") return "";
  if (minWeight < 1 || maxWeight > 1000 || minWeight > maxWeight) return "";

  const url = `/api/fonts/file/${encodeURIComponent(filename)}`;
  const format = font.mimeType === "font/ttf" ? "truetype" : "woff2";
  const weight = minWeight === maxWeight ? minWeight : `${minWeight} ${maxWeight}`;
  return `
    @font-face {
      font-family: "${family}";
      src: url("${url}") format("${format}");
      font-weight: ${weight};
      font-display: swap;
    }
  `;
}

function renderFonts({ activeFont, menuFont }: FontSelection, preview = false) {
  const bodyFamily = preview ? "Shahab Body Preview" : "Shahab Body";
  const menuFamily = preview ? "Shahab Menu Preview" : "Shahab Menu";
  const bodyFace = fontFace(activeFont, bodyFamily);
  const menuFace = fontFace(menuFont, menuFamily);

  if (!preview && !bodyFace && !menuFace) return null;
  const body = bodyFace ? `"${bodyFamily}", ` : "";
  const menu = menuFace ? `"${menuFamily}", ` : "";
  const selector = preview ? "body" : ":root";

  return <style>{`
    ${bodyFace}
    ${menuFace}
    ${selector} {
      --site-font-family: ${body}var(--site-default-font-family);
      --site-menu-font-family: ${menu}var(--site-font-family);
    }
  `}</style>;
}

export async function SiteFont() {
  const payload = await getPayload({ config });
  const typography = await payload.findGlobal({ slug: "site-typography", depth: 1 });
  return renderFonts(typography);
}

export async function SiteFontPreview({ body, menu }: {
  body: string;
  menu?: string;
}) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return null;

  const findFont = (selection?: string) => {
    const id = Number(selection);
    return Number.isSafeInteger(id) && id > 0
      ? payload.findByID({ collection: "fonts", id, user, overrideAccess: false, disableErrors: true })
      : null;
  };
  const [activeFont, menuFont] = await Promise.all([findFont(body), findFont(menu)]);
  return renderFonts({ activeFont, menuFont }, true);
}

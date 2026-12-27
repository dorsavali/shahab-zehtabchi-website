"use client";

import { Button, useFormFields } from "@payloadcms/ui";

function previewId(selection: unknown) {
  const value = typeof selection === "object" && selection && "id" in selection
    ? selection.id
    : selection;
  const fontId = typeof value === "number" || typeof value === "string" ? Number(value) : 0;
  return Number.isSafeInteger(fontId) && fontId > 0 ? String(fontId) : "default";
}

export function FontPreviewLink() {
  const activeFont = useFormFields(([fields]) => fields.activeFont?.value);
  const menuFont = useFormFields(([fields]) => fields.menuFont?.value);
  const query = new URLSearchParams({
    fontPreview: previewId(activeFont),
    menuFontPreview: previewId(menuFont),
  });

  return (
    <Button
      buttonStyle="secondary"
      el="anchor"
      url={`/?${query}`}
      newTab
    >
      Preview on homepage
    </Button>
  );
}

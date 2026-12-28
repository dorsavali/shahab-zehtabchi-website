"use client";

import { Button, useDocumentDrawer, useListDrawer } from "@payloadcms/ui";
import { useEffect, useState } from "react";

function EditCategory({ selection }: { selection: { id: number } }) {
  const [Drawer, , { closeDrawer, openDrawer }] = useDocumentDrawer({
    collectionSlug: "work-categories",
    id: selection.id,
    overrideEntityVisibility: true,
  });

  useEffect(() => {
    openDrawer();
  }, [openDrawer, selection]);

  return <Drawer onSave={closeDrawer} />;
}

export function WorkCategoryManager() {
  const [selection, setSelection] = useState<{ id: number }>();
  const [Categories, , { closeDrawer, openDrawer }] = useListDrawer({
    collectionSlugs: ["work-categories"],
    selectedCollection: "work-categories",
  });

  return (
    <>
      <Button buttonStyle="secondary" size="small" onClick={openDrawer}>
        Manage categories
      </Button>
      <Categories
        allowCreate
        overrideEntityVisibility
        onSelect={({ docID }) => {
          if (typeof docID !== "number") return;
          closeDrawer();
          setSelection({ id: docID });
        }}
      />
      {selection && <EditCategory selection={selection} />}
    </>
  );
}

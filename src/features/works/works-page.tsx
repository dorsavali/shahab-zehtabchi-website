import { RichText } from "@payloadcms/richtext-lexical/react";
import { getPayload } from "payload";

import config from "@payload-config";

import { WorksView } from "./works-view";
import type { WorkGroup } from "./works-data";

export async function WorksPage() {
  const payload = await getPayload({ config });
  const [{ docs: categories }, { docs: works }] = await Promise.all([
    payload.find({ collection: "work-categories", depth: 0, pagination: false, sort: ["_order", "id"] }),
    payload.find({ collection: "works", depth: 1, pagination: false, sort: "_order", where: { published: { equals: true } } }),
  ]);
  const groups = new Map<number, WorkGroup>(categories.map(({ id, title }) => [id, {
    id: String(id), label: title, projects: [],
  }]));

  for (const work of works) {
    const categoryId = typeof work.category === "object" ? work.category?.id : work.category;
    if (categoryId == null) continue;
    groups.get(categoryId)?.projects.push({
      id: String(work.id),
      title: work.title,
      detailTitle: work.detailTitle,
      content: (work.content ?? []).map(({ image, displayImage, text }) => {
        const original = typeof image === "object" ? image : null;
        const light = typeof displayImage === "object" ? displayImage : null;
        const display = light?.url ? light : original;

        return {
          image: display?.url ? {
            url: display.url,
            alt: display.alt || original?.alt || "",
            width: display.width ?? original?.width ?? 800,
            height: display.height ?? original?.height ?? 600,
          } : undefined,
          text: text ? <RichText data={text} disableContainer /> : null,
        };
      }),
    });
  }
  return <WorksView groups={Array.from(groups.values())} />;
}

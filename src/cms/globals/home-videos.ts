import type { GlobalConfig, UploadField } from "payload";

const videoFilter = { mimeType: { in: ["video/mp4", "video/webm"] } };

function videoField(name: string, label: string): UploadField {
  return {
    name,
    label,
    type: "upload",
    relationTo: "media",
    filterOptions: videoFilter,
    admin: { description: "Choose an MP4 or WebM for this side of the homepage." },
  };
}

export const HomeVideos: GlobalConfig = {
  slug: "home-videos",
  label: "Home Videos",
  admin: { group: "Site" },
  fields: [
    videoField("leftVideo", "Left video"),
    videoField("rightVideo", "Right video"),
  ],
};

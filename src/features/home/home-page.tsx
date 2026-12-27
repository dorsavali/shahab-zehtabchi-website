import { getPayload } from "payload";

import config from "@payload-config";
import { SiteHeader } from "@/components/site-header/site-header";

import { VideoComparison } from "./video-comparison";

export async function HomePage() {
  const payload = await getPayload({ config });
  const { leftVideo, rightVideo } = await payload.findGlobal({ slug: "home-videos", depth: 1 });

  return (
    <>
      <SiteHeader overlay />
      <VideoComparison
        leftSrc={typeof leftVideo === "object" ? leftVideo?.url : null}
        rightSrc={typeof rightVideo === "object" ? rightVideo?.url : null}
      />
    </>
  );
}

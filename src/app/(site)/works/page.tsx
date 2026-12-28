import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header/site-header";
import { WorksPage } from "@/features/works/works-page";

export const metadata: Metadata = { title: "Works | Shahab Zehtabchi" };

export default function Page() {
  return (
    <>
      <SiteHeader current="Works" overlay="desktop" />
      <WorksPage />
    </>
  );
}

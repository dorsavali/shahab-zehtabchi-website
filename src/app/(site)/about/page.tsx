import { RichText } from "@payloadcms/richtext-lexical/react";
import type { Metadata } from "next";
import { getPayload } from "payload";

import config from "@payload-config";
import { SiteHeader } from "@/components/site-header/site-header";
import styles from "@/features/about/about.module.css";

export const metadata: Metadata = { title: "About | Shahab Zehtabchi" };

export default async function Page() {
  const payload = await getPayload({ config });
  const { about } = await payload.findGlobal({ slug: "about" });

  return (
    <>
      <SiteHeader current="About" />
      <main className={styles.about}>
        <h1>About</h1>
        {about && <RichText data={about} disableContainer />}
      </main>
    </>
  );
}

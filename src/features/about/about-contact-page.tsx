import { RichText } from "@payloadcms/richtext-lexical/react";
import { getPayload } from "payload";

import config from "@payload-config";
import { SiteHeader } from "@/components/site-header/site-header";

import { AboutContactSplit } from "./about-contact-split";
import styles from "./about.module.css";

export async function AboutContactPage({ current }: { current: "About" | "Contact" }) {
  const payload = await getPayload({ config });
  const { about, contact } = await payload.findGlobal({ slug: "about" });
  const sections = {
    About: { id: "about-heading", content: about, className: styles.about },
    Contact: { id: "contact-heading", content: contact, className: styles.contact },
  };
  const order = current === "About" ? (["About", "Contact"] as const) : (["Contact", "About"] as const);

  return (
    <>
      <SiteHeader current="About" overlay />
      <AboutContactSplit key={current} current={current}>
        {order.map((label) => {
          const { id, content, className } = sections[label];
          const Heading = label === current ? "h1" : "h2";

          return (
            <section key={label} className={className} aria-labelledby={id}>
              <div className={styles.content}>
                <Heading id={id}>{label}</Heading>
                {content && <RichText data={content} disableContainer />}
              </div>
            </section>
          );
        })}
      </AboutContactSplit>
    </>
  );
}

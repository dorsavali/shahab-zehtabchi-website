import type { Metadata } from "next";

import { AboutContactPage } from "@/features/about/about-contact-page";

export const metadata: Metadata = { title: "About | Shahab Zehtabchi" };

export default function Page() {
  return <AboutContactPage current="About" />;
}

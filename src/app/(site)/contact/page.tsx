import type { Metadata } from "next";

import { AboutContactPage } from "@/features/about/about-contact-page";

export const metadata: Metadata = { title: "Contact | Shahab Zehtabchi" };

export default function Page() {
  return <AboutContactPage current="Contact" />;
}

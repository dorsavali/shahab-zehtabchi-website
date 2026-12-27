import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteFont } from "@/components/site-font";
import "@/styles/site.css";

export const metadata: Metadata = {
  title: "Shahab Zehtabchi",
};

export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteFont />
        {children}
      </body>
    </html>
  );
}

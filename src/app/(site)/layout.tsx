import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/site.css";

export const metadata: Metadata = {
  title: "Website",
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

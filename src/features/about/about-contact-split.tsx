"use client";

import { type CSSProperties, type ReactNode, useState } from "react";

import { SplitControl } from "@/components/split-control/split-control";

import styles from "./about.module.css";

export function AboutContactSplit({ current, children }: {
  current: "About" | "Contact";
  children: ReactNode;
}) {
  const [split, setSplit] = useState(current === "About" ? 58 : 43);

  return (
    <main className={styles.split} style={{ "--split": `${split}%` } as CSSProperties}>
      {children}
      <SplitControl
        value={split}
        onChange={setSplit}
        label="Adjust the divider between About and Contact"
        valueText={`${split}% About, ${100 - split}% Contact`}
        thumbOnly
      />
    </main>
  );
}

"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

import styles from "./video-comparison.module.css";

export function VideoComparison({
  leftSrc,
  rightSrc,
}: {
  leftSrc?: string | null;
  rightSrc?: string | null;
}) {
  const [split, setSplit] = useState(34.5);
  const leftVideo = useRef<HTMLVideoElement>(null);
  const rightVideo = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      for (const video of [leftVideo.current, rightVideo.current]) {
        if (!video) continue;
        if (preference.matches) video.pause();
        else void video.play().catch(() => undefined);
      }
    };

    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => preference.removeEventListener("change", updatePlayback);
  }, [leftSrc, rightSrc]);

  return (
    <main
      id="works"
      aria-label="Selected works"
      className={styles.comparison}
      style={{ "--split": `${split}%` } as CSSProperties}
    >
      {rightSrc && <video ref={rightVideo} className={styles.video} src={rightSrc} muted loop playsInline preload="metadata" />}
      <div className={styles.left}>
        {leftSrc && <video ref={leftVideo} className={styles.video} src={leftSrc} muted loop playsInline preload="metadata" />}
      </div>
      <div className={styles.divider} aria-hidden="true" />
      <input
        className={styles.slider}
        type="range"
        min="0"
        max="100"
        step="0.5"
        value={split}
        aria-label="Amount of the left video shown"
        aria-valuetext={`${Math.round(split)}% left video`}
        onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
      />
    </main>
  );
}

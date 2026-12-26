"use client";

/**
 * Loads the animated cursor ONLY on desktop-class devices
 * (pointer:fine + >=1024px + no reduced-motion), so phones never
 * download or run cursor code. The chunk is dynamic-imported.
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const AnimatedCursor = dynamic(
  () => import("./materials").then((m) => m.AnimatedCursor),
  { ssr: false }
);

export function CursorMount() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return enabled ? <AnimatedCursor /> : null;
}

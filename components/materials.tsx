"use client";

/**
 * Unified material / interaction system (see globals.css for surfaces):
 *  - TiltTile: 3D pointer tilt (max ~6deg, spring) + cursor spotlight.
 *  - Magnetic: gentle magnetic pull for primary buttons (desktop only).
 *  - AnimatedCursor: dot + trailing labelled ring, pointer:fine only.
 * Touch: press-scale + snap scroll. Reduced motion: all of it rests.
 */
import {
  useEffect, useRef, useState, type ReactNode, type PointerEvent,
} from "react";
import {
  motion, useMotionValue, useSpring, useTransform, useReducedMotion,
} from "framer-motion";

const finePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches;

/* ------------------------------------------------------------------ */
/* Interactive tile: tilt + spotlight                                  */
/* ------------------------------------------------------------------ */

export function TiltTile({
  children, label, className = "",
}: {
  children: ReactNode; label?: string; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 180, damping: 22 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || !finePointer() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x); my.set(y);
    ref.current.style.setProperty("--mx", `${x * 100}%`);
    ref.current.style.setProperty("--my", `${y * 100}%`);
  }
  function onLeave() { mx.set(0.5); my.set(0.5); }

  return (
    <motion.div
      ref={ref}
      data-cursor={label}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      style={{
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      className={`tile-spotlight group/tile relative h-full rounded-[1.75rem] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic wrapper for primary buttons                                */
/* ------------------------------------------------------------------ */

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || !finePointer() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Animated cursor (desktop, pointer:fine only — see cursor-mount)     */
/* ------------------------------------------------------------------ */

export function AnimatedCursor() {
  const reduce = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const ringX = useSpring(cx, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(cy, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (reduce || !finePointer()) return;
    const move = (e: globalThis.PointerEvent) => {
      cx.set(e.clientX); cy.set(e.clientY); setVisible(true);
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor || null);
      setHovering(Boolean(labelled || t.closest("a, button, select, input, textarea, [role='tab']")));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [cx, cy, reduce]);

  if (reduce) return null;
  const expanded = Boolean(label);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      {/* trailing ring / label pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: expanded ? 76 : hovering ? 44 : 32,
            height: expanded ? 76 : hovering ? 44 : 32,
            opacity: visible ? 1 : 0,
            backgroundColor: expanded ? "rgba(47,230,115,0.94)" : "rgba(47,230,115,0.10)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/70 shadow-lg backdrop-blur-[2px]"
          style={{ translateX: "-50%", translateY: "-50%" }}
        >
          {label && (
            <span className="px-1 text-center text-[11px] font-bold uppercase tracking-wider text-[#04240f]">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
      {/* precise dot — native cursor stays visible and usable */}
      <motion.div style={{ x: cx, y: cy }} className="absolute left-0 top-0">
        <div
          className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity ${visible && !expanded ? "opacity-100" : "opacity-0"}`}
        />
      </motion.div>
    </div>
  );
}


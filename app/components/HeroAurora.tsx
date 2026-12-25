"use client";

import { useEffect, useRef } from "react";

const RAMP = " .:-=+xX#8@";
const COLS = 220;
const ROWS = 26;
const FRAME_MS = 1000 / 30;
const IDLE_MS = 100;
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type PointerState = { column: number; row: number; presence: number } | null;

const cells = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: COLS }, (_, col) => {
    const x = col - COLS / 2;
    const y = (31 - row) * 1.9;
    const distance = Math.hypot(x, y);
    const envelope =
      Math.sin(Math.atan2(y, x)) ** 2 *
      Math.min(Math.max(1.15 - distance / 110, 0), 1) *
      Math.min(Math.max((distance - 24) / 18, 0), 1) *
      1.4;
    return { distance, envelope, threshold: (BAYER[row % 4][col % 4] + 0.5) / 16 };
  }),
);

function renderFrame(time: number, pointer: PointerState) {
  let output = "";
  const active = pointer !== null && pointer.presence > 0;
  const presence = active ? Math.min(pointer.presence, 1) : 0;

  cells.forEach((row, rowIndex) => {
    row.forEach(({ distance, envelope, threshold }, colIndex) => {
      let sample = distance;
      let boost = 0;
      if (active && pointer) {
        const dx = colIndex - pointer.column;
        const dy = (rowIndex - pointer.row) * 1.9;
        const radius = Math.hypot(dx, dy);
        const falloff = radius / 20;
        if (radius > 0 && falloff < 2.5) {
          const push = 9 * presence * falloff * Math.exp(0.5 - falloff * falloff) * Math.SQRT2;
          const sx = colIndex - (dx / radius) * push;
          const sy = rowIndex - (dy / radius) * push / 1.9;
          sample = Math.hypot(sx - COLS / 2, (31 - sy) * 1.9);
          boost = Math.exp(-(falloff * falloff)) * presence * 0.6;
        }
      }
      let intensity = (0.5 + 0.5 * Math.sin(sample * 0.3 - time * 0.35)) ** 3.5 * envelope * (1 + boost);
      if (intensity < 0.05) intensity = 0;
      intensity = Math.min(Math.max(intensity, 0), 1);
      const scaled = intensity * 10;
      const index = Math.min(10, Math.floor(scaled) + (scaled % 1 > threshold ? 1 : 0));
      output += RAMP[index];
    });
    output += "\n";
  });
  return output;
}

export default function 
HeroAurora() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    const hero = pre?.closest(".hero");
    if (!pre || !(hero instanceof HTMLElement)) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pre.textContent = renderFrame(0, null);
    if (reduceMotion) return;

    let frame = 0;
    let last = 0;
    let visible = true;
    let disposed = false;
    let pointer: { x: number; y: number } | null = null;
    let smoothX = 0;
    let smoothY = 0;
    let presence = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (now: number) => {
      if (disposed || document.hidden || !visible) {
        stop();
        return;
      }
      const wait = pointer || presence > 0 ? FRAME_MS : IDLE_MS;
      if (now - last >= wait) {
        last = now;
        if (pointer) {
          smoothX += (pointer.x - smoothX) * 0.28;
          smoothY += (pointer.y - smoothY) * 0.28;
        }
        presence += ((pointer ? 1 : 0) - presence) * 0.18;
        if (!pointer && presence < 0.01) presence = 0;
        const box = pre.getBoundingClientRect();
        const state =
          presence > 0 && box.width > 0 && box.height > 0
            ? { column: (smoothX / box.width) * COLS, row: (smoothY / box.height) * ROWS, presence }
            : null;
        pre.textContent = renderFrame(now / 1000, state);
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && !disposed && !document.hidden && visible) frame = requestAnimationFrame(tick);
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = pre.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (presence === 0) {
        smoothX = pointer.x;
        smoothY = pointer.y;
      }
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") pointer = null;
    };

    hero.addEventListener("pointermove", onPointer);
    hero.addEventListener("pointerenter", onPointer);
    hero.addEventListener("pointerleave", onLeave);
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(pre);
    start();

    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerenter", onPointer);
      hero.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="hero-art" aria-hidden="true">
      <pre ref={preRef}>{renderFrame(0, null)}</pre>
    </div>
  );
}

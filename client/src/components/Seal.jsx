import { useEffect, useRef } from "react";
import { drawSeal, sealParams } from "@/lib/seal";
import { cn } from "@/lib/utils";

const INK = { ink: "rgba(169, 220, 207, 0.62)", stamp: "rgba(240, 112, 77, 0.85)" };

export default function Seal({ seed, className }) {
  const canvasRef = useRef(null);
  const current = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const target = sealParams(seed);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!current.current || still) current.current = target;
    let frame = 0;

    const paint = () => {
      const size = canvas.clientWidth;
      if (!size) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const pixels = Math.round(size * ratio);
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawSeal(ctx, size, current.current, INK);
    };

    const step = () => {
      let furthest = 0;
      current.current = current.current.map((value, i) => {
        const gap = target[i] - value;
        furthest = Math.max(furthest, Math.abs(gap));
        return value + gap * 0.12;
      });
      const settled = furthest < 0.0008;
      if (settled) current.current = target;
      paint();
      if (!settled) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [seed]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block aspect-square", className)} />;
}

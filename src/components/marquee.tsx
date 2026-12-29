"use client";

import { useEffect, useRef } from "react";

/**
 * Endless row: the content is rendered `copies` times and shifted by half its width.
 * The movement is a pure CSS transform, so it runs on the compositor.
 */
export function Marquee({
  children,
  seconds,
  copies = 2,
  fade,
}: {
  children: React.ReactNode;
  seconds: number;
  /** Must be even, and enough to cover the viewport twice. */
  copies?: number;
  /** Fade the edges into a black section background. */
  fade?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const animation = track.current?.getAnimations()[0];
    if (!el || !animation) return; // no animation under prefers-reduced-motion

    let frame = 0;
    /** Ease to a new speed instead of stopping dead. */
    const easeTo = (rate: number) => {
      cancelAnimationFrame(frame);
      const from = animation.playbackRate;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 400));
        animation.playbackRate = from + (rate - from) * t;
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    let slowed = false;
    const slow = () => {
      if (!slowed) easeTo(0);
      slowed = true;
    };
    const resume = () => {
      if (slowed) easeTo(1);
      slowed = false;
    };
    // Only a real mouse movement pauses the row. With :hover it would also freeze
    // whenever the page is scrolled underneath a resting cursor.
    let last: string | undefined;
    const onMove = (e: PointerEvent) => {
      const at = `${e.screenX},${e.screenY}`;
      if (e.pointerType === "mouse" && last !== undefined && at !== last) slow();
      last = at;
    };
    const onLeave = () => {
      last = undefined;
      resume();
    };

    const visibility = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? animation.play() : animation.pause()),
      { rootMargin: "200px 0px" },
    );
    visibility.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", slow);
    el.addEventListener("focusout", resume);
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", slow);
      el.removeEventListener("focusout", resume);
    };
  }, []);

  const edge = "pointer-events-none absolute inset-y-0 z-10 w-[5%] from-black to-transparent";

  return (
    <div ref={root} className="relative">
      <div className="marquee no-scrollbar overflow-hidden">
        <div
          ref={track}
          className="marquee-track flex w-max animate-marquee will-change-transform"
          style={{ "--marquee-duration": `${seconds}s` } as React.CSSProperties}
        >
          {Array.from({ length: copies }, (_, i) => (
            <ul key={i} inert={i > 0} aria-hidden={i > 0} className="flex shrink-0">
              {children}
            </ul>
          ))}
        </div>
      </div>
      {fade && (
        <>
          <div className={`${edge} left-0 bg-gradient-to-r`} />
          <div className={`${edge} right-0 bg-gradient-to-l`} />
        </>
      )}
    </div>
  );
}

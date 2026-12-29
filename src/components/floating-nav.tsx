"use client";

import { useEffect, useState } from "react";
import { nav } from "@/content";

/** Compact pill nav that appears once the hero has scrolled away. */
export function FloatingNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const ids = ["hero", ...nav.map((n) => n.id)];
    // Section offsets are measured only when the layout changes, so the scroll
    // handler never forces a layout.
    let tops: number[] = [];
    let end = Infinity;
    const update = () => {
      const line = window.scrollY + window.innerHeight * 0.4;
      const passed = tops.filter((top) => top <= line).length;
      setActive(ids[window.scrollY >= end ? ids.length - 1 : Math.max(0, passed - 1)]);
    };
    const measure = () => {
      tops = ids.map(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) + window.scrollY,
      );
      end = document.documentElement.scrollHeight - window.innerHeight - 4;
      update();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, []);

  const hidden = active === "hero";

  return (
    <nav
      aria-label="Sections"
      inert={hidden}
      className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 gap-0.5 rounded-full border border-white/10 bg-ink/95 p-1 shadow-xl shadow-black/20 transition-[translate,opacity] duration-300 ${
        hidden ? "-translate-y-20 opacity-0" : ""
      }`}
    >
      {nav.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={active === item.id ? "true" : undefined}
          className={`rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${
            active === item.id ? "bg-white text-ink" : "text-mist hover:text-white"
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

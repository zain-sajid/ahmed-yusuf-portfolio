"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { decks } from "@/content";

export function DeckCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // Where the last arrow/dot click is heading, so quick clicks add up instead of
  // counting from whichever slide is passing by mid-scroll.
  const target = useRef(0);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  function go(to: number) {
    const el = track.current;
    if (!el) return;
    const i = (to + decks.length) % decks.length;
    target.current = i;
    el.scrollTo({ left: i * el.clientWidth });
  }

  function onScroll() {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    setIndex(i);
    clearTimeout(settle.current);
    settle.current = setTimeout(() => (target.current = i), 150);
  }

  const arrow =
    "absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white transition hover:bg-black/50";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="PowerPoint decks"
      className="relative mx-auto max-w-[931px] overflow-hidden rounded-[28px] md:rounded-[40px]"
    >
      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth motion-reduce:scroll-auto"
      >
        {decks.map((deck, i) => (
          <a
            key={deck.title}
            href={deck.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={i === index ? 0 : -1}
            aria-label={`${deck.title} (opens slides)`}
            className={`group relative flex h-[242px] w-full shrink-0 snap-center items-center justify-center md:h-[280px] ${
              deck.tone === "light" ? "text-white" : "text-ink"
            }`}
            style={{ background: deck.background }}
          >
            {deck.photo && (
              <Image
                src={deck.photo}
                alt=""
                fill
                sizes="(min-width: 931px) 931px, 100vw"
                className={`object-cover ${deck.tone === "dark" ? "object-[50%_70%]" : ""}`}
              />
            )}
            {deck.photo && deck.tone === "light" && (
              <span className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent" />
            )}
            <span className="absolute inset-x-4 top-5 text-center text-base font-medium">
              {deck.title}
              {"\u00a0"}
              <span
                aria-hidden
                className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </span>
            {deck.logos && (
              <span className="flex flex-col items-center gap-6 transition-transform duration-500 group-hover:scale-[1.04] md:flex-row md:gap-14">
                {deck.logos.map((logo) => (
                  <Image
                    key={logo.src}
                    src={logo.src}
                    alt={logo.alt}
                    width={600}
                    height={200}
                    className={`w-auto ${logo.className}`}
                  />
                ))}
              </span>
            )}
          </a>
        ))}
      </div>

      <button type="button" aria-label="Previous deck" onClick={() => go(target.current - 1)} className={`${arrow} left-3 md:left-5`}>
        <Chevron d="m15 5-7 7 7 7" />
      </button>
      <button type="button" aria-label="Next deck" onClick={() => go(target.current + 1)} className={`${arrow} right-3 md:right-5`}>
        <Chevron d="m9 5 7 7-7 7" />
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 rounded-full bg-black/25 px-1.5">
        {decks.map((deck, i) => (
          <button
            key={deck.title}
            type="button"
            aria-label={`Show ${deck.title}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className="grid h-7 w-5 place-items-center"
          >
            <span
              className={`size-2 rounded-full bg-white transition ${i === index ? "scale-125" : "opacity-50"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
      <path d={d} />
    </svg>
  );
}

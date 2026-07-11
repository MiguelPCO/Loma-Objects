"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type PinnedProductStoryProps = {
  title: string;
  text: string;
  items: string[];
};

export function PinnedProductStory({ title, text, items }: PinnedProductStoryProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".story-line",
        { autoAlpha: 0.5, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 72%",
            end: "bottom 35%",
            scrub: true
          }
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="page-shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.78fr_1.22fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="max-w-3xl font-display text-5xl leading-[0.95] text-nose md:text-7xl">{title}</h2>
        <p className="mt-7 max-w-xl text-base leading-8 text-walnut/72 md:text-lg">{text}</p>
      </div>
      <div className="grid gap-5">
        {items.map((item, index) => (
          <article key={item} className="story-line border-t border-nose/12 pt-6">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-walnut/46">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-4 max-w-3xl text-2xl leading-9 text-nose md:text-4xl md:leading-[1.05]">
              {item}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MotionImage } from "@/components/MotionImage";

gsap.registerPlugin(ScrollTrigger);

export function ProductGalleryRail({ images, name }: { images: string[]; name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rail.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tween = gsap.to(rail.current, {
        xPercent: -34,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 78%",
          end: "bottom top",
          scrub: 0.8
        }
      });

      return () => tween.kill();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-hidden bg-nose py-16 text-bone md:py-24">
      <div className="page-shell mb-12 grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
        <h2 className="max-w-4xl font-display text-5xl leading-[0.95] md:text-7xl">
          Diez miradas para entender una pieza.
        </h2>
        <p className="max-w-xl text-base leading-8 text-bone/68">
          No son imágenes de relleno: muestran uso, escala, sombra, material y presencia real en casa.
        </p>
      </div>
      <div ref={rail} className="flex w-max gap-4 pl-4 md:pl-8">
        {images.map((image, index) => (
          <MotionImage
            key={image}
            src={image}
            alt={`${name}, escena ${index + 1}`}
            ratio={index % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}
            className="w-[76vw] shrink-0 md:w-[34vw] xl:w-[27vw]"
            sizes="(max-width: 768px) 76vw, 34vw"
            priority={index === 0}
          />
        ))}
      </div>
    </section>
  );
}

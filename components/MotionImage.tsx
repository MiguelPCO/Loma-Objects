"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type MotionImageProps = {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function MotionImage({
  src,
  alt,
  ratio = "aspect-[4/3]",
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false
}: MotionImageProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        root.current,
        { scale: 0.96, y: 18 },
        {
          scale: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 92%",
            end: "bottom 20%",
            scrub: true
          }
        }
      );
    },
    { scope: root }
  );

  return (
    <div ref={root} className={`group overflow-hidden bg-travertine/30 ${ratio} ${className}`}>
      <div className="relative h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? undefined : "eager"}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "split";
};

export function SectionIntro({ eyebrow, title, text, align = "left" }: SectionIntroProps) {
  if (align === "split") {
    return (
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1fr] lg:items-end">
        <div>
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="max-w-3xl font-display text-5xl leading-[0.95] text-nose md:text-7xl">
            {title}
          </h2>
        </div>
        {text ? <p className="max-w-2xl text-base leading-8 text-walnut/72 md:text-lg">{text}</p> : null}
      </div>
    );
  }

  return (
    <div>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="max-w-4xl font-display text-5xl leading-[0.95] text-nose md:text-7xl">{title}</h2>
      {text ? <p className="mt-6 max-w-2xl text-base leading-8 text-walnut/72 md:text-lg">{text}</p> : null}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/62">
      {children}
    </p>
  );
}

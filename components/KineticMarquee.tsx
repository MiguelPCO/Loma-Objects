"use client";

const words = ["descanso", "alerta", "mirada", "lomo", "perfil", "juego", "materia", "casa"];

export function KineticMarquee() {
  return (
    <div className="relative h-24 w-full max-w-full overflow-hidden border-y border-nose/10 bg-bone/72 md:h-32">
      <div className="marquee-track absolute left-0 top-1/2 flex w-max -translate-y-1/2 items-center gap-8">
        {[...words, ...words, ...words].map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="font-display text-5xl leading-none text-nose/82 md:text-7xl"
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

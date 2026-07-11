import type { Material } from "@/lib/data";

export function MaterialPanel({ material, index }: { material: Material; index: number }) {
  return (
    <article className="grid gap-6 border-t border-nose/15 py-7 md:grid-cols-[0.22fr_0.5fr_1fr]">
      <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/48">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="font-display text-4xl leading-none text-nose">{material.name}</h3>
      <div className="grid gap-5 text-sm leading-7 text-walnut/74 md:grid-cols-2">
        <p>{material.tone} {material.use}</p>
        <p>
          <span className="font-medium text-nose">Cuidado:</span> {material.care}{" "}
          <span className="font-medium text-nose">Riesgo:</span> {material.risk}
        </p>
      </div>
    </article>
  );
}

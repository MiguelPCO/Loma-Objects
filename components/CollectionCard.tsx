import Link from "next/link";
import { ImageFrame } from "@/components/ImageFrame";
import { type Collection } from "@/lib/data";

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <article className="grid gap-5 border-t border-nose/15 pt-5 md:grid-cols-[0.58fr_1fr] md:items-start">
      <div>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-walnut/52">
          {collection.number}
        </p>
        <h3 className="mt-3 font-display text-4xl leading-none text-nose">{collection.name}</h3>
        <p className="mt-4 text-sm leading-6 text-walnut/70">{collection.summary}</p>
        <Link
          href={`/colecciones/${collection.slug}`}
          className="mt-6 inline-flex font-mono text-[0.68rem] uppercase tracking-[0.2em] text-nose underline decoration-nose/25 underline-offset-4 transition hover:decoration-nose"
        >
          Ver colección
        </Link>
      </div>
      <ImageFrame src={collection.image} alt={`Coleccion ${collection.name}`} ratio="aspect-[16/10]" />
    </article>
  );
}

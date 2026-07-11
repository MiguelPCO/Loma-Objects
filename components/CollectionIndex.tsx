import Link from "next/link";
import { collections, productsByCollection } from "@/lib/data";

export function CollectionIndex() {
  return (
    <div className="border-y border-nose/12">
      {collections.map((collection) => {
        const count = productsByCollection(collection.slug).length;

        return (
          <Link
            key={collection.slug}
            href={`/colecciones/${collection.slug}`}
            className="group grid gap-5 border-b border-nose/10 py-5 transition duration-300 last:border-b-0 hover:bg-bone/55 md:grid-cols-[0.18fr_0.58fr_1fr_0.22fr] md:items-center"
          >
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-walnut/54">
              {collection.number}
            </span>
            <span className="font-display text-4xl leading-none text-nose md:text-5xl">
              {collection.name} <span className="font-mono text-[0.78rem] text-walnut/46">({String(count).padStart(2, "0")})</span>
            </span>
            <span className="max-w-2xl text-sm leading-6 text-walnut/70">{collection.gesture}</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-nose/58 md:text-right">
              {count === 1 ? "1 objeto" : `${count} objetos`}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

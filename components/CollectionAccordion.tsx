import Image from "next/image";
import Link from "next/link";
import { collections, productsByCollection } from "@/lib/data";

export function CollectionAccordion() {
  return (
    <div className="group grid gap-3 lg:h-[560px] lg:grid-cols-6">
      {collections.map((collection) => {
        const representative = productsByCollection(collection.slug)[0];
        return (
          <Link
            key={collection.slug}
            href={`/colecciones/${collection.slug}`}
            className="group/item relative min-h-[260px] overflow-hidden bg-nose text-bone transition-all duration-700 ease-out lg:col-span-1 lg:group-hover:col-span-1 lg:hover:col-span-2"
          >
            {representative ? (
              <Image
                src={representative.image}
                alt={representative.name}
                fill
                sizes="(max-width: 1024px) 100vw, 24vw"
                className="object-cover opacity-76 transition duration-700 ease-out group-hover/item:scale-105"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-nose via-nose/24 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/58">
                {String(productsByCollection(collection.slug).length).padStart(2, "0")} objetos
              </p>
              <h3 className="mt-2 font-display text-4xl leading-none">{collection.name}</h3>
              <p className="mt-4 max-w-sm text-sm leading-6 text-bone/70 lg:opacity-0 lg:transition lg:duration-500 lg:group-hover/item:opacity-100">
                {collection.summary}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

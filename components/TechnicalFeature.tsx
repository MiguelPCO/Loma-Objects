import { ImageFrame } from "@/components/ImageFrame";
import { getCollection, products } from "@/lib/data";
import { sectionAssets } from "@/lib/section-assets";

const featured = products[0];

export function TechnicalFeature() {
  const collection = getCollection(featured.collectionSlug);

  return (
    <section className="bg-olive text-bone">
      <div className="page-shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-bone/62">
            Anatomía de producto
          </p>
          <h2 className="max-w-3xl font-display text-5xl leading-[0.95] md:text-7xl">
            Hecho para durar, diseñado para acompañar.
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-8 text-bone/72 md:text-lg">
            Cada pieza se presenta con función, material, dimensiones, cuidados y una hipótesis de precio visible. La web debe vender criterio antes que impulso.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {[
              ["SKU", featured.sku],
              ["Colección", collection?.name ?? "LOMA"],
              ["Dimensiones", featured.size],
              ["Rango", featured.price],
              ["Material MVP", featured.materials],
              ["Uso", featured.categories.join(" / ")]
            ].map(([label, value]) => (
              <div key={label} className="border-t border-bone/18 pt-3">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-bone/52">{label}</p>
                <p className="mt-2 text-sm leading-6 text-bone/86">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <ImageFrame
            src={sectionAssets.anatomy}
            alt="Lamina de anatomia de producto con dimensiones, materiales y criterios de durabilidad"
            ratio="aspect-[16/11]"
            className="bg-bone shadow-mineral"
            fit="contain"
          />
          <div className="mt-5 grid gap-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-bone/64 sm:grid-cols-3">
            <span>Base estable</span>
            <span>Radio suave</span>
            <span className="sm:text-right">Packaging probado</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ImageFrame } from "@/components/ImageFrame";
import type { Product } from "@/lib/data";

export function ProductCard({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <article className="group h-full border-t border-nose/15 pt-4">
      <Link href={`/objetos/${product.slug}`} className="flex h-full min-h-[520px] flex-col">
        <ImageFrame
          src={product.image}
          alt={product.name}
          ratio="aspect-[4/3]"
          className="mb-5"
          priority={large}
        />
        <div className="grid min-h-[96px] gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-walnut/55">
              {String(product.commercialRank).padStart(2, "0")} / {product.sku}
            </p>
            <h3 className="line-clamp-2 font-display text-3xl leading-none text-nose">{product.name}</h3>
          </div>
          <span className="max-w-48 border border-nose/12 px-3 py-2 text-left font-mono text-[0.58rem] uppercase leading-4 tracking-[0.14em] text-nose sm:text-right">
            {product.price}
          </span>
        </div>
        <p className="mt-4 line-clamp-2 min-h-[48px] max-w-md text-sm leading-6 text-walnut/70">{product.summary}</p>
        <div className="mt-auto grid min-h-[108px] gap-2 border-t border-nose/10 pt-4 font-mono text-[0.62rem] uppercase leading-5 tracking-[0.16em] text-nose/58 sm:grid-cols-2">
          <span className="line-clamp-2">{product.pose}</span>
          <span className="line-clamp-2">{product.size}</span>
          <span className="line-clamp-2">{product.materials}</span>
          <span className="line-clamp-2">{product.categories.slice(0, 2).join(" / ")}</span>
        </div>
      </Link>
    </article>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import {
  collections,
  materialFilters,
  productCategories,
  products
} from "@/lib/data";

export function ProductExplorer() {
  const [collection, setCollection] = useState("todas");
  const [category, setCategory] = useState("todos");
  const [material, setMaterial] = useState("todos");

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const collectionMatch = collection === "todas" || product.collectionSlug === collection;
      const categoryMatch = category === "todos" || product.categories.includes(category);
      const materialMatch = material === "todos" || product.materialFilters.includes(material);
      return collectionMatch && categoryMatch && materialMatch;
    });
  }, [collection, category, material]);

  return (
    <div>
      <div className="mb-10 grid gap-4 border-y border-nose/12 py-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCollection("todas")}
            className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition ${
              collection === "todas" ? "border-nose bg-nose text-bone" : "border-nose/15 text-nose hover:border-nose"
            }`}
          >
            Todas
          </button>
          {collections.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCollection(item.slug)}
              className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition ${
                collection === item.slug ? "border-nose bg-nose text-bone" : "border-nose/15 text-nose hover:border-nose"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("todos")}
            className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition ${
              category === "todos" ? "border-nose bg-nose text-bone" : "border-nose/15 text-nose hover:border-nose"
            }`}
          >
            Todos los usos
          </button>
          {productCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition ${
                category === item ? "border-nose bg-nose text-bone" : "border-nose/15 text-nose hover:border-nose"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMaterial("todos")}
            className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition ${
              material === "todos" ? "border-nose bg-nose text-bone" : "border-nose/15 text-nose hover:border-nose"
            }`}
          >
            Todos los materiales
          </button>
          {materialFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMaterial(item)}
              className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition ${
                material === item ? "border-nose bg-nose text-bone" : "border-nose/15 text-nose hover:border-nose"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {visibleProducts.length ? (
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="border border-nose/12 bg-bone/60 p-8">
          <p className="font-display text-3xl text-nose">No hay piezas en esta selección.</p>
          <p className="mt-3 max-w-lg text-sm leading-6 text-walnut/70">
            Prueba con otra colección o estado de desarrollo.
          </p>
        </div>
      )}
    </div>
  );
}

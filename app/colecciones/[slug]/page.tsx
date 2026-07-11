import { notFound } from "next/navigation";
import { ImageFrame } from "@/components/ImageFrame";
import { ProductCard } from "@/components/ProductCard";
import { collections, getCollection, productsByCollection } from "@/lib/data";

type CollectionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  return {
    title: collection ? collection.name : "Colección"
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const collectionProducts = productsByCollection(collection.slug);

  return (
    <>
      <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:py-20">
        <div>
          <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
            Colección {collection.number}
          </p>
          <h1 className="font-display text-7xl leading-[0.88] text-nose md:text-9xl">{collection.name}</h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-walnut/75">{collection.description}</p>
        </div>
        <ImageFrame src={collection.image} alt={collection.name} ratio="aspect-[16/10]" />
      </section>
      <section className="border-y border-nose/10 bg-nose text-bone">
        <div className="page-shell grid gap-8 py-14 md:grid-cols-[0.4fr_1fr]">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-bone/54">Gesto origen</p>
          <p className="font-display text-4xl leading-tight md:text-6xl">{collection.gesture}</p>
        </div>
      </section>
      <section className="page-shell section-pad">
        <h2 className="mb-12 font-display text-5xl leading-none text-nose">Objetos de la colección</h2>
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {collectionProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}

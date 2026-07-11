import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { ImageFrame } from "@/components/ImageFrame";
import { MotionImage } from "@/components/MotionImage";
import { PinnedProductStory } from "@/components/PinnedProductStory";
import { ProductCard } from "@/components/ProductCard";
import { ProductGalleryRail } from "@/components/ProductGalleryRail";
import { ProductVisual } from "@/components/ProductVisual";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getCollection, getProduct, products, productsByCollection } from "@/lib/data";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product ? product.name : "Objeto"
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getCollection(product.collectionSlug);
  const related = productsByCollection(product.collectionSlug)
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);
  const gallery = product.gallery.slice(0, 10);

  return (
    <>
      <section className="page-shell grid min-h-[calc(100dvh-72px)] gap-10 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-16">
        <MotionImage src={product.image} alt={product.name} ratio="aspect-[5/4]" priority />
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
            {product.sku} / {collection?.name ?? "LOMA"}
          </p>
          <h1 className="max-w-6xl font-display text-6xl leading-[0.9] text-nose md:text-8xl">
            {product.name}
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-walnut/76">{product.ritual}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-nose/15 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-nose">
              {product.price}
            </span>
            <span className="rounded-full border border-nose/15 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-nose">
              {product.size}
            </span>
          </div>
          <div className="mt-9">
            <ButtonLink href="/preventa">Unirse a la preventa</ButtonLink>
          </div>
          <div className="mt-10">
            <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
              Ficha técnica
            </p>
            <Spec label="Función" value={product.function} />
            <Spec label="Pose" value={product.pose} />
            <Spec label="Colección" value={collection?.name ?? "LOMA"} />
            <Spec label="Materiales" value={product.materials} />
            <Spec label="Dimensiones" value={product.size} />
            {product.weight ? <Spec label="Peso" value={product.weight} /> : null}
            <Spec label="Cuidados" value={product.care} />
            <Spec label="Packaging" value={product.packaging} />
          </div>
        </div>
      </section>

      <ProductGalleryRail images={gallery} name={product.name} />

      <PinnedProductStory
        title="Por qué existe."
        text={product.description}
        items={product.useCases}
      />

      <section className="border-y border-nose/10 bg-bone/62">
        <div className="page-shell grid gap-12 py-24 md:py-36 lg:grid-cols-[0.82fr_1.18fr]">
          <ScrollReveal>
            <h2 className="max-w-4xl font-display text-5xl leading-[0.95] text-nose md:text-7xl">
              Materia, gesto y fabricación hablan el mismo idioma.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-walnut/72">{product.scaleContext}</p>
          </ScrollReveal>
          <div className="grid gap-6">
            {[
              ["Materia y tacto", product.materialStory],
              ["Del gesto al objeto", product.designNotes],
              ["Producción", product.productionNotes]
            ].map(([title, text]) => (
              <ScrollReveal key={title} className="border-t border-nose/12 pt-6">
                <h3 className="font-display text-4xl leading-none text-nose">{title}</h3>
                <p className="mt-4 max-w-3xl text-base leading-8 text-walnut/72">{text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell pb-24 pt-8 md:pb-36 md:pt-12">
        <div className="grid grid-flow-dense gap-5 md:grid-cols-6">
          {gallery.map((image, index) => (
            <MotionImage
              key={image}
              src={image}
              alt={`${product.name}, imagen ${index + 1}`}
              ratio={index === 0 || index === 7 ? "aspect-[5/4]" : index % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}
              className={
                index === 0 || index === 1
                  ? "md:col-span-3"
                  : index === 6
                    ? "md:col-span-4"
                    : index === 7
                      ? "md:col-span-2"
                      : "md:col-span-2"
              }
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ))}
        </div>
      </section>

      <section className="bg-travertine/28">
        <div className="page-shell grid gap-12 py-24 md:py-36 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <h2 className="max-w-4xl font-display text-5xl leading-[0.95] text-nose md:text-7xl">
              Cuidado lento, envío pensado.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-walnut/72">{product.preorderReason}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-4xl leading-none text-nose">Cuidados</h3>
              <div className="mt-6 grid gap-3">
                {product.careDetails.map((item) => (
                  <div key={item} className="technical-row">
                    <span>Cuidado</span>
                    <span className="text-nose">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-4xl leading-none text-nose">Packaging</h3>
              <div className="mt-6 grid gap-3">
                {product.packagingDetails.map((item) => (
                  <div key={item} className="technical-row">
                    <span>Envío</span>
                    <span className="text-nose">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell section-pad">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
              Interés de preventa
            </p>
            <h2 className="font-display text-5xl leading-[0.95] text-nose md:text-7xl">
              Dinos si esta pieza debería abrir producción.
            </h2>
          </div>
          <WaitlistForm />
        </div>
      </section>

      {related.length ? (
        <section className="page-shell pb-24">
          <h2 className="mb-10 font-display text-5xl leading-none text-nose">Piezas relacionadas</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="technical-row">
      <span>{label}</span>
      <span className="text-nose">{value}</span>
    </div>
  );
}

import { ButtonLink } from "@/components/ButtonLink";
import { ImageFrame } from "@/components/ImageFrame";
import { ProductCard } from "@/components/ProductCard";
import { SectionIntro } from "@/components/SectionIntro";
import { products } from "@/lib/data";
import { sectionAssets } from "@/lib/section-assets";

export const metadata = {
  title: "Regalos"
};

export default function GiftsPage() {
  const giftProducts = products
    .filter((product) => product.categories.includes("Regalo"))
    .sort((a, b) => a.commercialRank - b.commercialRank)
    .slice(0, 6);

  return (
    <>
      <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:py-20">
        <SectionIntro
          eyebrow="Regalos"
          title="Regalo emocional premium, sin lenguaje cursi."
          text="LOMA permite regalar vínculo, casa y diseño sin caer en merchandising animal ni decoración literal."
        />
        <ImageFrame
          src={sectionAssets.gifts}
          alt="Sistema de gift packaging LOMA con caja, bolsa, certificado y mensaje"
          ratio="aspect-[16/10]"
          className="bg-bone"
          fit="contain"
        />
      </section>
      <section className="page-shell pb-24">
        <div className="mb-16">
          <ImageFrame
            src={sectionAssets.packagingComplete}
            alt="Packaging completo LOMA preparado para regalar"
            ratio="aspect-[16/9]"
            className="bg-bone shadow-mineral"
            fit="contain"
          />
        </div>
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {giftProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <div className="mt-12">
          <ButtonLink href="/preventa">Preparar regalo en preventa</ButtonLink>
        </div>
      </section>
    </>
  );
}

import { CollectionCard } from "@/components/CollectionCard";
import { ImageFrame } from "@/components/ImageFrame";
import { SectionIntro } from "@/components/SectionIntro";
import { collections } from "@/lib/data";
import { sectionAssets } from "@/lib/section-assets";

export const metadata = {
  title: "Colecciones"
};

export default function CollectionsPage() {
  return (
    <section className="page-shell section-pad">
      <SectionIntro
        eyebrow="Colecciones"
        title="El podenco como sistema formal."
        text="Cada familia nace de un gesto concreto y se traduce a usos domésticos: contener, colgar, sostener, iluminar, apoyar o señalar."
        align="split"
      />
      <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <ImageFrame
          src={sectionAssets.collectionComplete}
          alt="Coleccion completa de LOMA Objects con objetos de entrada, mesa, incienso, soporte movil y candelabro"
          ratio="aspect-[16/10]"
          className="shadow-mineral"
        />
        <ImageFrame
          src={sectionAssets.poseSystem}
          alt="Lamina del sistema formal pose to product"
          ratio="aspect-[4/5]"
          className="bg-bone"
          fit="contain"
        />
      </div>
      <div className="mt-16 grid gap-12">
        {collections.map((collection) => (
          <CollectionCard key={collection.slug} collection={collection} />
        ))}
      </div>
    </section>
  );
}

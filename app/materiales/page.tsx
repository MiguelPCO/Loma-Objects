import { ImageFrame } from "@/components/ImageFrame";
import { MaterialPanel } from "@/components/MaterialPanel";
import { SectionIntro } from "@/components/SectionIntro";
import { materials } from "@/lib/data";
import { sectionAssets } from "@/lib/section-assets";

export const metadata = {
  title: "Materiales"
};

export default function MaterialsPage() {
  return (
    <>
      <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:py-20">
        <SectionIntro
          eyebrow="Materiales"
          title="Materia que explica precio, tacto y permanencia."
          text="Cada material se elige por lo que resuelve: peso, limpieza, estabilidad, calidez, precisión o escala productiva."
        />
        <ImageFrame
          src={sectionAssets.materials}
          alt="Material board LOMA con materiales nobles y honestos"
          ratio="aspect-[16/10]"
          className="bg-bone"
          fit="contain"
        />
      </section>
      <section className="page-shell pb-24">
        <div className="mb-20 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-end">
          <SectionIntro
            eyebrow="Close-ups"
            title="La textura decide si una pieza puede quedarse."
            text="Vetas abiertas, ceramica mate arena, laton envejecido, lino natural y piedra con irregularidades visibles. LOMA no es brillo de escaparate: es tacto, peso y envejecimiento honesto."
          />
          <ImageFrame
            src={sectionAssets.materialCloseups}
            alt="Close-ups de nogal, roble, ceramica mate, travertino, lino y laton"
            ratio="aspect-[16/11]"
            className="bg-bone"
            fit="contain"
          />
        </div>
        {materials.map((material, index) => (
          <MaterialPanel key={material.slug} material={material} index={index} />
        ))}
      </section>
    </>
  );
}

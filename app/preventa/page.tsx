import { ImageFrame } from "@/components/ImageFrame";
import { SectionIntro } from "@/components/SectionIntro";
import { WaitlistForm } from "@/components/WaitlistForm";
import { sectionAssets } from "@/lib/section-assets";

export const metadata = {
  title: "Preventa"
};

export default function PreorderPage() {
  return (
    <>
      <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:py-20">
        <SectionIntro
          eyebrow="Preventa"
          title="Primera edición: interés antes de producción."
          text="LOMA abre con lista de interés para validar qué piezas, materiales y rangos de precio merecen pasar a prototipo y producción piloto."
        />
        <ImageFrame
          src={sectionAssets.packagingComplete}
          alt="Packaging completo de preventa LOMA con caja, bolsa, certificado y tarjetas"
          ratio="aspect-[16/10]"
          className="bg-bone"
          fit="contain"
        />
      </section>
      <section className="page-shell grid gap-10 pb-24 lg:grid-cols-[0.74fr_1.26fr]">
        <div className="border-t border-nose/15 pt-5">
          <h2 className="font-display text-4xl leading-none text-nose">Qué ocurre después</h2>
          <div className="mt-8 grid gap-4">
            {[
              "Registramos interés por producto y material.",
              "Priorizamos cinco prototipos según señales reales.",
              "Prototipamos en materiales de riesgo medio.",
              "Abrimos una producción piloto con cantidades limitadas."
            ].map((item, index) => (
              <div key={item} className="technical-row">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className="text-nose">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <WaitlistForm />
      </section>
    </>
  );
}

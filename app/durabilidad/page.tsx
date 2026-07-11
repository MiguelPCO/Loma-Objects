import { ButtonLink } from "@/components/ButtonLink";
import { ImageFrame } from "@/components/ImageFrame";
import { SectionIntro } from "@/components/SectionIntro";
import { sectionAssets } from "@/lib/section-assets";

export const metadata = {
  title: "Durabilidad"
};

export default function DurabilityPage() {
  return (
    <>
      <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:py-20">
        <SectionIntro
          eyebrow="Durabilidad"
          title="Made to last, traducido a escala doméstica."
          text="La promesa de LOMA no es solo estética. Cada pieza debe sostener uso, limpieza, montaje, envío y presencia en casa."
        />
        <ImageFrame
          src={sectionAssets.durability}
          alt="Durability and care board de LOMA con pruebas, packaging y cuidados"
          ratio="aspect-[16/10]"
          className="bg-bone"
          fit="contain"
        />
      </section>
      <section className="bg-nose text-bone">
        <div className="page-shell grid gap-6 py-16 md:grid-cols-3 lg:py-24">
          {[
            ["Estabilidad", "Peso, base y fricción se prueban antes de cerrar forma."],
            ["Superficie", "Fieltro, corcho o silicona si el objeto toca madera, piedra o pared."],
            ["Cuidado", "Cada producto necesita instrucciones honestas de limpieza y límites de uso."]
          ].map(([title, text]) => (
            <article key={title} className="border-t border-bone/20 pt-5">
              <h2 className="font-display text-4xl leading-none">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-bone/68">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="page-shell section-pad">
        <ImageFrame
          src={sectionAssets.packagingComplete}
          alt="Packaging completo LOMA pensado para proteger y acompanar"
          ratio="aspect-[16/9]"
          className="mb-16 bg-bone shadow-mineral"
          fit="contain"
        />
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
              Checklist
            </p>
            <h2 className="font-display text-5xl leading-[0.95] text-nose">Antes de producción.</h2>
          </div>
          <div>
            {[
              "El producto tiene función clara.",
              "Se sostiene sin volcar.",
              "No tiene aristas peligrosas.",
              "El acabado resiste uso cotidiano.",
              "Es fácil de limpiar.",
              "El material justifica el precio.",
              "El gesto del podenco se reconoce sin caricatura.",
              "Tiene packaging seguro."
            ].map((item) => (
              <div key={item} className="technical-row">
                <span>Requisito</span>
                <span className="text-nose">{item}</span>
              </div>
            ))}
            <div className="mt-10">
              <ButtonLink href="/preventa">Unirse a la preventa</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

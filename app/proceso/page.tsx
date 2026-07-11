import { ImageFrame } from "@/components/ImageFrame";
import { SectionIntro } from "@/components/SectionIntro";
import { processSteps } from "@/lib/data";
import { sectionAssets } from "@/lib/section-assets";

export const metadata = {
  title: "Proceso"
};

export default function ProcessPage() {
  return (
    <>
      <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:py-20">
        <SectionIntro
          eyebrow="Proceso"
          title="De una pose a una pieza útil."
          text="LOMA no empieza dibujando una mascota. Empieza preguntando qué puede hacer una curva, un plano, un peso o una base en la vida diaria."
        />
        <ImageFrame
          src={sectionAssets.poseSystem}
          alt="Sistema pose to product de LOMA"
          ratio="aspect-[16/10]"
          className="bg-bone"
          fit="contain"
        />
      </section>
      <section className="page-shell pb-16">
        <ImageFrame
          src={sectionAssets.processCraft}
          alt="Proceso artesanal LOMA con dar forma, revisar, comprobar, proteger y ultimos detalles"
          ratio="aspect-[16/9]"
          className="bg-bone shadow-mineral"
          fit="contain"
        />
      </section>
      <section className="border-y border-nose/10 bg-bone/62">
        <div className="page-shell py-16 lg:py-24">
          <div className="grid gap-5 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <article key={step.title} className="border-t border-nose/15 pt-5">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-walnut/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-5 font-display text-4xl leading-none text-nose">{step.title}</h2>
                <p className="mt-4 text-sm leading-7 text-walnut/72">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="page-shell section-pad">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
            Validación
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Prototipo de forma",
              "Prueba de función",
              "Prueba de estabilidad",
              "Prueba de tacto y limpieza",
              "Prueba de packaging",
              "Test de precio percibido"
            ].map((item) => (
              <div key={item} className="border-t border-nose/15 py-5 font-display text-3xl leading-none text-nose">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

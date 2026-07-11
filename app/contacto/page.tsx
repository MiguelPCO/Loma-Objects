import { SectionIntro } from "@/components/SectionIntro";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata = {
  title: "Contacto"
};

export default function ContactPage() {
  return (
    <section className="page-shell grid gap-10 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
      <div>
        <SectionIntro
          eyebrow="Contacto"
          title="Hablemos de piezas, materiales y primera edición."
          text="Este formulario funciona como demo local en v1. La integración con email o CRM queda preparada para la siguiente fase."
        />
        <div className="mt-10 grid gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-walnut/62">
          <span>info@lomaobjects.test</span>
          <span>España / Mediterráneo</span>
          <span>Preventa conceptual</span>
        </div>
      </div>
      <WaitlistForm />
    </section>
  );
}

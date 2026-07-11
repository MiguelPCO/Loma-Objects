import { ProductExplorer } from "@/components/ProductExplorer";
import { SectionIntro } from "@/components/SectionIntro";

export const metadata = {
  title: "Objetos"
};

export default function ObjectsPage() {
  return (
    <section className="page-shell section-pad">
      <SectionIntro
        eyebrow="Objetos"
        title="Drop 01 — Formas que acompañan."
        text="Diez piezas para entrada, mesa, pared y ritual doméstico. Filtra por uso, material o gesto; cada objeto nace de una función antes que de una silueta."
        align="split"
      />
      <div className="mt-14">
        <ProductExplorer />
      </div>
    </section>
  );
}

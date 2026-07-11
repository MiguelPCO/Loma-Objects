import { SectionIntro } from "@/components/SectionIntro";
import { journalPosts } from "@/lib/data";

export const metadata = {
  title: "Diario"
};

export default function JournalPage() {
  return (
    <section className="page-shell section-pad">
      <SectionIntro
        eyebrow="Diario"
        title="Notas de proceso, materia y uso real."
        text="Un diario editorial para contar cómo se construye una marca de objetos funcionales antes de abrir una tienda completa."
        align="split"
      />
      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {journalPosts.map((post) => (
          <article key={post.slug} className="border-t border-nose/15 pt-5">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-walnut/55">{post.category}</p>
            <h2 className="mt-4 font-display text-4xl leading-none text-nose">{post.title}</h2>
            <p className="mt-5 text-sm leading-7 text-walnut/72">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

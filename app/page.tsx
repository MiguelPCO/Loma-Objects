import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { CollectionAccordion } from "@/components/CollectionAccordion";
import { CollectionIndex } from "@/components/CollectionIndex";
import { ImageFrame } from "@/components/ImageFrame";
import { KineticMarquee } from "@/components/KineticMarquee";
import { MaterialPanel } from "@/components/MaterialPanel";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionIntro } from "@/components/SectionIntro";
import { TechnicalFeature } from "@/components/TechnicalFeature";
import { WaitlistForm } from "@/components/WaitlistForm";
import { dropName, journalPosts, materials, processSteps, products } from "@/lib/data";
import { sectionAssets } from "@/lib/section-assets";

export default function HomePage() {
  return (
    <>
      <section className="page-shell grid min-h-[100dvh] gap-10 py-8 md:py-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
        <div className="flex flex-col justify-between gap-10 py-8 lg:py-16">
          <div>
            <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/62">
              LOMA Objects / {dropName}
            </p>
            <h1 className="max-w-6xl font-display text-[clamp(4rem,7vw,8rem)] leading-[0.88] text-nose">
              Objetos con instinto doméstico.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-walnut/75">
              La silueta noble del podenco, convertida en piezas útiles para casa:
              materia, función y presencia tranquila.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/preventa">Unirse a la preventa</ButtonLink>
              <ButtonLink href="/objetos" variant="secondary">
                Explorar objetos
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-4 border-t border-nose/12 pt-5 sm:grid-cols-3">
            {["Función cotidiana", "Materialidad noble", "Diseño fabricable"].map((item) => (
              <p key={item} className="font-mono text-[0.68rem] uppercase leading-5 tracking-[0.18em] text-walnut/62">
                {item}
              </p>
            ))}
          </div>
        </div>
        <div className="relative min-h-[520px] overflow-hidden bg-travertine/30 shadow-mineral">
          <Image
            src={sectionAssets.collectionComplete}
            alt="Coleccion completa de objetos LOMA en un entorno domestico mediterraneo"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 grid gap-2 bg-bone/86 p-5 backdrop-blur md:grid-cols-3">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-nose">Made to stay</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-nose">Pose to product</span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-nose">Domestic objects</span>
          </div>
        </div>
      </section>

      <KineticMarquee />

      <section className="border-y border-nose/10 bg-nose text-bone">
        <div className="page-shell grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:py-24">
          <h2 className="font-display text-5xl leading-[0.95] md:text-7xl">
            Diseñado para usarse. Pensado para quedarse.
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Estabilidad", "Bases, pesos y apoyos probados en superficies reales."],
              ["Tacto", "Radios suaves, acabados mate y materiales que justifican precio."],
              ["Limpieza", "Cuidados sencillos para objetos que entran en el uso diario."]
            ].map(([title, text]) => (
              <div key={title} className="border-t border-bone/20 pt-4">
                <h3 className="font-display text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-bone/68">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section-pad">
        <ScrollReveal>
          <SectionIntro
            eyebrow="Colecciones por gesto"
            title="Un sistema de objetos, no una lista de recuerdos."
            text="LOMA ordena su mundo por poses convertidas en función: descanso, alerta, mirada, lomo, perfil y juego."
            align="split"
          />
        </ScrollReveal>
        <div className="mt-14">
          <CollectionIndex />
        </div>
        <div className="mt-16">
          <CollectionAccordion />
        </div>
        <div className="mt-12">
          <ButtonLink href="/colecciones" variant="secondary">
            Ver todas las colecciones
          </ButtonLink>
        </div>
      </section>

      <section className="bg-bone/54">
        <div className="page-shell section-pad">
          <SectionIntro
            eyebrow="Drop 01"
            title="Diez objetos para una casa con memoria material."
            text="Cada pieza se presenta con precio, función y material. No buscamos volumen rápido: buscamos objetos que puedan quedarse."
            align="split"
          />
          <div className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard key={product.slug} product={product} large={index === 0} />
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/objetos">Explorar objetos</ButtonLink>
          </div>
        </div>
      </section>

      <TechnicalFeature />

      <section className="page-shell section-pad">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionIntro
              eyebrow="Materia"
              title="El material no acompaña al relato. Lo sostiene."
              text="Roble, travertino, acero, latón, cerámica y resina mineral se asignan por función, peso, tacto y mantenimiento."
            />
            <ImageFrame
              src={sectionAssets.materials}
              alt="Material board LOMA con maderas, ceramica, piedra, laton, lino y carton kraft"
              className="mt-10 bg-bone"
              ratio="aspect-[16/11]"
              fit="contain"
            />
          </div>
          <div>
            {materials.map((material, index) => (
              <MaterialPanel key={material.slug} material={material} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-travertine/32">
        <div className="page-shell section-pad">
          <SectionIntro
            eyebrow="Proceso"
            title="Observamos, diseñamos, prototipamos, fabricamos y cuidamos."
            text="LOMA adapta el tono de diseño aplicado de Floema a una escala doméstica: cada objeto debe poder explicarse por función antes que por decoración."
            align="split"
          />
          <div className="mt-14">
            <ImageFrame
              src={sectionAssets.processCraft}
              alt="Proceso artesanal LOMA con lijado, revision, proteccion, packaging y ultimos detalles"
              ratio="aspect-[16/9]"
              className="bg-bone shadow-mineral"
              fit="contain"
            />
          </div>
          <div className="mt-16 grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <article key={step.title} className="border-t border-nose/15 pt-5">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-walnut/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-4xl leading-none text-nose">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-walnut/72">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section-pad">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <ImageFrame
            src={sectionAssets.homeBeforeShowcase}
            alt="Objetos LOMA conviviendo en una casa mediterranea antes que en un escaparate"
            ratio="aspect-[16/11]"
          />
          <div className="flex flex-col justify-between gap-8">
            <SectionIntro
              eyebrow="Entorno"
              title="Casa antes que escaparate."
              text="Entrada, mesilla, estantería, escritorio y mesa. Las piezas se fotografían donde realmente deben funcionar."
            />
            <div className="grid gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-walnut/64">
              <span>Entrada / llaves y lino</span>
              <span>Mesilla / joyas y pequeños objetos</span>
              <span>Estantería / libros y peso</span>
              <span>Mesa / luz baja y materia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.76fr_1.24fr] lg:items-end">
          <div className="border-t border-nose/15 pt-5">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
              Instinto real
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[0.96] text-nose md:text-6xl">
              El origen no se disfraza. Se traduce.
            </h2>
            <p className="mt-7 text-base leading-8 text-walnut/74">
              La referencia convive con el objeto para recordar el punto de partida:
              calma, alerta, sombra, descanso y una casa que no necesita explicar demasiado.
            </p>
          </div>
          <ImageFrame
            src={sectionAssets.realPodencoObject}
            alt="Podenco real junto a un objeto LOMA en una escena domestica mediterranea"
            ratio="aspect-[16/10]"
            className="shadow-mineral"
          />
        </div>
      </section>

      <section className="border-y border-nose/10 bg-bone/70">
        <div className="page-shell grid gap-10 py-20 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:py-28">
          <ImageFrame
            src={sectionAssets.poseSystem}
            alt="Sistema pose to product de LOMA con gestos del podenco convertidos en objetos"
            ratio="aspect-[16/11]"
            className="bg-bone"
            fit="contain"
          />
          <div>
            <p className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-walnut/58">
              Historia formal
            </p>
            <h2 className="font-display text-5xl leading-[0.96] text-nose md:text-7xl">
              El podenco aparece por proporción, gesto y silueta. Nunca por caricatura.
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-walnut/75">
              Orejas, lomo, patas, descanso y alerta se convierten en planos, curvas,
              bases y apoyos. Si el objeto no funciona sin conocer la referencia animal,
              no pertenece a LOMA.
            </p>
          </div>
        </div>
      </section>

      <section className="page-shell section-pad">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionIntro
              eyebrow="Preventa"
              title="Recibe la primera edición antes del lanzamiento."
              text="La lista de interés ayuda a validar materiales, precios y prioridades de producción sin forzar una tienda completa antes de tiempo."
            />
            <div className="mt-10 grid gap-4 border-t border-nose/12 pt-5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-walnut/62 sm:grid-cols-3">
              <span>Sin checkout real</span>
              <span>Rangos visibles</span>
              <span>Producción piloto</span>
            </div>
          </div>
          <div className="grid gap-6">
            <ImageFrame
              src={sectionAssets.packagingComplete}
              alt="Packaging completo LOMA con caja, bolsa, tarjetas, certificado y cinta"
              ratio="aspect-[16/9]"
              className="bg-bone"
              fit="contain"
            />
            <WaitlistForm />
          </div>
        </div>
      </section>

      <section className="page-shell pb-24">
        <SectionIntro eyebrow="Diario" title="Proceso, materiales y pruebas." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {journalPosts.map((post) => (
            <Link key={post.slug} href="/diario" className="border-t border-nose/15 pt-5 transition hover:-translate-y-1">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-walnut/55">{post.category}</p>
              <h3 className="mt-4 font-display text-3xl leading-none text-nose">{post.title}</h3>
              <p className="mt-4 text-sm leading-6 text-walnut/70">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

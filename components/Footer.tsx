import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { collections, navItems } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-bone/12 bg-nose text-bone">
      <div className="mx-auto grid max-w-[1480px] gap-12 px-4 py-16 md:px-8 lg:grid-cols-[1.2fr_2fr] lg:py-24">
        <div>
          <div className="mb-7 [&_span]:border-bone/20 [&_span]:text-bone [&_svg]:text-bone">
            <BrandMark />
          </div>
          <p className="max-w-sm font-display text-4xl leading-[0.96] text-bone">
            Objetos con instinto doméstico.
          </p>
          <p className="mt-6 max-w-md text-sm leading-7 text-bone/66">
            LOMA Objects convierte la forma noble del podenco en piezas útiles para casa:
            materia, función, durabilidad y presencia tranquila.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title="Navegación">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </FooterColumn>
          <FooterColumn title="Colecciones">
            {collections.slice(0, 5).map((collection) => (
              <Link key={collection.slug} href={`/colecciones/${collection.slug}`}>
                {collection.name}
              </Link>
            ))}
          </FooterColumn>
          <FooterColumn title="Marca">
            <Link href="/proceso">Proceso</Link>
            <Link href="/durabilidad">Durabilidad</Link>
            <Link href="/regalos">Regalos</Link>
            <Link href="/diario">Diario</Link>
          </FooterColumn>
          <FooterColumn title="Contacto">
            <Link href="/contacto">Contacto</Link>
            <Link href="/preventa">Preventa</Link>
            <span>info@lomaobjects.test</span>
            <span>España / Mediterráneo</span>
          </FooterColumn>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1480px] flex-col gap-3 border-t border-bone/12 px-4 py-6 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-bone/48 md:flex-row md:items-center md:justify-between md:px-8">
        <span>LOMA Objects / Preventa conceptual</span>
        <span>Sin checkout real en esta versión</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-bone/46">
        {title}
      </h2>
      <div className="grid gap-3 text-sm text-bone/72 [&_a]:transition [&_a:hover]:text-bone">
        {children}
      </div>
    </div>
  );
}

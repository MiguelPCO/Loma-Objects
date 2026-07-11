"use client";

import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { navItems } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-nose/10 bg-bone/86 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between px-4 py-3 md:px-8">
        <BrandMark />
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-nose/72 transition hover:text-nose"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/preventa"
            className="rounded-full border border-nose bg-nose px-5 py-3 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-bone transition hover:bg-walnut active:translate-y-px"
          >
            Unirse a la preventa
          </Link>
        </div>
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full border border-nose/20 text-nose lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Cerrar navegación" : "Abrir navegación"}
          aria-expanded={open}
        >
          {open ? <X size={20} weight="regular" /> : <List size={20} weight="regular" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-nose/10 bg-bone px-4 py-5 lg:hidden">
          <nav className="grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-full border border-nose/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-nose"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/preventa"
              onClick={() => setOpen(false)}
              className="rounded-full bg-nose px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.18em] text-bone"
            >
              Unirse a la preventa
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

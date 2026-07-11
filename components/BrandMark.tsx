import Link from "next/link";

export function BrandSymbol({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.2 26.8C14.2 19.8 16.3 12.7 20.7 5.4C25.4 12.7 27.8 19.8 27.8 26.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10.5 27.2C15.3 31.7 26.9 32.3 32 27.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M17.8 24.5C18.6 20.5 19.7 16.7 21 13.2C22.6 16.8 23.7 20.6 24.2 24.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="LOMA Objects home">
      <span className="flex size-11 items-center justify-center rounded-full border border-nose/15 text-nose transition-colors duration-300 group-hover:border-nose/40">
        <BrandSymbol className="size-8" />
      </span>
      {!compact ? (
        <span className="leading-none">
          <span className="block font-display text-2xl text-nose">LOMA</span>
          <span className="block font-mono text-[0.62rem] uppercase tracking-[0.26em] text-walnut/70">
            Objects
          </span>
        </span>
      ) : null}
    </Link>
  );
}

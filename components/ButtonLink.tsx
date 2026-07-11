import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  const variants = {
    primary:
      "border-nose bg-nose text-bone hover:bg-walnut hover:border-walnut active:translate-y-px",
    secondary:
      "border-nose/25 bg-transparent text-nose hover:border-nose hover:bg-bone/70 active:translate-y-px",
    quiet:
      "border-transparent bg-transparent text-nose hover:border-nose/20 hover:bg-bone/60 active:translate-y-px"
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] transition duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

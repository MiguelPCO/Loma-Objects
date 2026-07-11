"use client";

import { Check, WarningCircle } from "@phosphor-icons/react";
import { FormEvent, useMemo, useState } from "react";
import { materials, products } from "@/lib/data";

type FormState = "idle" | "loading" | "success" | "error";

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(products[0]?.slug ?? "");
  const [material, setMaterial] = useState(materials[0]?.slug ?? "");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");

  const validEmail = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validEmail || !country.trim()) {
      setState("error");
      return;
    }

    setState("loading");
    window.setTimeout(() => {
      setState("success");
      setMessage("");
    }, 650);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`border border-nose/12 bg-bone/70 p-5 shadow-line md:p-7 ${compact ? "" : "lg:p-9"}`}
      noValidate
    >
      <div className="grid gap-5">
        <Field label="Email" error={state === "error" && !validEmail ? "Introduce un email válido." : ""}>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="tu@email.com"
            className="input-field"
          />
        </Field>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Producto de interés">
            <select value={product} onChange={(event) => setProduct(event.target.value)} className="input-field">
              {products.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Material preferido">
            <select value={material} onChange={(event) => setMaterial(event.target.value)} className="input-field">
              {materials.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="País" error={state === "error" && !country.trim() ? "Indica tu país." : ""}>
          <input
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            type="text"
            placeholder="España"
            className="input-field"
          />
        </Field>
        {!compact ? (
          <Field label="Mensaje opcional">
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Cuéntanos qué pieza te gustaría ver primero."
              className="input-field min-h-28 resize-y"
            />
          </Field>
        ) : null}
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-nose bg-nose px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-bone transition hover:bg-walnut disabled:cursor-wait disabled:opacity-70 active:translate-y-px"
        >
          {state === "loading" ? "Enviando interés" : "Unirse a la preventa"}
        </button>
        {state === "success" ? (
          <p className="inline-flex items-start gap-2 text-sm leading-6 text-olive">
            <Check className="mt-0.5 shrink-0" size={18} weight="regular" />
            Hemos registrado tu interés en esta demo local. La integración de email se conectará en una fase posterior.
          </p>
        ) : null}
        {state === "error" ? (
          <p className="inline-flex items-start gap-2 text-sm leading-6 text-clay">
            <WarningCircle className="mt-0.5 shrink-0" size={18} weight="regular" />
            Revisa los campos marcados antes de enviar.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-walnut/62">{label}</span>
      {children}
      {error ? <span className="text-xs leading-5 text-clay">{error}</span> : null}
    </label>
  );
}

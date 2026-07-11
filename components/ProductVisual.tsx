import type { Product } from "@/lib/data";

type ProductVisualProps = {
  product: Product;
  ratio?: string;
  className?: string;
  showMeta?: boolean;
};

const paletteByMaterial: Record<string, { base: string; dark: string; light: string; accent: string }> = {
  Cerámica: { base: "#d9c6a8", dark: "#7f6650", light: "#efe3d1", accent: "#b08a4a" },
  Madera: { base: "#9a6f4c", dark: "#4a2d21", light: "#d0ab84", accent: "#7e8467" },
  Metal: { base: "#b08a4a", dark: "#423a31", light: "#e3c77c", accent: "#1c1815" },
  Piedra: { base: "#b9b0a0", dark: "#5a554e", light: "#e1d6c5", accent: "#7e8467" }
};

export function ProductVisual({
  product,
  ratio = "aspect-[4/3]",
  className = "",
  showMeta = true
}: ProductVisualProps) {
  const material = product.materialFilters[0] ?? "Cerámica";
  const palette = paletteByMaterial[material] ?? paletteByMaterial.Cerámica;
  const gradientId = `product-gradient-${product.slug}`;

  return (
    <div
      className={`group/visual relative isolate overflow-hidden bg-travertine/35 shadow-line ${ratio} ${className}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(242,235,221,0.88),rgba(216,197,166,0.18)_48%,rgba(28,24,21,0.08))]" />
      <div className="absolute inset-x-6 top-6 flex items-start justify-between gap-6 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-walnut/54">
        <span>{product.sku}</span>
        <span className="text-right">{product.priority}</span>
      </div>
      <svg
        viewBox="0 0 800 560"
        role="img"
        aria-labelledby={`${product.slug}-visual-title`}
        className="absolute inset-0 h-full w-full transition duration-700 group-hover/visual:scale-[1.018]"
      >
        <title id={`${product.slug}-visual-title`}>{product.name}</title>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="18%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="52%" stopColor={palette.base} />
            <stop offset="100%" stopColor={palette.dark} />
          </linearGradient>
          <filter id={`${product.slug}-grain`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0.12" />
            </feComponentTransfer>
          </filter>
        </defs>
        <g opacity="0.18" stroke="#4a2d21" strokeWidth="1">
          <path d="M72 126H728" />
          <path d="M72 280H728" />
          <path d="M72 434H728" />
          <path d="M176 78V486" />
          <path d="M400 78V486" />
          <path d="M624 78V486" />
        </g>
        <g opacity="0.52" stroke="#1c1815" strokeDasharray="7 11" strokeWidth="1.4">
          <path d="M118 466H682" />
          <path d="M116 466l22-22" />
          <path d="M682 466l-22-22" />
        </g>
        <ProductShape product={product} gradientId={gradientId} palette={palette} />
        <rect x="0" y="0" width="800" height="560" filter={`url(#${product.slug}-grain)`} opacity="0.18" />
      </svg>
      {showMeta ? (
        <div className="absolute inset-x-5 bottom-5 grid gap-2 border-t border-nose/12 pt-3 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-nose/58 sm:grid-cols-3">
          <span>{product.size}</span>
          <span>{material}</span>
          <span className="sm:text-right">{product.price}</span>
        </div>
      ) : null}
    </div>
  );
}

function ProductShape({
  product,
  gradientId,
  palette
}: {
  product: Product;
  gradientId: string;
  palette: { base: string; dark: string; light: string; accent: string };
}) {
  const fill = `url(#${gradientId})`;
  const common = {
    fill,
    stroke: "#1c1815",
    strokeWidth: 4,
    strokeLinejoin: "round" as const
  };

  if (product.slug === "gancho-oreja") {
    return (
      <g>
        <path {...common} d="M280 370V176c0-42 54-62 82-30l38 44 38-44c28-32 82-12 82 30v194h-74V230l-46 57-46-57v140z" />
        <circle cx="400" cy="386" r="38" fill={palette.dark} opacity="0.18" />
        <path d="M334 372c16 42 116 42 132 0" fill="none" stroke={palette.accent} strokeWidth="9" strokeLinecap="round" />
      </g>
    );
  }

  if (product.slug === "porta-anillos-mirada") {
    return (
      <g>
        <path {...common} d="M318 392c-18-84 6-150 82-192 76 42 100 108 82 192z" />
        <path {...common} d="M334 216l-42-116 96 86z" />
        <path {...common} d="M466 216l42-116-96 86z" />
        <ellipse cx="400" cy="408" rx="128" ry="32" fill={palette.dark} opacity="0.2" />
      </g>
    );
  }

  if (product.slug === "soporte-movil-juego") {
    return (
      <g>
        <path {...common} d="M236 390l90-184c12-24 48-22 58 4l74 180z" />
        <path d="M346 222h156c32 0 56 26 52 58l-12 110H420z" fill={palette.light} stroke="#1c1815" strokeWidth="4" />
        <path d="M350 292h158" stroke={palette.accent} strokeWidth="10" strokeLinecap="round" />
        <path d="M268 392h296" stroke="#1c1815" strokeWidth="8" strokeLinecap="round" />
      </g>
    );
  }

  if (product.slug === "portallaves-perfil") {
    return (
      <g>
        <path {...common} d="M160 296c74-78 162-106 266-82 52 12 86 44 128 78l74 60H210z" />
        <path d="M236 352v58m118-58v58m118-58v58m118-58v58" stroke={palette.accent} strokeWidth="12" strokeLinecap="round" />
        <circle cx="612" cy="266" r="22" fill={palette.dark} />
      </g>
    );
  }

  if (product.slug === "sujetalibros-alerta") {
    return (
      <g>
        <path {...common} d="M248 392V208l72-98 72 98v184z" />
        <path {...common} d="M452 392V208l72-98 72 98v184z" />
        <path d="M216 394h424" stroke="#1c1815" strokeWidth="10" strokeLinecap="round" />
        <path d="M320 184v190M524 184v190" stroke={palette.accent} strokeWidth="8" strokeLinecap="round" opacity="0.65" />
      </g>
    );
  }

  if (product.slug === "bandeja-estirada" || product.slug === "portaincienso-estirado") {
    return (
      <g>
        <path {...common} d="M160 340c78-82 392-96 480-8 18 18 10 52-16 62-126 46-344 44-466-4-22-9-16-34 2-50z" />
        <path d="M246 334c92 28 228 30 328 0" fill="none" stroke={palette.accent} strokeWidth="12" strokeLinecap="round" />
        {product.slug === "portaincienso-estirado" ? (
          <path d="M500 308l92-80" stroke="#1c1815" strokeWidth="5" strokeLinecap="round" />
        ) : null}
      </g>
    );
  }

  if (product.slug === "candelabro-lomo") {
    return (
      <g>
        <path {...common} d="M258 382c52-124 232-124 284 0z" />
        <circle cx="400" cy="288" r="48" fill={palette.light} stroke="#1c1815" strokeWidth="4" />
        <path d="M400 238v-56" stroke={palette.accent} strokeWidth="12" strokeLinecap="round" />
        <path d="M326 382h148" stroke="#1c1815" strokeWidth="10" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g>
      <path {...common} d="M172 344c58-98 162-146 288-126 82 14 142 58 178 118 16 26 3 60-28 70-126 40-302 42-420 2-34-12-36-38-18-64z" />
      <path d="M258 342c76 30 230 34 314 0" fill="none" stroke={palette.accent} strokeWidth="12" strokeLinecap="round" />
      <path d="M252 272c54-52 142-74 238-44" fill="none" stroke={palette.light} strokeWidth="18" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

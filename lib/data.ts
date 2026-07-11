export type ProductPriority = "Prototipo" | "Web hero";

export type ProductContent = {
  ritual: string;
  useCases: string[];
  materialStory: string;
  designNotes: string;
  productionNotes: string;
  careDetails: string[];
  packagingDetails: string[];
  scaleContext: string;
  preorderReason: string;
};

export type ProductBase = {
  sku: string;
  slug: string;
  name: string;
  pose: string;
  collectionSlug: string;
  function: string;
  materials: string;
  materialFilters: string[];
  categories: string[];
  size: string;
  weight?: string;
  price: string;
  priority: ProductPriority;
  commercialRank: number;
  status: string;
  summary: string;
  description: string;
  formalTranslation: string[];
  care: string;
  packaging: string;
  image: string;
  gallery: string[];
};

export type Product = ProductBase & ProductContent;

export type Collection = {
  slug: string;
  number: string;
  name: string;
  gesture: string;
  summary: string;
  description: string;
  image: string;
};

export type Material = {
  slug: string;
  name: string;
  tone: string;
  use: string;
  care: string;
  risk: string;
  image: string;
};

export const dropName = "Drop 01 — Formas que acompañan";

export const navItems = [
  { label: "Objetos", href: "/objetos" },
  { label: "Colecciones", href: "/colecciones" },
  { label: "Materiales", href: "/materiales" },
  { label: "Proceso", href: "/proceso" },
  { label: "Durabilidad", href: "/durabilidad" },
  { label: "Regalos", href: "/regalos" }
];

export const collections: Collection[] = [
  {
    slug: "descanso",
    number: "01",
    name: "Descanso",
    gesture: "cuerpo curvado, hueco central, volumen bajo",
    summary: "Piezas para contener, apoyar y sostener con calma doméstica.",
    description:
      "La postura tranquila del podenco se convierte en bandejas bajas, piezas de peso y objetos de entrada que sugieren curva, descanso y presencia sin volverse figurativos.",
    image: "/productos/Vaciabolsillos/ChatGPT Image 8 jul 2026, 12_25_20 (1).png"
  },
  {
    slug: "alerta",
    number: "02",
    name: "Alerta",
    gesture: "verticalidad, orejas altas, presencia de guarda",
    summary: "Objetos de apoyo y presencia visual para libros, pared y estantería.",
    description:
      "Alerta trabaja la silueta vertical del podenco para piezas que sostienen, señalan y hacen que la colección se perciba más premium.",
    image: "/productos/Sujetalibros/ChatGPT Image 8 jul 2026, 12_27_22 (1).png"
  },
  {
    slug: "mirada-orejas",
    number: "03",
    name: "Mirada / Orejas",
    gesture: "dos planos altos, cuello fino, signo mínimo",
    summary: "Ganchos y piezas de joyería nacidas de las orejas.",
    description:
      "La oreja no se ilustra: se traduce a plano, soporte, remate y marca. Es el territorio más icónico y vendible de LOMA.",
    image: "/productos/Gancho/ChatGPT Image 8 jul 2026, 12_26_10 (1).png"
  },
  {
    slug: "estirado-lomo",
    number: "04",
    name: "Estirado / Lomo",
    gesture: "línea larga, cuerpo horizontal, curva suave",
    summary: "Bandejas, portaincienso y candelabros de gesto largo y ritual.",
    description:
      "Estirado / Lomo toma el cuerpo largo del podenco y lo convierte en canal, bandeja, arco, apoyo y línea útil para mesa.",
    image: "/productos/Portaincienso/ChatGPT Image 8 jul 2026, 12_29_08 (1).png"
  },
  {
    slug: "perfil",
    number: "05",
    name: "Perfil",
    gesture: "silueta lateral, cola gráfica, pieza mural",
    summary: "Soluciones de pared para entrada y objetos de paso.",
    description:
      "Perfil convierte la silueta lateral en una pieza casi arquitectónica: útil para llaves, correas, gafas y gestos cotidianos de salida y llegada.",
    image: "/productos/Portallaves/ChatGPT Image 8 jul 2026, 12_27_02 (1).png"
  },
  {
    slug: "juego",
    number: "06",
    name: "Juego",
    gesture: "patas delanteras, inclinación, energía contenida",
    summary: "Soportes dinámicos para móvil y pequeños objetos técnicos.",
    description:
      "Juego recoge la postura viva del podenco, pero la disciplina en piezas pequeñas, estables y precisas para escritorio y cocina.",
    image: "/productos/Soporte Móvil/ChatGPT Image 8 jul 2026, 12_26_21 (1).png"
  }
];

const numberedProductImages = (folder: string, prefix: string, numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) =>
  numbers.map((number) => `/productos/${folder}/${prefix} (${number}).png`);

const productGalleries = {
  "vaciabolsillos-descanso": numberedProductImages("Vaciabolsillos", "ChatGPT Image 8 jul 2026, 12_25_20"),
  "gancho-oreja": numberedProductImages("Gancho", "ChatGPT Image 8 jul 2026, 12_26_10"),
  "soporte-movil-juego": numberedProductImages("Soporte Móvil", "ChatGPT Image 8 jul 2026, 12_26_21"),
  "porta-anillos-mirada": [
    ...numberedProductImages("Porta Anillos", "ChatGPT Image 8 jul 2026, 12_26_44", [1, 2, 3, 4, 5, 6]),
    ...numberedProductImages("Porta Anillos", "ChatGPT Image 8 jul 2026, 12_26_45", [7, 8, 9, 10])
  ],
  "portaincienso-estirado": numberedProductImages("Portaincienso", "ChatGPT Image 8 jul 2026, 12_29_08"),
  "portallaves-perfil": numberedProductImages("Portallaves", "ChatGPT Image 8 jul 2026, 12_27_02"),
  "sujetalibros-alerta": numberedProductImages("Sujetalibros", "ChatGPT Image 8 jul 2026, 12_27_22"),
  "bandeja-estirada": numberedProductImages("Bandeja", "ChatGPT Image 8 jul 2026, 12_28_27"),
  "candelabro-lomo": [
    ...numberedProductImages("Candelabro", "ChatGPT Image 8 jul 2026, 12_28_44", [1, 2]),
    ...numberedProductImages("Candelabro", "ChatGPT Image 8 jul 2026, 12_28_46", [3, 4, 5, 6, 7, 8, 9, 10])
  ],
  "sujetapuertas-dormido": numberedProductImages("Sujetapuertas", "ChatGPT Image 8 jul 2026, 12_29_32")
} satisfies Record<string, string[]>;

const baseProducts: ProductBase[] = [
  {
    sku: "PD-DE-01",
    slug: "vaciabolsillos-descanso",
    name: "Vaciabolsillos Descanso",
    pose: "Podenco acurrucado",
    collectionSlug: "descanso",
    function: "dejar llaves, joyas, monedas, auriculares, gafas y pequeños objetos diarios",
    materials: "cerámica mate arena / roble",
    materialFilters: ["Cerámica", "Madera"],
    categories: ["Entrada", "Mesa", "Regalo"],
    size: "22 x 16 x 3 cm",
    price: "75-140 €",
    priority: "Prototipo",
    commercialRank: 1,
    status: "Muy alta / prototipo primero",
    summary: "Una bandeja baja inspirada en la calma de un podenco acurrucado.",
    description:
      "Diseñada para guardar los pequeños objetos que acompañan tus rituales diarios. Fácil de entender, útil, emocional y muy vendible como regalo.",
    formalTranslation: [
      "cuerpo curvado → borde exterior",
      "hueco de descanso → cavidad útil",
      "lomo suave → borde elevado",
      "calma del perro dormido → forma contenida"
    ],
    care: "Limpiar con paño seco o ligeramente húmedo. Evitar humedad prolongada.",
    packaging: "Caja rígida con protección interior, story card y care card.",
    image: productGalleries["vaciabolsillos-descanso"][0],
    gallery: productGalleries["vaciabolsillos-descanso"]
  },
  {
    sku: "PD-MI-01",
    slug: "gancho-oreja",
    name: "Gancho Oreja",
    pose: "Orejas altas",
    collectionSlug: "mirada-orejas",
    function: "colgar llaves, bolso pequeño, pañuelo, correa, chaqueta ligera y accesorios",
    materials: "latón cepillado / acero lacado arena",
    materialFilters: ["Metal"],
    categories: ["Entrada", "Pared", "Regalo"],
    size: "12 x 5 x 4 cm",
    price: "35-65 € unidad / 90-150 € pack de 3",
    priority: "Prototipo",
    commercialRank: 2,
    status: "Muy alta / prototipo primero",
    summary: "Una pequeña pieza mural inspirada en la oreja alerta del podenco.",
    description:
      "Funcional, escultórica y pensada para la entrada de casa. Pequeña, icónica, producible y perfecta para vender individual o en set.",
    formalTranslation: [
      "oreja triangular → superficie del gancho",
      "verticalidad alerta → presencia en pared",
      "línea fina del podenco → pieza limpia y elegante"
    ],
    care: "Limpiar con paño suave. En latón, aceptar la pátina o pulir con producto específico.",
    packaging: "Caja compacta, tornillería separada y guía de montaje.",
    image: productGalleries["gancho-oreja"][0],
    gallery: productGalleries["gancho-oreja"]
  },
  {
    sku: "PD-JU-01",
    slug: "soporte-movil-juego",
    name: "Soporte Móvil Juego",
    pose: "Postura de juego",
    collectionSlug: "juego",
    function: "apoyar el móvil en escritorio, cocina, mesilla, entrada o zona de trabajo",
    materials: "cerámica mate / roble",
    materialFilters: ["Cerámica", "Madera"],
    categories: ["Escritorio", "Regalo"],
    size: "14 x 8 x 6 cm",
    price: "39-75 €",
    priority: "Prototipo",
    commercialRank: 5,
    status: "Muy alta / prototipo primero",
    summary: "Un soporte de escritorio inspirado en la energía contenida del podenco cuando juega.",
    description:
      "Bajo, estable y siempre atento. Funcional, moderno, relativamente fácil de producir y compatible con ecommerce.",
    formalTranslation: [
      "patas delanteras → base de apoyo",
      "inclinación del cuerpo → ángulo del móvil",
      "gesto de juego → objeto dinámico",
      "hocico bajo → soporte frontal"
    ],
    care: "No forzar ángulos de apoyo. Limpiar con paño seco y proteger de golpes.",
    packaging: "Caja pequeña con inserto de pulpa moldeada.",
    image: productGalleries["soporte-movil-juego"][0],
    gallery: productGalleries["soporte-movil-juego"]
  },
  {
    sku: "PD-MI-02",
    slug: "porta-anillos-mirada",
    name: "Porta Anillos Mirada",
    pose: "Cabeza + orejas",
    collectionSlug: "mirada-orejas",
    function: "guardar anillos, pendientes pequeños, cadenas finas y joyas de uso diario",
    materials: "cerámica mate hueso / latón",
    materialFilters: ["Cerámica", "Metal"],
    categories: ["Dormitorio", "Mesa", "Regalo"],
    size: "8 x 7 x 10 cm",
    price: "42-90 €",
    priority: "Prototipo",
    commercialRank: 3,
    status: "Alta / prototipo primero",
    summary: "Un pequeño objeto de mesa inspirado en la mirada atenta del podenco.",
    description:
      "Las orejas se convierten en soporte para tus piezas más personales. Debe reducir la cabeza a una abstracción: sin ojos, sin nariz marcada, sin expresión cute.",
    formalTranslation: [
      "orejas → soportes verticales",
      "cabeza → base escultórica",
      "mirada frontal → gesto de presencia",
      "cuello fino → eje de soporte"
    ],
    care: "Limpiar con paño suave. Evitar perfumes directos sobre acabados metálicos.",
    packaging: "Caja regalo con bolsa de algodón opcional.",
    image: productGalleries["porta-anillos-mirada"][0],
    gallery: productGalleries["porta-anillos-mirada"]
  },
  {
    sku: "PD-ES-02",
    slug: "portaincienso-estirado",
    name: "Portaincienso Estirado",
    pose: "Cuerpo largo",
    collectionSlug: "estirado-lomo",
    function: "sostener incienso y recoger ceniza",
    materials: "cerámica mate / piedra caliza",
    materialFilters: ["Cerámica", "Piedra"],
    categories: ["Mesa", "Regalo"],
    size: "24 x 5 x 2 cm",
    price: "38-75 €",
    priority: "Prototipo",
    commercialRank: 4,
    status: "Alta / prototipo primero",
    summary: "Una pieza lineal inspirada en el cuerpo largo del podenco en reposo.",
    description:
      "Diseñada para sostener incienso y recoger la ceniza con calma. Pequeña, fácil de enviar y coherente con el mundo slow home.",
    formalTranslation: [
      "cuerpo alargado → canal para ceniza",
      "hocico bajo → punto de inserción",
      "lomo mínimo → línea elevada",
      "descanso estirado → forma horizontal"
    ],
    care: "Vaciar ceniza tras cada uso. No colocar sobre superficies sensibles al calor sin protección.",
    packaging: "Caja estrecha con protección cerámica y tarjeta de uso.",
    image: productGalleries["portaincienso-estirado"][0],
    gallery: productGalleries["portaincienso-estirado"]
  },
  {
    sku: "PD-PR-01",
    slug: "portallaves-perfil",
    name: "Portallaves Perfil",
    pose: "Perfil lateral",
    collectionSlug: "perfil",
    function: "organizar llaves, correa, gafas y accesorios pequeños de recibidor",
    materials: "acero lacado arena o negro / roble con ganchos de latón",
    materialFilters: ["Metal", "Madera"],
    categories: ["Entrada", "Pared"],
    size: "35 x 12 x 4 cm",
    price: "75-140 €",
    priority: "Web hero",
    commercialRank: 6,
    status: "Alta / mostrar como web hero",
    summary: "Un portallaves mural donde la silueta larga del podenco se vuelve línea funcional.",
    description:
      "Útil, narrativo y muy compatible con una web de decoración funcional. Da profundidad a la colección sin obligar a prototiparlo primero.",
    formalTranslation: [
      "perfil lateral → placa mural",
      "cola y orejas → remates visuales",
      "patas → puntos de gancho",
      "cuerpo largo → línea horizontal"
    ],
    care: "Montar con fijación adecuada a pared. Evitar sobrecarga puntual.",
    packaging: "Caja plana con plantilla de instalación y tornillería.",
    image: productGalleries["portallaves-perfil"][0],
    gallery: productGalleries["portallaves-perfil"]
  },
  {
    sku: "PD-AL-01",
    slug: "sujetalibros-alerta",
    name: "Sujetalibros Alerta",
    pose: "Podenco sentado alerta",
    collectionSlug: "alerta",
    function: "sujetar libros en estantería, escritorio o consola",
    materials: "piedra / acero plegado con base pesada",
    materialFilters: ["Piedra", "Metal"],
    categories: ["Escritorio", "Funcional escultórico"],
    size: "18 x 10 x 16 cm por pieza",
    weight: "mínimo 800 g por pieza",
    price: "120-260 € set",
    priority: "Web hero",
    commercialRank: 7,
    status: "Media-alta / producto premium visual",
    summary: "Dos piezas de apoyo inspiradas en la postura alerta del podenco.",
    description:
      "Presencia vertical, peso estable y una silueta pensada para acompañar tus libros. Es el producto que más eleva la percepción premium de la marca.",
    formalTranslation: [
      "orejas altas → verticalidad",
      "postura sentada → soporte",
      "cuerpo erguido → pieza lateral",
      "presencia vigilante → objeto de estantería"
    ],
    care: "Usar sobre superficie estable. Limpiar piedra sellada con paño neutro.",
    packaging: "Protección reforzada, esquinas protegidas y etiqueta de pieza pesada.",
    image: productGalleries["sujetalibros-alerta"][0],
    gallery: productGalleries["sujetalibros-alerta"]
  },
  {
    sku: "PD-ES-01",
    slug: "bandeja-estirada",
    name: "Bandeja Estirada",
    pose: "Podenco estirado",
    collectionSlug: "estirado-lomo",
    function: "servir o contener velas, llaves, fruta pequeña, joyas y objetos de mesa",
    materials: "roble CNC / cerámica mate",
    materialFilters: ["Madera", "Cerámica"],
    categories: ["Mesa"],
    size: "42 x 13 x 3 cm",
    price: "95-190 €",
    priority: "Web hero",
    commercialRank: 8,
    status: "Media / producto premium visual",
    summary: "Una bandeja alargada inspirada en la línea tranquila del podenco cuando descansa estirado.",
    description:
      "Una pieza para mesa, entrada o dormitorio. Su longitud da fuerza visual a la colección y ayuda a contar el sistema formal.",
    formalTranslation: [
      "cuerpo largo → bandeja longitudinal",
      "patas delanteras → extremos extendidos",
      "lomo suave → borde elevado",
      "cola → pequeño asa o remate"
    ],
    care: "No sumergir madera. Evitar calor directo y limpiar tras alimentos húmedos.",
    packaging: "Caja alargada con protección lateral y care card.",
    image: productGalleries["bandeja-estirada"][0],
    gallery: productGalleries["bandeja-estirada"]
  },
  {
    sku: "PD-LO-01",
    slug: "candelabro-lomo",
    name: "Candelabro Lomo",
    pose: "Curva del lomo",
    collectionSlug: "estirado-lomo",
    function: "sostener vela de comedor, vela baja, tealight o vela cilíndrica pequeña",
    materials: "cerámica mate / latón envejecido",
    materialFilters: ["Cerámica", "Metal"],
    categories: ["Mesa", "Regalo"],
    size: "18 x 8 x 7 cm",
    price: "65-150 €",
    priority: "Web hero",
    commercialRank: 9,
    status: "Media / producto ritual",
    summary: "Una pieza de luz suave inspirada en la curva del lomo del podenco.",
    description:
      "Escultura pequeña para rituales cotidianos. Debe resolver estabilidad y seguridad con una base ancha y hueco resistente al calor.",
    formalTranslation: [
      "lomo curvo → arco de soporte",
      "cuerpo bajo → base estable",
      "cola → gesto final de la pieza",
      "descanso → luz cálida"
    ],
    care: "No dejar vela sin vigilancia. Retirar cera con cuidado y evitar abrasivos.",
    packaging: "Caja rígida con separador térmico y guía de uso.",
    image: productGalleries["candelabro-lomo"][0],
    gallery: productGalleries["candelabro-lomo"]
  },
  {
    sku: "PD-DE-02",
    slug: "sujetapuertas-dormido",
    name: "Sujetapuertas Dormido",
    pose: "Podenco tumbado",
    collectionSlug: "descanso",
    function: "sujetar puertas",
    materials: "resina mineral premium con carga de piedra / piedra caliza",
    materialFilters: ["Piedra"],
    categories: ["Funcional escultórico"],
    size: "24 x 9 x 8 cm",
    weight: "1,5-2,5 kg",
    price: "85-180 €",
    priority: "Web hero",
    commercialRank: 10,
    status: "Media / tirada corta futura",
    summary: "Una pieza pesada y tranquila inspirada en el descanso del podenco.",
    description:
      "Diseñada para sostener la puerta con presencia silenciosa. Su principal riesgo es el envío por peso, así que encaja mejor como pieza premium o tirada corta.",
    formalTranslation: [
      "cuerpo dormido → volumen bajo",
      "lomo curvo → superficie superior",
      "peso del descanso → función real",
      "silueta tranquila → objeto discreto"
    ],
    care: "Usar con base protectora. Evitar impactos directos contra puertas lacadas.",
    packaging: "Inserto reforzado, protección contra humedad y etiquetado de pieza pesada.",
    image: productGalleries["sujetapuertas-dormido"][0],
    gallery: productGalleries["sujetapuertas-dormido"]
  }
];

const productStories: Record<string, ProductContent> = {
  "vaciabolsillos-descanso": {
    ritual: "Llegar, soltar lo pequeño y dejar que la entrada respire. Esta pieza convierte el gesto de vaciar bolsillos en un pequeño ritual de orden.",
    useCases: ["Llaves y mando de garaje en recibidor", "Joyas de uso diario sobre cómoda", "Auriculares, monedas y gafas en escritorio", "Regalo funcional para primera casa"],
    materialStory: "La cerámica mate arena sostiene una lectura mineral y doméstica; el borde bajo evita dramatismo y hace que el objeto parezca encontrado, no decorado.",
    designNotes: "El cuerpo curvado funciona como perímetro útil. La cabeza descansa fuera del hueco para que la referencia al podenco acompañe sin invadir la superficie.",
    productionNotes: "Conviene prototipar radio del borde, profundidad de cavidad y estabilidad de base antes de fijar molde o fresado.",
    careDetails: ["Limpiar con paño húmedo suave", "No usar abrasivos sobre el acabado mate", "Evitar golpes en orejas y borde exterior"],
    packagingDetails: ["Caja rígida baja", "Inserto perimetral para proteger orejas", "Tarjeta de uso y cuidado"],
    scaleContext: "Tiene escala de bandeja de entrada: presente sobre una consola, pero bajo para no competir con lámparas, jarrones o libros.",
    preorderReason: "Es la pieza más clara para validar lenguaje, precio y deseo: se entiende en tres segundos y puede vivir en muchas casas."
  },
  "gancho-oreja": {
    ritual: "La salida de casa queda concentrada en un gesto: colgar, recordar y volver. La oreja se convierte en señal de atención junto a la puerta.",
    useCases: ["Llaves visibles en recibidor", "Bolso pequeño o pañuelo ligero", "Correa o accesorio de paseo", "Pack de tres para pared estrecha"],
    materialStory: "Madera y latón equilibran calidez y precisión. La veta da cuerpo a la oreja; el metal marca el punto de contacto real.",
    designNotes: "La pieza evita una cabeza completa: dos planos altos y un gancho central bastan para que la silueta sea reconocible y adulta.",
    productionNotes: "Requiere validar tornillería oculta, radio del gancho y resistencia a carga ligera sin deformar el gesto frontal.",
    careDetails: ["Apretar fijación tras instalación", "Limpiar latón con paño seco", "Aceptar pátina natural o pulir puntualmente"],
    packagingDetails: ["Caja compacta", "Plantilla de montaje", "Tornillería separada en sobre de papel"],
    scaleContext: "Debe sentirse como pieza de arquitectura pequeña, no como perchero infantil; funciona sola o repetida.",
    preorderReason: "Es el objeto más icónico y escalable de LOMA: pequeño, reconocible y fácil de enviar."
  },
  "soporte-movil-juego": {
    ritual: "Apoyar el móvil sin dejarlo abandonado. La postura de juego convierte escritorio y cocina en una escena más cálida.",
    useCases: ["Videollamada en escritorio", "Receta abierta en cocina", "Carga nocturna en mesilla", "Soporte de lectura breve"],
    materialStory: "La base mineral aporta peso visual y el cuerpo en madera introduce la energía del gesto sin convertirlo en gadget.",
    designNotes: "El ángulo del móvil nace de la inclinación del cuerpo. Las patas delanteras alargadas estabilizan y hacen legible el movimiento.",
    productionNotes: "Hay que probar ángulo de visión, compatibilidad con fundas y profundidad del apoyo frontal.",
    careDetails: ["No forzar el móvil contra las orejas", "Retirar polvo con paño seco", "Proteger la base de agua directa"],
    packagingDetails: ["Caja pequeña vertical", "Inserto de pulpa moldeada", "Guía rápida de ángulo y compatibilidad"],
    scaleContext: "Tiene presencia de escultura pequeña, pero ocupa menos que una libreta abierta.",
    preorderReason: "Introduce funcionalidad tecnológica sin romper el universo material y doméstico de la marca."
  },
  "porta-anillos-mirada": {
    ritual: "Quitar anillos al final del día y dejarlos en un lugar que parece atento. La pieza guarda objetos íntimos sin volverse dulce.",
    useCases: ["Anillos en mesilla", "Pendientes pequeños en tocador", "Cadena fina sobre bandeja", "Regalo de ceremonia o casa"],
    materialStory: "La cerámica hueso trabaja bien con oro y plata: no compite con las joyas, las hace visibles.",
    designNotes: "Las orejas son soporte; la cabeza es volumen de anclaje. La mirada queda sugerida por orientación, no por expresión.",
    productionNotes: "Debe cuidarse el grosor de orejas, centro de gravedad y acabado de zonas donde rozan las piezas metálicas.",
    careDetails: ["Evitar perfumes directos", "Limpiar polvo con brocha suave", "No acumular piezas pesadas en una sola oreja"],
    packagingDetails: ["Caja regalo rígida", "Bolsa de algodón opcional", "Separador superior para proteger orejas"],
    scaleContext: "Es una pieza pequeña pero vertical; funciona mejor en mesillas, repisas estrechas y tocadores.",
    preorderReason: "Ayuda a abrir LOMA al territorio regalo sin perder rigor de objeto útil."
  },
  "portaincienso-estirado": {
    ritual: "Encender, dejar que el humo dibuje la tarde y recoger la ceniza sin improvisar. El lomo largo ordena el ritual.",
    useCases: ["Incienso en mesa baja", "Ritual de lectura", "Baño o dormitorio ventilado", "Objeto de regalo slow home"],
    materialStory: "La piedra o cerámica mate acepta ceniza, sombra y uso; su lectura mineral evita que parezca accesorio efímero.",
    designNotes: "El cuerpo alargado se vuelve canal. La cabeza baja marca dirección y el hueco posterior resuelve función.",
    productionNotes: "Hay que validar inclinación de varilla, recogida de ceniza y resistencia térmica de la zona de inserción.",
    careDetails: ["Vaciar ceniza después de cada uso", "No dejar incienso sin vigilancia", "Usar sobre superficie estable"],
    packagingDetails: ["Caja estrecha", "Protección cerámica longitudinal", "Tarjeta de seguridad de uso"],
    scaleContext: "Su longitud genera presencia horizontal, ideal para mesa, repisa o bandeja de ritual.",
    preorderReason: "Conecta materia, gesto y atmósfera; aporta una dimensión sensorial muy propia para LOMA."
  },
  "portallaves-perfil": {
    ritual: "La llegada a casa se convierte en una línea clara: puerta, mano, llaves, pared. Perfil ordena sin ocultar.",
    useCases: ["Llaves familiares", "Gafas o accesorios ligeros", "Correa pequeña", "Punto de salida en apartamento"],
    materialStory: "La madera da cuerpo cálido a una pieza mural; los ganchos de latón hacen visible la función y envejecen con uso.",
    designNotes: "La silueta lateral del podenco se aplana hasta ser placa. La cola y el hocico funcionan como remates gráficos.",
    productionNotes: "Debe probarse fijación, distancia entre ganchos y comportamiento de la madera en pared.",
    careDetails: ["Instalar con taco adecuado", "No sobrecargar un único gancho", "Limpiar con paño seco"],
    packagingDetails: ["Caja plana", "Plantilla de perforación", "Tornillería y guía de montaje"],
    scaleContext: "Más arquitectura que accesorio: ocupa una pared estrecha y se entiende desde la entrada.",
    preorderReason: "Hace que LOMA parezca una marca de objetos para casa completa, no solo piezas de mesa."
  },
  "sujetalibros-alerta": {
    ritual: "Dos cuerpos guardan una fila de libros como presencia tranquila. Alerta introduce peso, ritmo y verticalidad.",
    useCases: ["Libros en estantería abierta", "Separador sobre consola", "Objeto escultórico de escritorio", "Regalo premium para lectura"],
    materialStory: "La piedra aporta masa y estabilidad. El metal o latón en remates puede reforzar la lectura alerta sin añadir ornamento gratuito.",
    designNotes: "La postura de estiramiento se invierte en soporte: base baja, curva alta y orejas como gesto final.",
    productionNotes: "La clave está en peso mínimo, base antideslizante y embalaje reforzado por aristas.",
    careDetails: ["Usar sobre superficie estable", "Colocar fieltro protector si la madera es delicada", "Limpiar piedra sellada con producto neutro"],
    packagingDetails: ["Caja reforzada por set", "Esquinas protegidas", "Etiqueta de pieza pesada"],
    scaleContext: "Es una pieza más premium y visual: no desaparece, estructura una biblioteca doméstica.",
    preorderReason: "Eleva percepción de marca y demuestra que LOMA puede producir objetos con peso y presencia real."
  },
  "bandeja-estirada": {
    ritual: "Una línea larga para agrupar velas, fruta pequeña o piezas de mesa. El podenco estirado se vuelve superficie.",
    useCases: ["Centro de mesa bajo", "Bandeja de dormitorio", "Soporte para velas", "Pieza de entrada para objetos largos"],
    materialStory: "El roble trabaja la longitud y la veta; la cerámica aporta lectura mineral cuando se busca una pieza más silenciosa.",
    designNotes: "El cuerpo en tensión crea una cavidad longitudinal. Patas y cola se reducen a extremos y remates de agarre.",
    productionNotes: "Requiere validar deformación en madera, grosor de pared y radio interior para limpieza.",
    careDetails: ["No sumergir si es madera", "Evitar calor directo", "Secar tras contacto con alimentos húmedos"],
    packagingDetails: ["Caja alargada", "Protección lateral continua", "Care card según material"],
    scaleContext: "Su tamaño da presencia a mesas largas, consolas y aparadores sin ganar altura.",
    preorderReason: "Amplía el lenguaje LOMA hacia piezas más editoriales y fotogénicas."
  },
  "candelabro-lomo": {
    ritual: "Encender una luz baja al final del día. El lomo sostiene la llama sin convertirla en espectáculo.",
    useCases: ["Cena íntima", "Mesa auxiliar", "Rincón de lectura", "Regalo ritual"],
    materialStory: "La cerámica mate guarda el calor visual; el latón envejecido marca el contacto con la vela y añade precisión.",
    designNotes: "La curva del lomo se transforma en base estable. La cola sube como gesto vertical que equilibra la vela.",
    productionNotes: "Debe validarse estabilidad, distancia térmica y compatibilidad con vela estándar.",
    careDetails: ["No dejar vela encendida sin vigilancia", "Retirar cera con cuidado", "No usar abrasivos en latón"],
    packagingDetails: ["Caja rígida", "Separador para pieza vertical", "Guía de seguridad de vela"],
    scaleContext: "Funciona como escultura baja con un punto vertical: suficiente para mesa, discreto en repisa.",
    preorderReason: "Introduce luz, ritual y noche mediterránea en el universo de la marca."
  },
  "sujetapuertas-dormido": {
    ritual: "Sostener una puerta sin ruido visual. Dormido trabaja el peso como gesto doméstico, no como bloqueo.",
    useCases: ["Puerta interior", "Habitación ventilada", "Acceso a terraza", "Pieza escultórica de suelo"],
    materialStory: "La resina mineral o piedra cargada da masa real y una presencia tranquila junto al pavimento.",
    designNotes: "El cuerpo dormido se reduce a volumen bajo. La silueta acompaña el suelo y evita parecer juguete.",
    productionNotes: "Hay que controlar peso final, base protectora y resistencia a golpes laterales.",
    careDetails: ["Usar con base protectora", "Evitar impactos contra puertas lacadas", "Limpiar con paño neutro"],
    packagingDetails: ["Inserto reforzado", "Protección contra humedad", "Etiqueta de pieza pesada"],
    scaleContext: "Debe leerse desde arriba y desde el paso; su escala vive entre objeto útil y escultura de suelo.",
    preorderReason: "Demuestra la ambición material de LOMA y abre la puerta a tiradas cortas premium."
  }
};

export const products: Product[] = baseProducts.map((product) => ({
  ...product,
  ...productStories[product.slug]
}));

export const materials: Material[] = [
  {
    slug: "ceramica",
    name: "Cerámica mate arena",
    tone: "Doméstica, táctil y silenciosa.",
    use: "Vaciabolsillos, porta anillos, portaincienso y candelabro.",
    care: "Esmalte mate; evitar impactos y cambios térmicos bruscos.",
    risk: "Debe controlar tolerancias y packaging para no romper en envío.",
    image: "/loma-assets/materials.png"
  },
  {
    slug: "madera",
    name: "Roble o nogal",
    tone: "Cálido, resistente y mecanizable.",
    use: "Bandeja Estirada, Soporte Móvil Juego y Portallaves Perfil.",
    care: "Aceite mate o barniz mate; limpiar con paño seco.",
    risk: "Puede mancharse si no se protege frente a humedad prolongada.",
    image: "/loma-assets/materials.png"
  },
  {
    slug: "metal",
    name: "Latón / acero lacado",
    tone: "Preciso, cálido y escalable.",
    use: "Gancho Oreja, Portallaves Perfil y Candelabro Lomo.",
    care: "Limpiar sin abrasivos. En latón, aceptar pátina o pulir con cuidado.",
    risk: "El latón se marca; el acero puede sentirse frío si no se equilibra.",
    image: "/loma-assets/materials.png"
  },
  {
    slug: "piedra",
    name: "Piedra / travertino",
    tone: "Mineral, estable y premium.",
    use: "Sujetalibros Alerta, Sujetapuertas Dormido y vaciabolsillos premium.",
    care: "Apomazado y sellado mate; usar limpiadores neutros.",
    risk: "Peso, coste logístico y fragilidad en aristas.",
    image: "/loma-assets/materials.png"
  }
];

export const processSteps = [
  {
    title: "Observamos",
    text: "Descanso, alerta, estiramiento, mirada y juego se estudian como proporciones, no como ilustración."
  },
  {
    title: "Diseñamos",
    text: "Cada rasgo se reduce a línea, plano, apoyo, hueco o peso hasta encontrar una función cotidiana."
  },
  {
    title: "Prototipamos",
    text: "Primero se validan cinco piezas pequeñas, viables, fotografiables y comerciales."
  },
  {
    title: "Presentamos",
    text: "La web enseña diez productos para que la marca parezca completa sin fabricar todo desde el día uno."
  },
  {
    title: "Cuidamos",
    text: "Packaging, montaje, instrucciones y mantenimiento forman parte del objeto."
  }
];

export const journalPosts = [
  {
    slug: "drop-01-formas-que-acompanan",
    title: "Drop 01 — Formas que acompañan",
    excerpt: "Por qué LOMA presenta diez productos, pero prototipa primero cinco.",
    category: "Estrategia"
  },
  {
    slug: "de-una-pose-a-un-objeto",
    title: "De una pose a un objeto",
    excerpt: "Cómo una postura de descanso se convierte en borde, hueco y superficie útil.",
    category: "Proceso"
  },
  {
    slug: "material-check",
    title: "Material check: cerámica, madera, metal y piedra",
    excerpt: "Cuatro materiales base para empezar una marca cálida sin complicar la primera producción.",
    category: "Materia"
  }
];

export const productCategories = [
  "Entrada",
  "Mesa",
  "Escritorio",
  "Pared",
  "Dormitorio",
  "Regalo",
  "Funcional escultórico"
];

export const materialFilters = ["Cerámica", "Madera", "Metal", "Piedra"];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function productsByCollection(slug: string) {
  return products.filter((product) => product.collectionSlug === slug);
}

export const prototypeProducts = products.filter((product) => product.priority === "Prototipo");

export const mvpProducts = prototypeProducts;

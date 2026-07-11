# LOMA Objects

**Objetos con instinto domestico. Hechos para durar, disenados para acompanar.**

LOMA Objects es una marca de objetos funcionales para el hogar inspirada en la silueta, el gesto y la presencia del podenco. El proyecto no plantea una tienda rapida ni una coleccion de figuras decorativas: plantea un universo de producto fisico con materia, funcion, durabilidad, packaging, proceso y preventa.

Esta web es la primera version publica de la marca: una experiencia editorial y comercial para presentar el **Drop 01 - Formas que acompanan**, validar interes real, explicar precios por rango y construir percepcion premium antes de abrir checkout.

<img src="public/loma-sections/Colecci%C3%B3ncompleta.png" alt="Coleccion completa LOMA Objects" width="100%" />

## Vision de Marca

LOMA convierte gestos animales en objetos utiles. La referencia al podenco no aparece como mascota, caricatura o souvenir: aparece como proporcion, curva, apoyo, lomo, oreja, perfil, descanso y alerta.

La direccion estrategica se apoya en cinco principios:

- **Funcion antes que decoracion:** cada pieza debe resolver un gesto domestico claro.
- **Materia visible:** ceramica, madera, piedra, metal, lino y carton comunican valor real.
- **Durabilidad como argumento:** estabilidad, cuidado, embalaje y uso diario forman parte del diseno.
- **Casa antes que escaparate:** los objetos se entienden mejor en entrada, mesilla, estanteria, escritorio y mesa.
- **Preventa honesta:** rangos de precio visibles, sin prometer produccion masiva antes de validar demanda.

## Producto

El MVP presenta 10 objetos iniciales, con una seleccion de piezas mas prioritarias para prototipo y produccion piloto.

| Producto | Funcion | Gesto | Material MVP | Rango |
| --- | --- | --- | --- | --- |
| Vaciabolsillos Descanso | dejar llaves, joyas, monedas y pequenos objetos | podenco acurrucado | ceramica mate arena / roble | 75-140 EUR |
| Gancho Oreja | colgar llaves, bolso pequeno, panuelo o accesorio | orejas altas | laton / acero / madera | 45-95 EUR |
| Soporte Movil Juego | apoyar el movil en escritorio, cocina o mesilla | postura de juego | ceramica / madera | 55-110 EUR |
| Porta Anillos Mirada | guardar anillos y joyas de uso diario | cabeza + orejas | ceramica / laton | 45-85 EUR |
| Portaincienso Estirado | sostener incienso y recoger ceniza | cuerpo largo | ceramica / piedra | 45-90 EUR |
| Portallaves Perfil | organizar llaves y accesorios de entrada | perfil lateral | acero / madera | 65-130 EUR |
| Sujetalibros Alerta | sujetar libros en estanteria o escritorio | podenco sentado alerta | piedra / acero | 95-190 EUR |
| Bandeja Estirada | contener objetos de mesa o servir piezas pequenas | cuerpo estirado | roble / ceramica | 85-160 EUR |
| Candelabro Lomo | sostener vela de comedor o vela baja | curva del lomo | ceramica / laton | 65-140 EUR |
| Sujetapuertas Dormido | sujetar puertas | podenco tumbado | piedra / ceramica | 85-170 EUR |

## Colecciones

La arquitectura de producto se ordena por gesto, no por categoria generica:

- **Descanso:** piezas bajas, contenedoras, de entrada y calma.
- **Alerta:** objetos verticales, de apoyo, presencia y peso.
- **Mirada / Orejas:** ganchos, joyeria domestica y signos reconocibles.
- **Estirado / Lomo:** bandejas, portainciensos y piezas largas de ritual.
- **Perfil:** objetos murales para entrada y salida.
- **Juego:** soportes pequenos, dinamicos y tecnicos.

## Materialidad y CMF

LOMA trabaja una paleta mediterranea, mineral y sobria:

- **Bone White:** base calida, editorial y luminosa.
- **Podenco Sand:** arena, ceramica, piedra clara y piel natural.
- **Walnut Brown:** madera, sombra, envejecimiento y profundidad.
- **Nose Black:** contraste tipografico y precision.
- **Olive Shadow:** verde seco, casa mediterranea y exterior domesticado.
- **Aged Brass:** metal calido, detalle y valor percibido.

Los materiales se seleccionan por su relacion entre tacto, estabilidad, produccion y mantenimiento:

- ceramica mate arena
- roble y nogal
- travertino y piedra caliza
- laton envejecido
- acero lacado
- lino natural
- carton kraft premium

<img src="public/loma-sections/MaterialBoard.png" alt="Material board LOMA" width="100%" />

## Packaging

El packaging no es un extra decorativo. Forma parte de la promesa de durabilidad:

- caja protectora
- bolsa de algodon
- papel de seda
- tarjeta de historia
- certificado de pieza
- tarjeta de cuidado
- opcion de mensaje personalizado

La experiencia de regalo debe sentirse emocional, sobria y util; nunca cursi ni de merchandising.

<img src="public/loma-sections/Packagingcompleto.png" alt="Packaging completo LOMA" width="100%" />

## Experiencia Web

La web esta construida como una marca de diseno aplicado:

- home editorial con hero, colecciones, producto, materia, proceso, entorno, historia formal y preventa
- catalogo de objetos con filtros por coleccion, uso y material
- fichas de producto con galeria completa, ritual, uso, materia, diseno, produccion, cuidados, packaging y preventa
- paginas dedicadas a colecciones, materiales, proceso, durabilidad, regalos, diario, contacto y preventa
- formularios de interes con validacion local y estado de exito
- movimiento sobrio con GSAP y CSS, respetando `prefers-reduced-motion`

## Stack Tecnico

Proyecto construido con:

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **GSAP**
- **@gsap/react**
- **@phosphor-icons/react**
- **Playwright** para revision visual/manual

## Estructura del Proyecto

```txt
app/
  page.tsx                 Home
  objetos/                 Catalogo y PDPs
  colecciones/             Indice y detalle de colecciones
  materiales/              Materialidad y CMF
  proceso/                 Metodo de diseno y fabricacion
  durabilidad/             Cuidado, packaging y resistencia
  regalos/                 Experiencia de regalo
  preventa/                Lista de interes
  contacto/                Contacto
  diario/                  Diario editorial

components/
  ProductCard.tsx
  ProductExplorer.tsx
  ProductGalleryRail.tsx
  PinnedProductStory.tsx
  CollectionCard.tsx
  CollectionAccordion.tsx
  WaitlistForm.tsx
  MotionImage.tsx
  ScrollReveal.tsx
  KineticMarquee.tsx

lib/
  data.ts                  Catalogo, colecciones, materiales y contenido editorial
  section-assets.ts        Imagenes editoriales de seccion

public/
  productos/               Imagenes reales por producto
  loma-assets/             Assets iniciales de marca
  loma-sections/           Boards editoriales de seccion
```

> Nota: `plans/` y `LOMA_Objects_Brand_Universe/` estan excluidas del repositorio publico mediante `.gitignore`.

## Rutas Principales

| Ruta | Descripcion |
| --- | --- |
| `/` | Home completa de marca y preventa |
| `/objetos` | Catalogo filtrable de objetos |
| `/objetos/[slug]` | Ficha editorial y tecnica de cada producto |
| `/colecciones` | Familias por gesto |
| `/colecciones/[slug]` | Detalle de una coleccion |
| `/materiales` | Materiales, color, tacto y mantenimiento |
| `/proceso` | Sistema pose-to-product y validacion |
| `/durabilidad` | Cuidado, packaging y criterios de resistencia |
| `/regalos` | Experiencia de regalo |
| `/preventa` | Lista de interes |
| `/contacto` | Formulario de contacto |
| `/diario` | Entradas editoriales |

## Instalacion

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Por defecto Next arranca en:

```txt
http://localhost:3000
```

Si el puerto esta ocupado:

```bash
npm run dev -- -p 3001
```

## Validacion

```bash
npm run build
npm run lint
```

El proyecto tambien se ha revisado con Playwright en desktop y mobile para comprobar:

- ausencia de overflow horizontal
- imagenes cargadas
- cards de producto con altura consistente
- filtros publicos sin estados internos como prototipo o web hero
- consistencia de imagenes entre colecciones y detalle de coleccion

## Estado del Proyecto

Esta version es una **v1 de preventa**. No incluye:

- carrito
- checkout
- Stripe
- CMS
- backend
- proveedor real de email
- gestion de stock

El objetivo de esta fase es validar:

- interes por producto
- sensibilidad a rangos de precio
- materiales con mayor traccion
- percepcion de marca
- claridad del sistema de colecciones
- viabilidad de convertir el universo visual en producto fisico

## Direccion Creativa

LOMA debe sentirse como:

- estudio de producto
- marca de objetos domesticos
- diseno mediterraneo contemporaneo
- materia honesta
- presencia tranquila
- regalo util y duradero

LOMA no debe sentirse como:

- pet shop
- ecommerce barato
- tienda de recuerdos
- marca de figuritas
- decoracion literal sin funcion
- producto bonito pero inviable

## Licencia y Uso

Proyecto privado de marca y desarrollo para LOMA Objects. Los textos, imagenes, renders, sistema visual y direccion de producto forman parte del universo creativo de la marca.


import { Product, Category } from "@/types";

/**
 * FUENTE DE VERDAD: "Menú con precios.jpeg"
 * Nombres, precios y descripciones extraídos EXACTAMENTE del menú oficial.
 * No se inventan platos ni se modifican precios.
 *
 * Notas de datos (decisiones confirmadas por el cliente):
 * 1) "Tilapia frita" trae dos precios en el menú físico ($5.00 y $6.00) sin
 *    etiqueta que indique a qué corresponde cada uno. Se modelaron como
 *    variantes con nombres provisionales ("Porción sencilla" / "Porción con patacón").
 *    → Ajustar las etiquetas cuando el cliente confirme el criterio real.
 * 2) "Empanadas": el menú indica $1.00; el nombre del archivo de foto decía $1.25.
 *    Se usó el precio del menú por ser la fuente de verdad oficial de precios.
 * 3) "Churrasco" y "Costilla de cerdo" NO aparecen en la imagen del menú de
 *    precios, pero el cliente confirmó que sí deben incluirse como productos
 *    reales. Sus precios se tomaron del único recurso que los indica
 *    explícitamente: el nombre de su archivo de fotografía
 *    ("churrasco $8.5.png" → $8.50, "costilla de cerdo $9.png" → $9.00).
 *    No se inventó ningún valor.
 */

export const categories: { id: Category; label: string }[] = [
  { id: "piqueos", label: "Piqueos" },
  { id: "tradicionales", label: "Tradicionales y a la Carbón" },
  { id: "parrilladas", label: "Parrilladas" },
  { id: "postres", label: "Postres" },
  { id: "bebidas", label: "Bebidas" },
];

export const menu: Product[] = [
  // ---- PIQUEOS ----
  {
    id: "empanadas",
    name: "Empanadas",
    category: "piqueos",
    price: 1.0,
    image: "/images/platos/empanadas.jpg",
  },
  {
    id: "chochos-con-tostado",
    name: "Chochos con tostado",
    category: "piqueos",
    price: 1.25,
    image: "/images/platos/chochos-con-tostado.jpg",
  },
  {
    id: "salchipapa",
    name: "Salchipapa",
    category: "piqueos",
    description: "Papas con salchicha y ensalada.",
    price: 2.5,
    image: "/images/platos/salchipapa.jpg",
  },
  {
    id: "salchigorda",
    name: "Salchigorda",
    category: "piqueos",
    description: "Papas con salchicha, chorizo y ensalada.",
    price: 3.0,
    image: "/images/platos/salchigorda.jpg",
  },

  // ---- TRADICIONALES Y A LA CARBÓN ----
  {
    id: "cuy",
    name: "Cuy",
    category: "tradicionales",
    description: "Papas, ensalada y tostado.",
    price: 18.0,
    image: "/images/platos/cuy.jpg",
  },
  {
    id: "trucha-frita",
    name: "Trucha frita",
    category: "tradicionales",
    description: "Papas o arroz con patacón más ensalada.",
    price: 9.0,
    image: "/images/platos/trucha-frita.jpg",
  },
  {
    id: "tilapia-frita",
    name: "Tilapia frita",
    category: "tradicionales",
    description: "Papas o arroz con patacón más ensalada.",
    variants: [
      { label: "Porción sencilla", price: 5.0 },
      { label: "Porción con patacón", price: 6.0 },
    ],
    image: "/images/platos/tilapia-frita.jpg",
  },
  {
    id: "caldo-de-gallina",
    name: "Caldo de gallina",
    category: "tradicionales",
    description: "Papas, mote, tostado y finas hierbas.",
    price: 5.0,
    image: "/images/platos/caldo-de-gallina.jpg",
  },
  {
    id: "trucha-al-carbon",
    name: "Trucha al carbón",
    category: "tradicionales",
    description: "Papas o arroz con patacón más ensalada.",
    price: 9.0,
    image: "/images/platos/trucha-al-carbon.jpg",
  },
  {
    id: "tilapia-al-carbon",
    name: "Tilapia al carbón",
    category: "tradicionales",
    description: "Papas o arroz con patacón más ensalada.",
    price: 8.0,
    image: "/images/platos/tilapia-al-carbon.jpg",
  },
  {
    id: "pincho",
    name: "Pincho",
    category: "tradicionales",
    description: "Filete de carne, pollo, chorizos, longaniza, papas más ensalada.",
    price: 7.0,
    image: "/images/platos/pincho.jpg",
  },
  {
    id: "chuleta-de-cerdo",
    name: "Chuleta de cerdo",
    category: "tradicionales",
    description: "Chuleta con papas y ensalada.",
    price: 7.0,
    image: "/images/platos/chuleta.jpg",
  },
  {
    id: "pollo-al-carbon",
    name: "Pollo al carbón",
    category: "tradicionales",
    description: "Filete de pollo con papas y ensalada.",
    price: 7.0,
    image: "/images/platos/pollo-al-carbon.jpg",
  },
  {
    id: "lomo-al-carbon",
    name: "Lomo al carbón",
    category: "tradicionales",
    description: "Lomo de res con papas y ensalada.",
    price: 7.0,
    image: "/images/platos/lomo-al-carbon.jpg",
  },
  {
    id: "churrasco",
    name: "Churrasco",
    category: "tradicionales",
    // Precio tomado del nombre del archivo de foto ("churrasco $8.5.png"),
    // único recurso donde aparece indicado explícitamente.
    price: 8.5,
    image: "/images/platos/churrasco.jpg",
  },
  {
    id: "costilla-de-cerdo",
    name: "Costilla de cerdo",
    category: "tradicionales",
    // Precio tomado del nombre del archivo de foto ("costilla de cerdo $9.png"),
    // único recurso donde aparece indicado explícitamente.
    price: 9.0,
    image: "/images/platos/costilla-de-cerdo.jpg",
  },

  // ---- PARRILLADAS ----
  {
    id: "parrillada-el-arroyo",
    name: "Parrillada El Arroyo",
    category: "parrilladas",
    description: "Chuleta, filete de res y de pollo, chorizos, longaniza más papas y ensalada.",
    price: 22.0,
    image: "/images/platos/parrillada-el-arroyo.jpg",
  },
  {
    id: "media-parrillada",
    name: "Media Parrillada",
    category: "parrilladas",
    price: 14.0,
    image: "/images/platos/media-parrillada.jpg",
  },

  // ---- POSTRES (sin fotografía disponible; no se usa stock) ----
  {
    id: "torta-de-naranja",
    name: "Torta de naranja",
    category: "postres",
    price: 1.25,
  },
  {
    id: "torta-de-chocolate",
    name: "Torta de chocolate",
    category: "postres",
    price: 1.25,
  },
  {
    id: "helado",
    name: "Helado",
    category: "postres",
    price: 1.0,
  },

  // ---- BEBIDAS (sin fotografía disponible; no se usa stock) ----
  {
    id: "jarra-de-naranja",
    name: "Jarra de naranja",
    category: "bebidas",
    price: 4.0,
  },
  {
    id: "jarra-de-limon",
    name: "Jarra de limón",
    category: "bebidas",
    price: 4.0,
  },
  {
    id: "gaseosa-350ml",
    name: "Gaseosa (350ml)",
    category: "bebidas",
    price: 2.25,
  },
  {
    id: "nestea",
    name: "Nestea",
    category: "bebidas",
    price: 2.0,
  },
  {
    id: "agua-personal",
    name: "Agua personal",
    category: "bebidas",
    price: 1.0,
  },
  {
    id: "guitig-personal",
    name: "Güitig personal",
    category: "bebidas",
    price: 1.0,
  },
  {
    id: "cerveza",
    name: "Cerveza",
    category: "bebidas",
    price: 3.0,
  },
];

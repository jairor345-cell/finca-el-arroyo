# Finca El Arroyo — Sitio Web + Sistema de Pedidos

Landing page premium y sistema de pedidos por WhatsApp para el restaurante
campestre Finca El Arroyo (Imantag, Imbabura, Ecuador). Construido con
Next.js 15 (App Router), TypeScript y Tailwind CSS.

## Requisitos

- Node.js 18.18 o superior
- Acceso a internet durante el **build** (Next.js descarga y autohospeda las
  tipografías Cinzel y Merriweather desde Google Fonts vía `next/font/google`;
  una vez compilado, el sitio no depende de internet para las fuentes).

## Instalación y ejecución

```bash
npm install
npm run dev       # entorno de desarrollo → http://localhost:3000
npm run build     # build de producción
npm start         # servir el build de producción
npm run lint       # verificar calidad de código
```

## Configuración rápida

Todo lo que probablemente cambie con frecuencia está centralizado en:

- **`config/restaurant.ts`** — número de WhatsApp para pedidos, teléfonos,
  horario, ubicación (lat/lng y link de Google Maps), costo de domicilio.
- **`data/menu.ts`** — catálogo completo de productos (nombre, categoría,
  precio, descripción, imagen).

## Notas importantes sobre los datos del menú

1. **Tilapia frita** tenía dos precios en el menú físico ($5.00 y $6.00) sin
   una etiqueta clara de a qué corresponde cada uno. Se modeló como una
   variante seleccionable con nombres provisionales ("Porción sencilla" /
   "Porción con patacón"). **Recomendado**: confirmar con el restaurante el
   criterio real y actualizar las etiquetas en `data/menu.ts`.
2. **Empanadas**: el menú indicaba $1.00, pero el nombre del archivo de foto
   decía $1.25. Se usó el precio del menú por ser la fuente oficial de
   precios.
3. **Churrasco** ($8.50) y **Costilla de cerdo** ($9.00): no aparecían en la
   imagen del menú de precios, pero se incorporaron a pedido del cliente.
   Sus precios se tomaron del único recurso disponible que los indicaba
   explícitamente (el nombre del archivo de la fotografía). Si el
   restaurante tiene un precio oficial distinto, actualizarlo en
   `data/menu.ts`.
4. El **logo** no vino como archivo independiente en los recursos
   proporcionados; se extrajo (recortó) desde la imagen del menú escaneado,
   por lo que su resolución es limitada. Se recomienda reemplazar
   `/public/logo/logo.png` con el archivo de logo oficial en alta
   resolución (PNG con transparencia o SVG) en cuanto esté disponible.
5. **Postres** y **bebidas** no tienen fotografía en los recursos
   proporcionados. Sus tarjetas se muestran sin imagen (nunca se usó
   fotografía de stock, según lo solicitado). Se pueden agregar fotos
   oficiales más adelante añadiendo el campo `image` en `data/menu.ts`.

## Estructura del proyecto

```
/app                    Rutas (App Router), layout y página principal
/components
  hero/                 Hero con parallax ligero
  navbar/                Navegación + logo
  about/                 Sección "Nosotros"
  menu/                  Menú por categorías + tarjetas de producto
  experience/            Sección "Experiencia campestre"
  location/              Ubicación (placeholder para Google Maps)
  contact/                Sección de contacto (llamar / WhatsApp)
  footer/
  cart/                   Botón de carrito, panel lateral, listado de ítems
  checkout/steps/         Modalidad → Datos → Pago → Confirmación
/data/menu.ts            Catálogo de productos (fuente: menú oficial)
/config/restaurant.ts    Configuración centralizada del negocio
/lib
  cart-context.tsx        Estado global del carrito (persistente, localStorage)
  order.ts                 Generación de N° de orden + mensaje de WhatsApp
/types                    Tipos TypeScript compartidos
/public/images/platos     Fotografías oficiales de los platos
/public/logo               Logo (ver nota 4 arriba)
```

## Cómo funciona el pedido

1. El cliente explora el menú por categoría y agrega productos (máx. 3 clics).
2. El carrito persiste en `localStorage` y es accesible desde cualquier
   sección vía el botón fijo en la barra de navegación.
3. Al continuar, elige modalidad (domicilio +$3.50 / recoger $0), ingresa
   sus datos (validados en tiempo real) y elige método de pago:
   - **Tarjeta**: formulario simulado, nunca procesa pagos reales.
   - **Efectivo**: calcula el cambio automáticamente y no permite continuar
     si el monto entregado es menor al total.
4. Se genera un número de orden único `FA-YYYYMMDD-XXX` (consecutivo diario
   simulado con `localStorage`).
5. Al confirmar, se abre WhatsApp con el mensaje del pedido ya estructurado,
   listo para enviar al número configurado en `config/restaurant.ts`.

## Pendiente de integración

- **Google Maps**: el componente `components/location/Location.tsx` está
  preparado como placeholder visual; se puede reemplazar por un iframe de
  Google Maps Embed o por `@react-google-maps/api` usando las coordenadas
  de `config/restaurant.ts`.
- **Fotografías** para "Nosotros" y "Experiencia campestre": actualmente son
  bloques reservados (placeholders) a la espera de fotografías oficiales del
  entorno de la finca.

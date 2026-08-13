/**
 * Configuración central del restaurante.
 * Cambia aquí el número de WhatsApp, teléfonos, horarios o ubicación
 * y se actualizará en todo el sitio automáticamente.
 */

export const restaurantConfig = {
  name: "Finca El Arroyo",
  tagline: "Cocina tradicional Imbabureña en un entorno campestre",

  // Número usado para recibir pedidos por WhatsApp.
  // Formato internacional sin "+" ni espacios (código de país 593 para Ecuador).
  whatsappOrderNumber: "593993687626",

  phones: [
    { label: "Línea 1", number: "0993687626" },
    { label: "Línea 2", number: "0981872943" },
  ],

  schedule: {
    days: "Fines de semana y feriados",
    hours: "11:00 AM — 4:00 PM",
  },

  location: {
    title: "A solo 7 minutos de Atuntaqui",
    address: "Vía a Imantag, Ecuador",
    // Coordenadas aproximadas de Imantag, Imbabura — ajustar con la ubicación exacta.
    lat: 0.3667,
    lng: -78.2333,
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Via+a+Imantag+Ecuador",
  },

  delivery: {
    fee: 3.5,
    currency: "USD",
  },

  social: {
    instagram: "",
    facebook: "",
  },
} as const;

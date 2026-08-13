import { CartItem, CustomerData, OrderMode, PaymentMethod } from "@/types";
import { restaurantConfig } from "@/config/restaurant";

const ORDER_COUNTER_KEY = "finca-el-arroyo:order-counter";

/**
 * Genera un ID de orden con formato FA-YYYYMMDD-XXX.
 * El consecutivo se reinicia diariamente usando localStorage (simulación,
 * sin backend). En producción real esto debería resolverse en servidor.
 */
export function generateOrderId(): string {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  const dateStr = `${y}${m}${d}`;

  let counter = 1;
  try {
    const raw = window.localStorage.getItem(ORDER_COUNTER_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && parsed.date === dateStr) {
      counter = parsed.count + 1;
    }
    window.localStorage.setItem(
      ORDER_COUNTER_KEY,
      JSON.stringify({ date: dateStr, count: counter })
    );
  } catch {
    // Sin localStorage disponible: se usa 001 como fallback.
  }

  const consecutivo = String(counter).padStart(3, "0");
  return `FA-${dateStr}-${consecutivo}`;
}

export type OrderSummary = {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  mode: OrderMode;
  customer: CustomerData;
  payment: PaymentMethod;
  cashGiven?: number;
  change?: number;
};

function money(n: number) {
  return `$${n.toFixed(2)}`;
}

function formattedDate(): string {
  return new Date().toLocaleDateString("es-EC", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** Construye el mensaje estructurado que se enviará por WhatsApp. */
export function buildWhatsAppMessage(order: OrderSummary): string {
  const modeLabel =
    order.mode === "domicilio" ? "🛵 Domicilio" : "🏡 Recoger en restaurante";

  const productLines = order.items
    .map((item) => {
      const variant = item.variantLabel ? ` (${item.variantLabel})` : "";
      const lineTotal = item.unitPrice * item.quantity;
      return `• ${item.name}${variant} ×${item.quantity} — ${money(lineTotal)}`;
    })
    .join("\n");

  const lines = [
    `🍽️ NUEVO PEDIDO — ${restaurantConfig.name.toUpperCase()}`,
    "",
    "Orden:",
    order.orderId,
    "",
    "Fecha:",
    formattedDate(),
    "",
    "Cliente:",
    order.customer.name,
    "",
    "Teléfono:",
    order.customer.phone,
  ];

  if (order.mode === "domicilio" && order.customer.address) {
    lines.push("", "Dirección:", order.customer.address);
  }

  lines.push(
    "",
    "Modalidad:",
    modeLabel,
    "",
    "Productos:",
    productLines,
    "",
    "Subtotal:",
    money(order.subtotal)
  );

  if (order.mode === "domicilio") {
    lines.push("", "Domicilio:", money(order.deliveryFee));
  }

  lines.push("", "TOTAL:", money(order.total), "", "Pago:", order.payment === "tarjeta" ? "Tarjeta (simulado)" : "Efectivo");

  if (order.payment === "efectivo" && order.cashGiven !== undefined) {
    lines.push("", "Entrega:", money(order.cashGiven), "", "Cambio:", money(order.change ?? 0));
  }

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${restaurantConfig.whatsappOrderNumber}?text=${encoded}`;
}

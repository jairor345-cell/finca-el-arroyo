"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { CartItem, CustomerData, OrderMode, PaymentMethod } from "@/types";
import { useCart } from "@/lib/cart-context";
import { generateOrderId, buildWhatsAppMessage, buildWhatsAppUrl, OrderSummary } from "@/lib/order";
import { restaurantConfig } from "@/config/restaurant";

type Props = {
  items: CartItem[];
  subtotal: number;
  mode: OrderMode;
  customer: CustomerData;
  payment: PaymentMethod;
  cashGiven?: number;
  onEdit: () => void;
  onSent: () => void;
};

const DELIVERY_FEE = restaurantConfig.delivery.fee;

export default function ConfirmacionStep({
  items,
  subtotal,
  mode,
  customer,
  payment,
  cashGiven,
  onEdit,
  onSent,
}: Props) {
  const { clearCart } = useCart();
  const [orderId, setOrderId] = useState<string | null>(null);

  // El ID de orden se genera una sola vez al llegar a esta pantalla.
  useEffect(() => {
    setOrderId(generateOrderId());
  }, []);

  const deliveryFee = mode === "domicilio" ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;
  const change = payment === "efectivo" && cashGiven !== undefined ? cashGiven - total : undefined;

  function handleSend() {
    if (!orderId) return;
    const order: OrderSummary = {
      orderId,
      items,
      subtotal,
      deliveryFee,
      total,
      mode,
      customer,
      payment,
      cashGiven,
      change,
    };
    const message = buildWhatsAppMessage(order);
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    clearCart();
    onSent();
  }

  return (
    <div className="flex flex-col gap-5">
      {orderId && (
        <div className="rounded-xl bg-wood/10 px-4 py-3 text-center">
          <span className="font-body text-xs text-charcoal/60">Número de orden</span>
          <p className="font-display text-lg text-wood">{orderId}</p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <p className="font-body text-sm text-charcoal/60">Productos</p>
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li
              key={`${item.productId}-${item.variantLabel ?? ""}`}
              className="flex justify-between font-body text-sm"
            >
              <span>
                {item.name}
                {item.variantLabel ? ` (${item.variantLabel})` : ""} ×{item.quantity}
              </span>
              <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-1 border-t border-wood/10 pt-3 font-body text-sm">
        <div className="flex justify-between">
          <span className="text-charcoal/70">Modalidad</span>
          <span>{mode === "domicilio" ? "Domicilio" : "Recoger en restaurante"}</span>
        </div>
        {customer.address && mode === "domicilio" && (
          <div className="flex justify-between gap-4">
            <span className="text-charcoal/70">Dirección</span>
            <span className="text-right">{customer.address}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-charcoal/70">Pago</span>
          <span>{payment === "tarjeta" ? "Tarjeta (simulado)" : "Efectivo"}</span>
        </div>
        {payment === "efectivo" && cashGiven !== undefined && (
          <>
            <div className="flex justify-between">
              <span className="text-charcoal/70">Entrega</span>
              <span>${cashGiven.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal/70">Cambio</span>
              <span>${(change ?? 0).toFixed(2)}</span>
            </div>
          </>
        )}
        <div className="flex justify-between">
          <span className="text-charcoal/70">Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        {mode === "domicilio" && (
          <div className="flex justify-between">
            <span className="text-charcoal/70">Domicilio</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold text-base pt-1">
          <span>Total</span>
          <span className="text-wood">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onEdit} className="btn-outline flex-1">
          Editar
        </button>
        <button type="button" onClick={handleSend} className="btn-primary flex-1">
          <Send size={16} />
          Confirmar y enviar
        </button>
      </div>
    </div>
  );
}

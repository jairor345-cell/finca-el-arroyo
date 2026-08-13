"use client";

import { Minus, Plus, Trash2, ShoppingBasket } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function CartItemsView({ onContinue }: { onContinue: () => void }) {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center text-wood/60">
        <ShoppingBasket size={40} />
        <p className="font-body">Tu carrito está vacío.</p>
        <p className="font-body text-sm">Explora el menú y agrega tus platos favoritos.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.variantLabel ?? ""}`}
            className="flex items-start justify-between gap-3 border-b border-wood/10 pb-4"
          >
            <div className="flex-1">
              <p className="font-body font-semibold text-charcoal">{item.name}</p>
              {item.variantLabel && (
                <p className="font-body text-xs text-charcoal/60">{item.variantLabel}</p>
              )}
              <p className="font-body text-sm text-charcoal/70">${item.unitPrice.toFixed(2)} c/u</p>

              <div className="mt-2 flex items-center gap-1 rounded-full border border-wood/25 w-fit">
                <button
                  type="button"
                  aria-label="Disminuir cantidad"
                  onClick={() =>
                    updateQuantity(item.productId, item.variantLabel, item.quantity - 1)
                  }
                  className="flex h-8 w-8 items-center justify-center text-wood"
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-body text-sm">{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  onClick={() =>
                    updateQuantity(item.productId, item.variantLabel, item.quantity + 1)
                  }
                  className="flex h-8 w-8 items-center justify-center text-wood"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <span className="font-body font-bold text-charcoal">
                ${(item.unitPrice * item.quantity).toFixed(2)}
              </span>
              <button
                type="button"
                aria-label={`Eliminar ${item.name} del carrito`}
                onClick={() => removeItem(item.productId, item.variantLabel)}
                className="text-wood/50 hover:text-red-700 transition-colors duration-300"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between pt-2">
        <span className="font-body text-charcoal/70">Subtotal</span>
        <span className="font-display text-xl text-wood">${subtotal.toFixed(2)}</span>
      </div>

      <button type="button" onClick={onContinue} className="btn-primary w-full mt-2">
        Continuar
      </button>
    </div>
  );
}

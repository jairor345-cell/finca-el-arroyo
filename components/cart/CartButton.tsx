"use client";

import { ShoppingBasket } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function CartButton() {
  const { totalCount, subtotal, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className="relative inline-flex items-center gap-2 min-h-[48px] rounded-full bg-wood text-beige px-4 transition-colors duration-300 hover:bg-wood/90"
      aria-label={`Abrir carrito, ${totalCount} productos, subtotal $${subtotal.toFixed(2)}`}
    >
      <ShoppingBasket size={22} />
      <span className="hidden sm:inline font-body text-sm">
        ${subtotal.toFixed(2)}
      </span>
      {totalCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-mustard px-1 text-xs font-bold text-charcoal">
          {totalCount}
        </span>
      )}
    </button>
  );
}

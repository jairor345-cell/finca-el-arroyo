"use client";

import Image from "next/image";
import { useState } from "react";
import { Minus, Plus, ImageOff } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/lib/cart-context";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const hasVariants = !!product.variants?.length;
  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants ? product.variants![0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const unitPrice = hasVariants ? selectedVariant!.price : product.price ?? 0;

  function handleAdd() {
    addItem(
      {
        productId: product.id,
        name: product.name,
        unitPrice,
        variantLabel: selectedVariant?.label,
      },
      quantity
    );
    setQuantity(1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white/60 border border-wood/15 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-wood/10">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-opacity duration-300"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-wood/40">
            <ImageOff size={32} aria-hidden="true" />
            <span className="sr-only">Sin fotografía disponible</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg text-wood leading-snug">{product.name}</h3>
          <span className="font-body font-bold text-charcoal whitespace-nowrap">
            ${unitPrice.toFixed(2)}
          </span>
        </div>

        {product.description && (
          <p className="font-body text-sm text-charcoal/70 leading-relaxed">
            {product.description}
          </p>
        )}

        {hasVariants && (
          <div className="flex flex-wrap gap-2 pt-1" role="radiogroup" aria-label="Opciones de porción">
            {product.variants!.map((variant) => {
              const active = variant.label === selectedVariant?.label;
              return (
                <button
                  key={variant.label}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedVariant(variant)}
                  className={`min-h-[36px] rounded-full px-3 text-xs font-body border transition-colors duration-300 ${
                    active
                      ? "bg-mustard border-mustard text-charcoal"
                      : "bg-transparent border-wood/30 text-wood hover:border-wood"
                  }`}
                >
                  {variant.label} · ${variant.price.toFixed(2)}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center gap-1 rounded-full border border-wood/25">
            <button
              type="button"
              aria-label="Disminuir cantidad"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-9 w-9 items-center justify-center text-wood"
            >
              <Minus size={16} />
            </button>
            <span className="w-6 text-center font-body" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Aumentar cantidad"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-9 w-9 items-center justify-center text-wood"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary !min-h-[44px] !px-5 text-sm"
          >
            {justAdded ? "¡Agregado!" : "Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
}

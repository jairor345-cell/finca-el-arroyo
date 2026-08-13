"use client";

import { useState } from "react";
import { menu, categories } from "@/data/menu";
import { Category } from "@/types";
import ProductCard from "@/components/menu/ProductCard";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>(categories[0].id);

  const products = menu.filter((p) => p.category === activeCategory);

  return (
    <section id="menu" className="py-20 md:py-28 bg-beige">
      <div className="container-content flex flex-col gap-10">
        <div className="text-center flex flex-col gap-3">
          <h2 className="section-title mx-auto">Nuestro Menú</h2>
          <p className="font-body text-charcoal/70 max-w-lg mx-auto">
            Explora, elige tus favoritos y agrégalos al carrito en segundos.
          </p>
        </div>

        <div
          className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center"
          role="tablist"
          aria-label="Categorías del menú"
        >
          {categories.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 min-h-[48px] rounded-full px-5 font-body text-sm transition-colors duration-300 ${
                  active
                    ? "bg-wood text-beige"
                    : "bg-wood/10 text-wood hover:bg-wood/20"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

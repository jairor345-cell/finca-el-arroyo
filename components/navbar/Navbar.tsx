"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import CartButton from "@/components/cart/CartButton";
import { restaurantConfig } from "@/config/restaurant";

const NAV_LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#menu", label: "Menú" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-beige/95 backdrop-blur border-b border-wood/15">
      <div className="container-content flex h-20 items-center justify-between">
        <Link href="#top" className="flex items-center gap-3 shrink-0" aria-label={restaurantConfig.name}>
          <Image
            src="/logo/logo.png"
            alt={`Logo de ${restaurantConfig.name}`}
            width={160}
            height={40}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-wood hover:text-mustard transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CartButton />
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center min-h-[48px] min-w-[48px] text-wood"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="lg:hidden bg-beige border-t border-wood/15"
          aria-label="Navegación móvil"
        >
          <ul className="container-content flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-3 text-wood font-body text-lg"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

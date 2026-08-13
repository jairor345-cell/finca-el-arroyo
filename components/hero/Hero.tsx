"use client";

import { useEffect, useRef } from "react";
import { restaurantConfig } from "@/config/restaurant";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  // Parallax ligero: el fondo se desplaza a menor velocidad que el scroll.
  useEffect(() => {
    function onScroll() {
      if (!bgRef.current) return;
      const offset = window.scrollY * 0.25;
      bgRef.current.style.transform = `translateY(${offset}px)`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 -top-20 bg-gradient-to-b from-wood via-charcoal to-charcoal"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-charcoal/50" aria-hidden="true" />

      <div className="container-content relative z-10 flex flex-col items-center text-center gap-6 py-24">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-beige leading-tight max-w-3xl">
          ¡Bienvenidos a {restaurantConfig.name}!
        </h1>
        <p className="font-body text-beige/90 text-lg md:text-xl max-w-xl">
          Disfruta de un día de campo y la mejor cocina en un entorno natural.
          Reserva tu mesa y vive la aventura de la pesca y la buena mesa.
        </p>
        <p className="font-body text-mustard text-base md:text-lg">
          {restaurantConfig.schedule.days} · {restaurantConfig.schedule.hours}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <a href="#menu" className="btn-primary">
            Ver menú
          </a>
          <a href="#contacto" className="btn-outline !border-beige !text-beige hover:!bg-beige hover:!text-charcoal">
            Reservar mesa
          </a>
        </div>
      </div>
    </section>
  );
}

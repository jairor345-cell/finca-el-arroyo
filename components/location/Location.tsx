import Image from "next/image";
import { MapPin } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function Location() {
  const { location } = restaurantConfig;

  return (
    <section id="ubicacion" className="py-20 md:py-28 bg-beige">
      <div className="container-content grid gap-10 md:grid-cols-2 items-center">
        <div className="flex flex-col gap-6">
          <h2 className="section-title">{location.title}</h2>
          <p className="font-body text-charcoal/80 text-lg">{location.address}</p>
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-fit"
          >
            <MapPin size={18} />
            Cómo llegar
          </a>
        </div>

        <div
          className="relative aspect-video w-full overflow-hidden rounded-2xl border border-wood/20"
          role="img"
          aria-label={`Ubicación de Finca El Arroyo: ${location.address}`}
        >
          <Image
            src="/images/finca/ubicacion.jpg"
            alt={`Ubicación de Finca El Arroyo: ${location.address}`}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}

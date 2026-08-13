import { restaurantConfig } from "@/config/restaurant";

export default function Footer() {
  return (
    <footer className="bg-charcoal py-8 border-t border-beige/10">
      <div className="container-content flex flex-col items-center gap-2 text-center">
        <p className="font-display text-beige text-lg">{restaurantConfig.name}</p>
        <p className="font-body text-beige/60 text-sm">
          {restaurantConfig.location.address} · {restaurantConfig.schedule.days} · {restaurantConfig.schedule.hours}
        </p>
        <p className="font-body text-beige/40 text-xs mt-2">
          © {new Date().getFullYear()} {restaurantConfig.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

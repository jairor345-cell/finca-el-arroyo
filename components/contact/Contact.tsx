import { Phone, MessageCircle } from "lucide-react";
import { restaurantConfig } from "@/config/restaurant";

export default function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-charcoal">
      <div className="container-content flex flex-col items-center gap-8 text-center">
        <h2 className="font-display text-3xl md:text-4xl text-beige">Contáctanos</h2>

        <div className="flex flex-col sm:flex-row gap-6">
          {restaurantConfig.phones.map((phone) => (
            <div key={phone.number} className="flex flex-col items-center gap-3">
              <span className="font-body text-beige/70 text-sm">{phone.label}</span>
              <span className="font-display text-xl text-mustard">{phone.number}</span>
              <div className="flex gap-3">
                <a href={`tel:${phone.number}`} className="btn-outline !border-beige !text-beige hover:!bg-beige hover:!text-charcoal">
                  <Phone size={16} />
                  Llamar
                </a>
                <a
                  href={`https://wa.me/593${phone.number.replace(/^0/, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

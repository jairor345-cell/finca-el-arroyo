import Image from "next/image";

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-beige">
      <div className="container-content grid gap-10 md:grid-cols-2 items-center">
        <div className="order-2 md:order-1 flex flex-col gap-6">
          <h2 className="section-title">Una finca 100% Anteña</h2>
          <p className="font-body text-charcoal/90 text-lg leading-relaxed max-w-lg">
            Somos una Finca 100% Anteña. Nuestra especialidad son los platos
            tradicionales de nuestra tierra Imbabureña.
          </p>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-wood/20">
            <Image
              src="/images/finca/nosotros.jpg"
              alt="Finca El Arroyo"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

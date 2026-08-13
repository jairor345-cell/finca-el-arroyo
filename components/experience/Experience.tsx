import Image from "next/image";

const EXPERIENCE_IMAGES = [
  { src: "/images/finca/experiencia1.jpg", alt: "Experiencia campestre en Finca El Arroyo" },
  { src: "/images/finca/experiencia2.jpg", alt: "Entorno natural de Finca El Arroyo" },
  { src: "/images/finca/experiencia3.jpg", alt: "Ambiente familiar en Finca El Arroyo" },
];

export default function Experience() {
  return (
    <section id="experiencia" className="py-20 md:py-28 bg-wood">
      <div className="container-content flex flex-col items-center gap-8 text-center">
        <h2 className="font-display text-3xl md:text-4xl text-beige">
          Vive la experiencia campestre
        </h2>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          {EXPERIENCE_IMAGES.map((image) => (
            <div
              key={image.src}
              className="relative aspect-square overflow-hidden rounded-2xl border border-beige/20"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            </div>
          ))}
        </div>

        <a href="#menu" className="btn-primary">
          Descubre nuestro menú
        </a>
      </div>
    </section>
  );
}

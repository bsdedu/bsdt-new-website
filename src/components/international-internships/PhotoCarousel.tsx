import { useEffect, useState } from "react";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import type { InternshipPhoto } from "./internshipData";

interface PhotoCarouselProps {
  id: string;
  title: string;
  eyebrow: string;
  intro: string;
  photos: InternshipPhoto[];
  muted?: boolean;
  onOpen: (photos: InternshipPhoto[], index: number) => void;
}

export function PhotoCarousel({ id, title, eyebrow, intro, photos, muted, onOpen }: PhotoCarouselProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-28 overflow-hidden py-10 md:py-14 ${muted ? "bg-muted" : "bg-background"}`}>
      <div className="container mx-auto px-6 md:px-8">
        <Carousel aria-label={title} opts={{ align: "start", loop: true, duration: reducedMotion ? 0 : 25 }}>
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bsd-orange">{eyebrow}</p>
              <h2 id={`${id}-heading`} className="mt-3 font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">{title}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{intro}</p>
            </div>
            <div className="hidden shrink-0 gap-2 md:flex">
              <CarouselPrevious title="Previous photographs" className="static h-10 w-10 translate-y-0 border-foreground/25 text-foreground" />
              <CarouselNext title="Next photographs" className="static h-10 w-10 translate-y-0 border-foreground/25 text-foreground" />
            </div>
          </div>
          <CarouselContent className="mt-7 cursor-grab touch-pan-y active:cursor-grabbing">
            {photos.map((photo, index) => (
              <CarouselItem key={photo.src} className="basis-[86%] sm:basis-[46%] lg:basis-[40%]">
                <figure>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => onOpen(photos, index)}
                    aria-label={`Open photo: ${photo.caption ?? photo.label ?? photo.alt}`}
                    className="block h-auto w-full overflow-hidden rounded-none p-0 hover:bg-transparent"
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" draggable={false} className="aspect-[4/3] w-full object-cover" />
                  </Button>
                  <figcaption className="mt-3 text-sm font-medium text-foreground">{photo.caption ?? photo.label}</figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
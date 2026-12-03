import { useEffect, useState } from "react";
import { Maximize2 } from "lucide-react";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi,
} from "@/components/ui/carousel";
import type { InternshipPhoto } from "./internshipData";

interface FeatureCarouselProps {
  label: string;
  photos: InternshipPhoto[];
  onOpen: (photos: InternshipPhoto[], index: number) => void;
}

const arrowClass =
  "top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full border-0 bg-white text-bsd-gray shadow-lg hover:bg-bsd-orange hover:text-white disabled:opacity-40 md:h-12 md:w-12";

/** One large photograph at a time, with side arrows, swipe/drag and a caption overlay. */
export function FeatureCarousel({ label, photos, onOpen }: FeatureCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Carousel
      aria-label={label}
      setApi={setApi}
      opts={{ align: "center", loop: true, duration: reducedMotion ? 0 : 30 }}
      className="relative"
    >
      <div className="overflow-hidden rounded-2xl md:rounded-3xl">
        <CarouselContent className="ml-0 cursor-grab touch-pan-y active:cursor-grabbing">
          {photos.map((photo, index) => (
            <CarouselItem key={photo.src} className="pl-0">
              <figure className="relative">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  draggable={false}
                  className="aspect-[4/5] w-full object-cover sm:aspect-[3/2] lg:aspect-[16/9] lg:max-h-[80vh]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pb-12 pt-24 text-white md:px-12 md:pb-14">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bsd-orange">
                    {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold md:text-4xl">{photo.caption}</p>
                  {photo.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
                      {photo.description}
                    </p>
                  )}
                </figcaption>
                <button
                  type="button"
                  onClick={() => onOpen(photos, index)}
                  aria-label={`Expand photo: ${photo.caption ?? photo.alt}`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-bsd-orange"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>

      <CarouselPrevious title="Previous photograph" className={`${arrowClass} left-3 md:left-5`} />
      <CarouselNext title="Next photograph" className={`${arrowClass} right-3 md:right-5`} />

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => api?.scrollTo(index)}
            aria-label={`Go to photograph ${index + 1}`}
            aria-current={index === current}
            className={`h-2 rounded-full transition-all ${
              index === current ? "w-8 bg-bsd-orange" : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </Carousel>
  );
}

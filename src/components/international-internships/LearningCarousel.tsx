import { useEffect, useState } from "react";
import { ImageIcon } from "lucide-react";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";
import type { LearningExperience } from "./internshipData";

interface LearningCarouselProps {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: LearningExperience[];
}

const arrowClass =
  "static h-11 w-11 translate-y-0 rounded-full border-bsd-gray/25 bg-white text-bsd-gray hover:bg-bsd-orange hover:text-white";

/** One large slide at a time with a partial preview of the next; each slide carries a category label and title. */
export function LearningCarousel({ id, eyebrow, title, intro, items }: LearningCarouselProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 overflow-hidden bg-bsd-light-gray py-14 md:py-20">
      <div className="container mx-auto px-6 md:px-8">
        <Carousel aria-label={title} opts={{ align: "start", duration: reducedMotion ? 0 : 30 }}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bsd-orange">{eyebrow}</p>
              <h2 id={`${id}-heading`} className="mt-3 font-display text-3xl font-bold leading-tight text-bsd-gray md:text-5xl">{title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/75">{intro}</p>
            </div>
            <div className="flex shrink-0 gap-3">
              <CarouselPrevious title="Previous experience" className={arrowClass} />
              <CarouselNext title="Next experience" className={arrowClass} />
            </div>
          </div>

          <CarouselContent className="mt-9 cursor-grab touch-pan-y active:cursor-grabbing">
            {items.map((item, index) => (
              <CarouselItem key={item.title} className="basis-[88%] md:basis-[80%] lg:basis-[72%]">
                <figure>
                  <div className="overflow-hidden rounded-2xl md:rounded-3xl">
                    {item.photo ? (
                      <img
                        src={item.photo.src}
                        alt={item.photo.alt}
                        loading="lazy"
                        draggable={false}
                        className="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-bsd-gray text-white/70 md:aspect-[16/9]">
                        <ImageIcon className="h-8 w-8 text-bsd-orange" aria-hidden="true" />
                        <p className="text-sm">
                          {item.category === "Special Feature" ? "Footage coming soon" : "Photograph coming soon"}
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-5">
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
                      <span className="rounded-full bg-bsd-orange px-3 py-1 text-white">{item.category}</span>
                      <span className="text-bsd-gray/60">
                        {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                      </span>
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold text-bsd-gray md:text-3xl">{item.title}</h3>
                    {item.description && (
                      <p className="mt-2 max-w-2xl leading-relaxed text-foreground/75">{item.description}</p>
                    )}
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

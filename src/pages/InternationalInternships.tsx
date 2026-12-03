import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Briefcase, Camera, Check, FolderOpen, Hammer, MapPin, Users } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { AnimatedButton } from "@/components/ui-elements/AnimatedButton";
import { RevealSection } from "@/components/ui-elements/RevealSection";
import { EnquiryFormSection } from "@/components/home/EnquiryFormSection";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PhotoLightbox } from "@/components/international-internships/PhotoLightbox";
import {
  baliGallery,
  benefits,
  experiences,
  explorePhotos,
  formats,
  heroPhoto,
  highlightPhotos,
  learningPhotos,
  pageSections,
  type InternshipPhoto,
} from "@/components/international-internships/internshipData";

const experienceIcons = [Briefcase, Users, Hammer, MapPin, FolderOpen];

const SectionHeading: React.FC<{
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
}> = ({ eyebrow, title, intro, light }) => (
  <div className="max-w-3xl">
    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bsd-orange">{eyebrow}</p>
    <h2
      className={`mt-3 font-display text-3xl font-bold leading-tight md:text-5xl ${
        light ? "text-white" : "text-bsd-gray"
      }`}
    >
      {title}
    </h2>
    {intro && (
      <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/80" : "text-foreground/75"}`}>
        {intro}
      </p>
    )}
  </div>
);

const InternationalInternships: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ photos: InternshipPhoto[]; index: number } | null>(null);
  const open = (photos: InternshipPhoto[], index: number) => setLightbox({ photos, index });

  return (
    <>
      <Helmet>
        <title>International Internships | Bangalore School of Design & Technology</title>
        <meta
          name="description"
          content="BSDT International Internships: 10-week and 16-week studio internships abroad with expert interactions, workshops, site visits and portfolio development, including the first Bali International Internship."
        />
      </Helmet>

      <Navbar />

      <main>
        {/* Hero */}
        <section className="overflow-hidden bg-white pt-28 pb-10 md:pb-14">
          <div className="container mx-auto px-6 md:px-8">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <RevealSection className="lg:col-span-5">
                <Badge variant="bsdOrange">BSDT ADVANTAGE</Badge>
                <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-bsd-gray md:text-6xl lg:text-7xl">
                  International <span className="text-bsd-orange">Internships</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75">
                  Step out of the classroom and into design studios abroad. BSDT's International
                  Internship places students in real working environments, learning from practising
                  designers in a new culture.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <AnimatedButton asChild>
                    <a href="#enquiry-form" className="hover:no-underline">Enquire Now</a>
                  </AnimatedButton>
                  <a
                    href="#bali"
                    className="inline-flex items-center rounded-md border border-bsd-gray px-5 py-2 text-sm font-medium text-bsd-gray transition-colors hover:bg-bsd-gray hover:text-white"
                  >
                    See the Bali Internship
                  </a>
                </div>
              </RevealSection>
              <RevealSection className="lg:col-span-7">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  className="aspect-[3/2] w-full object-cover"
                />
              </RevealSection>
            </div>
          </div>
        </section>

        {/* Section navigation */}
        <nav
          aria-label="On this page"
          className="border-y border-bsd-gray/10 bg-white"
        >
          <div className="container mx-auto flex gap-6 overflow-x-auto px-6 py-3 md:px-8">
            {pageSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="whitespace-nowrap text-sm font-medium text-bsd-gray/70 transition-colors hover:text-bsd-orange"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Programme Overview */}
        <section id="overview" className="scroll-mt-28 bg-white py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <RevealSection className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Programme Overview"
                  title="Design experience without borders"
                  intro="The International Internship gives BSDT students the chance to live and work abroad as part of a design studio. Students take on real briefs, learn from practising professionals and experience how design responds to a different place, climate and culture — returning with new skills, confidence and work for their portfolio."
                />
              </RevealSection>
              <div className="lg:col-span-6 lg:col-start-7">
                <ol className="divide-y divide-bsd-gray/15 border-y border-bsd-gray/15">
                  {benefits.map((b, i) => (
                    <li key={b.title} className="flex gap-6 py-6">
                      <span className="font-display text-2xl font-bold text-bsd-orange">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-bsd-gray">{b.title}</h3>
                        <p className="mt-1 text-foreground/70">{b.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {formats.map((f, i) => (
                <RevealSection key={f.name} delay={i * 100}>
                  <article
                    className={`h-full p-8 md:p-10 ${
                      i === 0 ? "bg-bsd-light-gray text-bsd-gray" : "bg-bsd-gray text-white"
                    }`}
                  >
                    <p className="flex items-baseline gap-3">
                      <span className="font-display text-7xl font-bold leading-none text-bsd-orange">
                        {f.weeks}
                      </span>
                      <span className="text-sm font-semibold uppercase tracking-[0.2em]">Weeks</span>
                    </p>
                    <h3 className="mt-6 font-display text-2xl font-semibold">{f.name}</h3>
                    <p className={`mt-2 ${i === 0 ? "text-foreground/70" : "text-white/80"}`}>{f.summary}</p>
                    <ul className="mt-6 space-y-3">
                      {f.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-bsd-orange" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* What Students Experience */}
        <section id="experience" className="scroll-mt-28 bg-bsd-light-gray py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-8">
            <SectionHeading
              eyebrow="What Students Experience"
              title="Five ways you learn on the internship"
            />
            <div className="mt-12 grid gap-px bg-bsd-gray/15 sm:grid-cols-2 lg:grid-cols-5">
              {experiences.map((e, i) => {
                const Icon = experienceIcons[i];
                return (
                  <div key={e.title} className="bg-bsd-light-gray p-6 lg:p-7">
                    <Icon className="h-7 w-7 text-bsd-orange" />
                    <h3 className="mt-5 font-display text-lg font-semibold text-bsd-gray">{e.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/70">{e.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* First Bali International Internship */}
        <section id="bali" className="scroll-mt-28 bg-bsd-gray py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-8">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bsd-orange">
                  Featured Opportunity
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] text-white md:text-6xl">
                  The First Bali <span className="text-bsd-orange">International Internship</span>
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-white/80 lg:col-span-4">
                BSDT's first international internship took students to Bali — an island known for its
                craft traditions, tropical architecture and thriving design studios.
              </p>
            </div>

            <div className="mt-12 grid gap-3 md:grid-cols-3 md:grid-rows-2">
              {baliGallery.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => open(baliGallery, i)}
                  aria-label={`Open photo: ${photo.caption}`}
                  className={`group relative overflow-hidden ${
                    i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-3" : ""
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      i === 3 ? "aspect-[21/9]" : "aspect-[3/2]"
                    }`}
                  />
                  <span className="absolute bottom-0 left-0 bg-bsd-gray/85 px-4 py-2 text-sm font-medium text-white">
                    {photo.caption}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Internship Highlights */}
        <section id="highlights" className="scroll-mt-28 overflow-hidden bg-white py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-8">
            <Carousel opts={{ align: "start", loop: true }}>
              <div className="flex items-end justify-between gap-6">
                <SectionHeading eyebrow="Internship Highlights" title="Moments from the studio" />
                <div className="hidden shrink-0 gap-2 sm:flex">
                  <CarouselPrevious className="static translate-y-0 border-bsd-gray text-bsd-gray" />
                  <CarouselNext className="static translate-y-0 border-bsd-gray text-bsd-gray" />
                </div>
              </div>
              <CarouselContent className="mt-10">
                {highlightPhotos.map((photo, i) => (
                  <CarouselItem key={photo.src} className="basis-[85%] sm:basis-1/2 lg:basis-[40%]">
                    <button
                      type="button"
                      onClick={() => open(highlightPhotos, i)}
                      aria-label={`Open photo: ${photo.caption}`}
                      className="block w-full text-left"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <p className="mt-3 flex items-center gap-2 text-sm font-medium text-bsd-gray">
                        <Camera className="h-4 w-4 text-bsd-orange" />
                        {photo.caption}
                      </p>
                    </button>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </section>

        {/* Learning Beyond the Studio */}
        <section id="learning" className="scroll-mt-28 bg-bsd-light-gray py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-8">
            <SectionHeading
              eyebrow="Learning Beyond the Studio"
              title="The place becomes the classroom"
              intro="Alongside studio work, students take part in workshops, academic sessions, design explorations, site visits and cultural experiences."
            />
            <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-6">
              {learningPhotos.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => open(learningPhotos, i)}
                  aria-label={`Open photo: ${photo.label}`}
                  className={`group relative overflow-hidden ${
                    i < 2 ? "lg:col-span-3" : "lg:col-span-2"
                  } ${i === 4 ? "col-span-2" : ""}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-bsd-orange px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    {photo.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Explore the Experience */}
        <section id="explore" className="scroll-mt-28 bg-white py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-8">
            <SectionHeading eyebrow="Explore the Experience" title="Discover. Create. Belong." />
            <div className="mt-12 space-y-12 md:space-y-20">
              {explorePhotos.map((photo, i) => (
                <RevealSection key={photo.src}>
                  <figure className="grid items-center gap-6 md:grid-cols-12 md:gap-12">
                    <button
                      type="button"
                      onClick={() => open(explorePhotos, i)}
                      aria-label={`Open photo: ${photo.label}`}
                      className={`md:col-span-8 ${i % 2 === 1 ? "md:order-2" : ""}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="aspect-[3/2] w-full object-cover"
                      />
                    </button>
                    <figcaption className="md:col-span-4">
                      <span className="font-display text-sm font-bold text-bsd-orange">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-bold text-bsd-gray">{photo.label}</h3>
                      <p className="mt-3 leading-relaxed text-foreground/70">{photo.caption}</p>
                    </figcaption>
                  </figure>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        <EnquiryFormSection />
      </main>

      <Footer />

      <PhotoLightbox
        photos={lightbox?.photos ?? []}
        index={lightbox ? lightbox.index : null}
        onChange={(index) =>
          setLightbox((current) => (current && index !== null ? { ...current, index } : null))
        }
      />
    </>
  );
};

export default InternationalInternships;

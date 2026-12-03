import React, { useEffect, useState, useCallback, useRef } from 'react';
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import studioHero from "@/assets/advantage-studio.jpg";
import internshipsHero from "@/assets/advantage-international-internships.jpg";
import designIqHero from "@/assets/quiz/design-iq-hero.jpg";
import tutelrHero from "@/assets/tutelr-cyber-banner.jpeg";
import ugAdmissionsHero from "@/assets/ug-admissions-community-2027-28.jpg";

interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  overlay?: string;
  topScrim?: string;
}

export const HomeBannerCarousel: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const heroSlides: HeroSlide[] = [
    {
      image: ugAdmissionsHero,
      title: "UG Admissions 2027-28",
      subtitle: "Admissions Open",
      description: "Applications are now open for our undergraduate programs in design and technology. Explore the UG degrees, apply online, and join the 2027-28 batch at BSDT.",
      ctaLabel: "Explore UG Programs",
      ctaHref: "#programs-undergraduate",
      overlay: "bg-gradient-to-l from-black/75 via-black/45 to-transparent"
    },
    {
      image: "/lovable-uploads/0ae77c0c-8ef4-404c-abf0-bb90598dfbf4.png",
      title: "Hybrid Diploma Programs",
      subtitle: "Learn From Anywhere",
      description: "Industry-focused diploma programs designed for flexible learning and professional excellence.",
      ctaLabel: "Explore Programs",
      ctaHref: "#programs"
    },
    {
      image: "/lovable-uploads/e48b8c13-052e-4d80-ada8-db3eaf003d21.png",
      title: "Student Spotlight",
      subtitle: "Celebrating Creativity",
      description: "Explore exceptional student works across design disciplines. See how our students turn creative visions into stunning portfolios.",
      ctaLabel: "View Student Works",
      ctaHref: "/student-spotlight"
    },
    {
      image: designIqHero,
      title: "Test Your Design IQ",
      subtitle: "Interactive Quiz",
      description: "Think you know design? Take our quick 10-question quiz and discover your Design IQ score.",
      ctaLabel: "Take the Quiz",
      ctaHref: "/design-iq"
    },
    {
      image: studioHero,
      title: "Studio BSD",
      subtitle: "Real-World Design Experience",
      description: "A state-of-the-art professional design studio inside the campus — digital labs, innovation spaces, and industry-grade tools for hands-on creative exploration.",
      ctaLabel: "Explore Studio BSD",
      ctaHref: "/studio-bsd"
    },
    {
      image: internshipsHero,
      title: "International Internships",
      subtitle: "Global Exposure",
      description: "Hands-on internship opportunities with global studios and industry partners — international exposure, professional networks, and real-world project experience.",
      ctaLabel: "Discover Internships",
      ctaHref: "/international-internships"
    },
    {
      image: tutelrHero,
      title: "Cybersecurity / AI / Embedded Robotics",
      subtitle: "Tutelr",
      description: "Practical, project-based learning across digital security, intelligent systems, and embedded hardware — built with Tutelr at BSDT.",
      ctaLabel: "Know More",
      ctaHref: "https://www.tutelr.org/home",
      overlay: "bg-gradient-to-l from-black/45 via-black/15 to-transparent",
      topScrim: "bg-gradient-to-b from-background via-background/75 to-transparent"
    }
  ];

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
  }, [heroSlides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    startAutoPlay();
  };

  const goToPrevious = () => {
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
    startAutoPlay();
  };

  const goToNext = () => {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    startAutoPlay();
  };

  useEffect(() => {
    setIsLoaded(true);
    startAutoPlay();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startAutoPlay]);

  const currentSlideData = heroSlides[currentSlide];

  return (
    <section className="pb-8 md:pb-10 lg:pb-12">
      <div className="relative w-full overflow-hidden h-[420px] md:h-[460px] lg:h-[480px] shadow-lg">
      {/* Background Images */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            index === currentSlide ? "opacity-100" : "opacity-0"
          )}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Dark overlay for better text readability */}
          <div className={cn("absolute inset-0", slide.overlay ?? "bg-gradient-to-r from-black/70 via-black/40 to-transparent")} />
          {/* Light scrim behind the top menu when a slide is dark */}
          {slide.topScrim && <div className={cn("absolute inset-x-0 top-0 h-32 pointer-events-none", slide.topScrim)} />}
        </div>
      ))}

      {/* Content Overlay - Right Side */}
      <div className="absolute inset-0 flex items-center pt-16">
        <div className="container mx-auto px-6 md:px-8">
          <div className="flex justify-end">
            <div
              className={cn(
                "max-w-xl bg-black/40 backdrop-blur-sm p-6 md:p-8 lg:p-10 border border-white/10 transition-all duration-700",
                isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              )}
            >
              <span className="inline-block px-3 py-1 bg-bsd-orange text-white text-xs font-medium rounded-full mb-3">
                {currentSlideData.subtitle}
              </span>

              <h2 className="font-display font-bold text-white leading-tight mb-3">
                <span className="text-2xl md:text-3xl lg:text-4xl whitespace-pre-line">
                  {currentSlideData.title}
                </span>
              </h2>

              <p className="text-base md:text-lg text-white/80 mb-5">
                {currentSlideData.description}
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  size="default"
                  variant="outline"
                  className="border-2 border-[#f5f5f0] bg-[#f5f5f0] text-black hover:bg-white hover:border-white transition-all duration-300 font-semibold px-6"
                  onClick={() => {
                    window.open("https://apply.bsd.edu.in/", "_blank", "noopener noreferrer");
                  }}
                >
                  APPLY NOW
                </Button>
                <Button
                  size="default"
                  className="bg-bsd-orange hover:bg-bsd-orange/90 text-white font-semibold px-6"
                  onClick={() => {
                    if (currentSlideData.ctaHref.startsWith("#programs")) {
                      const tab = currentSlideData.ctaHref.includes("undergraduate") ? "undergraduate" : "diploma";
                      const section = document.getElementById('programs');
                      const tabTrigger = document.querySelector(`[data-value="${tab}"]`) as HTMLElement | null;
                      if (tabTrigger) {
                        // Radix tabs react to mousedown, so dispatch it before the plain click.
                        tabTrigger.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0 }));
                        tabTrigger.click();
                      }
                      if (section) {
                        window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
                      }
                      return;
                    }
                    if (/^https?:\/\//.test(currentSlideData.ctaHref)) {
                      window.open(currentSlideData.ctaHref, "_blank", "noopener noreferrer");
                      return;
                    }
                    window.location.href = currentSlideData.ctaHref;
                  }}
                >
                  {currentSlideData.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              index === currentSlide ? "bg-bsd-orange w-8" : "bg-white/50 hover:bg-white/80"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      </div>
    </section>
  );
};

import baliGroup from "@/assets/international-internships/bali-group.jpg.asset.json";
import baliStudio from "@/assets/international-internships/bali-studio.jpg.asset.json";
import baliTerraces from "@/assets/international-internships/bali-terraces.jpg.asset.json";
import baliMentor from "@/assets/international-internships/bali-mentor.jpg.asset.json";
import hlPresentation from "@/assets/international-internships/hl-presentation.jpg.asset.json";
import hlModel from "@/assets/international-internships/hl-model.jpg.asset.json";
import hlSite from "@/assets/international-internships/hl-site.jpg.asset.json";
import hlBrainstorm from "@/assets/international-internships/hl-brainstorm.jpg.asset.json";
import hlRender from "@/assets/international-internships/hl-render.jpg.asset.json";
import lbWorkshop from "@/assets/international-internships/lb-workshop.jpg.asset.json";
import lbSession from "@/assets/international-internships/lb-session.jpg.asset.json";
import lbMaterials from "@/assets/international-internships/lb-materials.jpg.asset.json";
import lbTemple from "@/assets/international-internships/lb-temple.jpg.asset.json";
import lbCulture from "@/assets/international-internships/lb-culture.jpg.asset.json";
import exStreet from "@/assets/international-internships/ex-street.jpg.asset.json";
import exReview from "@/assets/international-internships/ex-review.jpg.asset.json";
import exSunset from "@/assets/international-internships/ex-sunset.jpg.asset.json";

export interface InternshipPhoto {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
}

export const heroPhoto: InternshipPhoto = {
  src: baliGroup.url,
  alt: "Design students together outside a bamboo building in Bali",
};

export const pageSections = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "bali", label: "Bali" },
  { id: "highlights", label: "Highlights" },
  { id: "learning", label: "Learning" },
  { id: "explore", label: "Explore" },
];

export const benefits = [
  {
    title: "Global exposure",
    text: "Work inside an international design studio and see how projects are run in another culture and climate.",
  },
  {
    title: "Real project experience",
    text: "Contribute to live briefs alongside practising designers, from first sketch to client-ready output.",
  },
  {
    title: "A stronger portfolio",
    text: "Return with documented international work that sets your portfolio apart.",
  },
  {
    title: "Professional networks",
    text: "Build lasting connections with mentors, studios and peers beyond India.",
  },
];

export const formats = [
  {
    weeks: "10",
    name: "10-Week Format",
    summary: "A focused international placement for students who want concentrated studio exposure.",
    points: [
      "Guided studio internship with mentor reviews",
      "Workshops, expert sessions and site visits",
      "A documented project for your portfolio",
    ],
  },
  {
    weeks: "16",
    name: "16-Week Format",
    summary: "An extended immersion with more time in the studio and deeper involvement in projects.",
    points: [
      "Longer studio internship across project stages",
      "More workshops, site visits and design explorations",
      "A fuller body of international work for your portfolio",
    ],
  },
];

export const experiences = [
  {
    title: "Studio Internships",
    text: "Join a working design studio and take on real responsibilities within its project teams.",
  },
  {
    title: "Expert Interactions",
    text: "Learn directly from architects, designers and makers through talks, reviews and one-to-one feedback.",
  },
  {
    title: "Workshops",
    text: "Get hands-on with local materials, craft techniques and building methods.",
  },
  {
    title: "Site Visits",
    text: "Study built projects, landmarks and work-in-progress sites to see design at full scale.",
  },
  {
    title: "Portfolio Development",
    text: "Document your process and shape your internship work into portfolio-ready projects.",
  },
];

export const baliGallery: InternshipPhoto[] = [
  { src: baliGroup.url, alt: "Students outside a bamboo building in Bali", caption: "Arriving in Bali" },
  { src: baliStudio.url, alt: "Interns working in an open-air design studio", caption: "Days in the studio" },
  { src: baliMentor.url, alt: "A mentor explaining a scale model to interns", caption: "Learning from mentors" },
  { src: baliTerraces.url, alt: "Students sketching beside rice terraces", caption: "Sketching on location" },
];

export const highlightPhotos: InternshipPhoto[] = [
  { src: hlPresentation.url, alt: "An intern presenting design boards to a studio team", caption: "Presenting to the studio" },
  { src: hlModel.url, alt: "Hands building a bamboo scale model", caption: "Model making" },
  { src: hlSite.url, alt: "Interns taking measurements on a project site", caption: "On site" },
  { src: hlBrainstorm.url, alt: "Interns brainstorming at a wall of sketches and notes", caption: "Ideas in progress" },
  { src: hlRender.url, alt: "An intern working on a 3D interior rendering", caption: "Design development" },
];

export const learningPhotos: InternshipPhoto[] = [
  { src: lbWorkshop.url, alt: "An artisan teaching bamboo weaving to students", label: "Workshops" },
  { src: lbSession.url, alt: "An academic session in an open pavilion", label: "Academic Sessions" },
  { src: lbMaterials.url, alt: "Students exploring natural material samples", label: "Design Explorations" },
  { src: lbTemple.url, alt: "Students sketching a traditional temple gateway", label: "Site Visits" },
  { src: lbCulture.url, alt: "Students learning a traditional craft with local hosts", label: "Cultural Experiences" },
];

export const explorePhotos: InternshipPhoto[] = [
  {
    src: exStreet.url,
    alt: "Students walking through a street lined with craft shops",
    label: "Discover",
    caption: "Every day begins with something new to observe — streets, crafts, materials and ways of living that feed back into the work.",
  },
  {
    src: exReview.url,
    alt: "An intern sharing a printed portfolio with designers",
    label: "Create",
    caption: "Studio work builds towards reviews with practising designers, where ideas are tested, refined and presented.",
  },
  {
    src: exSunset.url,
    alt: "Students sitting together on a beach at sunset",
    label: "Belong",
    caption: "Living and working together abroad builds confidence, independence and friendships that last well beyond the internship.",
  },
];

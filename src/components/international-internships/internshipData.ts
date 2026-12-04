import baliCohort from "@/assets/international-internships/bali-first-cohort.jpg.asset.json";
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
import exReview from "@/assets/international-internships/ex-review.jpg.asset.json";

export interface InternshipPhoto {
  src: string;
  alt: string;
  caption?: string;
  description?: string;
  label?: string;
}

/** Images used in more than one place: source and base alt text are defined once, each placement adds its own caption. */
const shared = {
  cohort: { src: baliCohort.url, alt: "BSDT's first Bali internship group standing together beneath a woven bamboo roof" },
  studio: { src: baliStudio.url, alt: "Interns working in an open-air design studio" },
  mentor: { src: baliMentor.url, alt: "A mentor explaining a scale model to interns" },
} satisfies Record<string, InternshipPhoto>;

export const heroPhoto: InternshipPhoto = shared.cohort;

export const pageSections = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "bali", label: "Bali" },
  { id: "learning", label: "Learning Beyond the Studio" },
  { id: "highlights", label: "Highlights" },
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
  { ...shared.cohort, caption: "Discovering New Places", description: "The first BSDT cohort begins its international internship on the island." },
  { ...shared.studio, caption: "Students Engaging", description: "Working alongside practising designers on live studio briefs." },
  { ...shared.mentor, caption: "Learning with Mentors", description: "Reviews and one-to-one guidance from studio mentors." },
  { src: baliTerraces.url, alt: "Students sketching beside rice terraces", caption: "Exploring the Landscape", description: "Observing and drawing Bali's landscape first-hand." },
];

export const highlightPhotos: InternshipPhoto[] = [
  { src: hlPresentation.url, alt: "An intern presenting design boards to a studio team", caption: "Presenting to the studio" },
  { src: hlBrainstorm.url, alt: "Interns brainstorming at a wall of sketches and notes", caption: "Ideas in progress" },
  { src: hlRender.url, alt: "An intern working on a 3D interior rendering", caption: "Design development" },
  { ...shared.studio, caption: "Inside the workplace" },
  { ...shared.mentor, caption: "Mentor conversations" },
  { src: exReview.url, alt: "An intern sharing a printed portfolio with designers", caption: "Portfolio reviews" },
];

export const learningPhotos: InternshipPhoto[] = [
  { src: lbWorkshop.url, alt: "An artisan teaching bamboo weaving to students", caption: "Hands-on workshops" },
  { src: lbSession.url, alt: "An academic session in an open pavilion", caption: "Academic sessions" },
  { src: lbMaterials.url, alt: "Students exploring natural material samples", caption: "Material exploration" },
  { src: hlModel.url, alt: "Hands building a bamboo scale model", caption: "Hands-on model making" },
  { src: hlSite.url, alt: "Interns taking measurements on a project site", caption: "Educational site visits" },
];

export const internshipHighlightPhotos: InternshipPhoto[] = [...highlightPhotos, ...learningPhotos];

export type LearningCategory = "Site Visit" | "Guest Talk" | "Special Feature";

export interface LearningExperience {
  title: string;
  category: LearningCategory;
  /** Real programme photograph; leave unset until one is supplied. */
  photo?: InternshipPhoto;
  /** Only supplied wording; never invented. */
  description?: string;
}

/** Saturday learning experiences from the first Bali International Internship, in programme order. */
export const learningExperiences: LearningExperience[] = [
  { title: "Byrd House & Sundari Sanur", category: "Site Visit" },
  { title: "Climate Responsive Design with Rakesh", category: "Guest Talk" },
  { title: "Nuanu & Lokale Pererenan", category: "Site Visit" },
  { title: "JIA Curated", category: "Site Visit" },
  { title: "Tegenungan & Bamboo Village", category: "Site Visit" },
  { title: "Disaster Resistant Architecture", category: "Guest Talk" },
  { title: "Puputan & Museum Le Mayur", category: "Site Visit" },
  { title: "Maket Making", category: "Guest Talk" },
  { title: "Interview Footage", category: "Special Feature" },
  { title: "Pengelipuran, Tampak Siring & Bamboo Artisan", category: "Site Visit" },
];

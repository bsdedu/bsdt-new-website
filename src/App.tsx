import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom"; // Updated import
import { HelmetProvider, Helmet } from "react-helmet-async";
import { FloatingEnquiryForm } from "./components/ui-elements/FloatingEnquiryForm";
import { FloatingCallCTA } from "./components/ui-elements/FloatingCallCTA";
import { FloatingWhatsAppCTA } from "./components/ui-elements/FloatingWhatsAppCTA";
import { FloatingScrollToTop } from "./components/ui-elements/FloatingScrollToTop";
import { QuizPopup } from "./components/ui-elements/QuizPopup";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AboutBSDT from "./pages/AboutBSDT";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import LeadershipGovernance from "./pages/LeadershipGovernance";
import ProgramInteriorDesign from "./pages/ProgramInteriorDesign";
import ProgramFashionDesign from "./pages/ProgramFashionDesign";

import ProgramGraphicDesign from "./pages/ProgramGraphicDesign";
import ProgramAnimationGameDesign from "./pages/ProgramAnimationGameDesign";
import ProgramBCA from "./pages/ProgramBCA";
import ProgramBScCS from "./pages/ProgramBScCS";
import ProgramInteriorSpatialDesign from "./pages/ProgramInteriorSpatialDesign";
import DiplomaProgramGraphicUIUX from "./pages/diploma/DiplomaProgramGraphicUIUX";
import DiplomaProgramInteriorDesign from "./pages/diploma/DiplomaProgramInteriorDesign";
import DiplomaProgramHCIUIUX from "./pages/diploma/DiplomaProgramHCIUIUX";
import DiplomaProgramLandscapeDesign from "./pages/diploma/DiplomaProgramLandscapeDesign";
import DiplomaProgramSustainableCircularDesign from "./pages/diploma/DiplomaProgramSustainableCircularDesign";
import DiplomaProgramAIServiceDesign from "./pages/diploma/DiplomaProgramAIServiceDesign";
import DiplomaProgramFashionDesign from "./pages/diploma/DiplomaProgramFashionDesign";
import DiplomaProgramMasterInteriorDesign from "./pages/diploma/DiplomaProgramMasterInteriorDesign";
import DiplomaProgramGenerativeAIDesign from "./pages/diploma/DiplomaProgramGenerativeAIDesign";
import DiplomaProgramIntegratedConstructionMgmt from "./pages/diploma/DiplomaProgramIntegratedConstructionMgmt";
import ApplicationProcess from "./pages/admissions/ApplicationProcess";
import FeesScholarships from "./pages/admissions/FeesScholarships";
import ScheduleVisit from "./pages/admissions/ScheduleVisit";
import Faculty from "./pages/admissions/Faculty";
import StudioBSD from "./pages/admissions/StudioBSD";
import BeyondCurriculum from "./pages/admissions/BeyondCurriculum";
import InternationalInternships from "./pages/InternationalInternships";
import FAQs from "./pages/admissions/FAQs";
import PlacementReport from "./pages/PlacementReport";
import HostelTransport from "./pages/campus-life/HostelTransport";
import StudentClubs from "./pages/campus-life/StudentClubs";
import StudentSpotlight from "./pages/campus-life/StudentSpotlight";
import EventsActivities from "./pages/EventsActivities";
import StudentExperience from "./pages/StudentExperience";
import AlumniStories from "./pages/campus-life/AlumniStories";
import FutureSchool from "./pages/FutureSchool";
import OpenDay from "./pages/OpenDay";
import Designuru2025 from "./pages/Designuru2025";
import SportsDay from "./pages/SportsDay";
import EndSemJury from "./pages/EndSemJury";
import SkillEnhancingElectives from "./pages/SkillEnhancingElectives";
import Careers from "./pages/Careers";
import DesignIQQuiz from "./pages/DesignIQQuiz";
// Course Imports - 3 Week Programs
import GenerativeAICreativePrototyping from "./pages/courses/GenerativeAICreativePrototyping";
import VRARPrototyping from "./pages/courses/VRARPrototyping";
import ParametricDesign from "./pages/courses/ParametricDesign";
import MotionDesignEssentials from "./pages/courses/MotionDesignEssentials";
import UXResearchSprint from "./pages/courses/UXResearchSprint";
// Course Imports - 6 Week Programs
import BIMInteriorsSmallProjects from "./pages/courses/BIMInteriorsSmallProjects";
import UIDesignSystemsFigma from "./pages/courses/UIDesignSystemsFigma";
import ThreeDCharacterModeling from "./pages/courses/3DCharacterModeling";
import BrandIdentityPackaging from "./pages/courses/BrandIdentityPackaging";
import DigitalFashionTechPacks from "./pages/courses/DigitalFashionTechPacks";
import AppliedAIDesignAutomation from "./pages/courses/AppliedAIDesignAutomation";
import { useEffect } from "react";
import Contact from "./pages/Contact";
import Tutelr from "./pages/Tutelr";
import { FullStackGenAI, SoftwareTestingQE } from "./pages/CertificatePrograms";
import DomainStatus from "./pages/DomainStatus";
import {
  EthicalHackingRedTeaming,
  CloudSecurityDevSecOps,
  DigitalForensicsIncidentResponse,
  SocBlueTeaming,
  GrcControls,
} from "./pages/TutelrPrograms";

const queryClient = new QueryClient();

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  try {
    return (
      <QueryClientProvider client={queryClient}>
        <HelmetProvider>
          <Helmet>
            {/* Slick Carousel */}
            <script src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.js"></script>
          </Helmet>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<AboutBSDT />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/leadership" element={<LeadershipGovernance />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/academics/bsc-interior-design" element={<ProgramInteriorDesign />} />
                <Route path="/academics/bsc-fashion-design" element={<ProgramFashionDesign />} />
                <Route path="/academics/bva-graphic-design" element={<ProgramGraphicDesign />} />
                <Route path="/bva-animation-and-multimedia-game-design" element={<ProgramAnimationGameDesign />} />
                <Route path="/academics/b-computer-application-ui-ux" element={<ProgramBCA />} />
                <Route path="/academics/bca-data-analytics-cyber-security" element={<ProgramBScCS />} />
                <Route path="/academics/bva-interior-spatial-design" element={<ProgramInteriorSpatialDesign />} />
                <Route path="/placement-report" element={<PlacementReport />} />
                <Route path="/academics/skill-enhancing-electives" element={<SkillEnhancingElectives />} />
                {/* Diploma Program Routes */}
                <Route
                  path="/academics/professional-diploma-graphics-design-ui-ux"
                  element={<DiplomaProgramGraphicUIUX />}
                />
                <Route
                  path="/academics/professional-diploma-in-interior-design"
                  element={<DiplomaProgramInteriorDesign />}
                />
                <Route path="/programs/diploma-hci-uiux" element={<DiplomaProgramHCIUIUX />} />
                <Route path="/academics/diploma-in-hci-for-ui-ux" element={<DiplomaProgramHCIUIUX />} />
                <Route
                  path="/academics/post-graduate-diploma-in-landscape-design"
                  element={<DiplomaProgramLandscapeDesign />}
                />
                <Route
                  path="/academics/professional-diploma-sustainable-circular-design"
                  element={<DiplomaProgramSustainableCircularDesign />}
                />
                <Route
                  path="/academics/professional-diploma-ai-service-design"
                  element={<DiplomaProgramAIServiceDesign />}
                />
                <Route
                  path="/academics/professional-diploma-fashion-design"
                  element={<DiplomaProgramFashionDesign />}
                />
                <Route
                  path="/academics/master-diploma-in-interior-design"
                  element={<DiplomaProgramMasterInteriorDesign />}
                />
                <Route
                  path="/academics/professional-diploma-generative-ai-design-practice"
                  element={<DiplomaProgramGenerativeAIDesign />}
                />
                <Route
                  path="/academics/professional-diploma-interior-construction-project-management"
                  element={<DiplomaProgramIntegratedConstructionMgmt />}
                />
                <Route
                  path="/academics/post-graduate-diploma-integrated-construction-management"
                  element={<Navigate to="/academics/professional-diploma-interior-construction-project-management" replace />}
                />

                {/* Admissions Routes */}
                {/* Backwards-compatible redirect (legacy URL) */}
                <Route path="/admissions/studio-bsd" element={<Navigate to="/studio-bsd" replace />} />
                <Route path="/admissions/studio-bsd/*" element={<Navigate to="/studio-bsd" replace />} />
                <Route path="/admissions/application-process" element={<ApplicationProcess />} />
                <Route path="/admissions/fees-scholarships" element={<FeesScholarships />} />
                <Route path="/plan-a-visit" element={<ScheduleVisit />} />
                <Route path="/faculty" element={<Faculty />} />
                <Route path="/studio-bsd" element={<StudioBSD />} />
                <Route path="/we-go-beyond-curriculum" element={<BeyondCurriculum />} />
                <Route path="/international-internships" element={<InternationalInternships />} />
                <Route path="/request-information" element={<FAQs />} />
                <Route
                  path="/design-studio-2"
                  element={<Navigate to="/we-go-beyond-curriculum?from=design-studio-2" replace />}
                />{" "}
                {/* Updated route */}
                <Route
                  path="/workshops"
                  element={<Navigate to="/we-go-beyond-curriculum?from=workshops" replace />}
                />{" "}
                {/* New route */}
                <Route
                  path="/guest-lectures"
                  element={<Navigate to="/we-go-beyond-curriculum?from=guest-lectures" replace />}
                />{" "}
                {/* New route */}
                <Route
                  path="/off-campus-learning"
                  element={<Navigate to="/we-go-beyond-curriculum?from=off-campus-learning" replace />}
                />{" "}
                {/* New route */}
                <Route
                  path="/site-visits"
                  element={<Navigate to="/we-go-beyond-curriculum?from=site-visits" replace />}
                />{" "}
                {/* New route */}
                {/* Campus Life Routes */}
                <Route path="/housing-transport" element={<HostelTransport />} />
                <Route path="/student-clubs" element={<StudentClubs />} />
                <Route path="/student-spotlight" element={<StudentSpotlight />} />
                <Route path="/campus-life/events-activities" element={<EventsActivities />} />
                <Route path="/student-experience" element={<StudentExperience />} />
                <Route path="/alumni-stories" element={<AlumniStories />} />
                {/* Future School Route */}
                <Route path="/future-school" element={<FutureSchool />} />
                <Route path="/open-day" element={<OpenDay />} />
                <Route path="/designuru-2025" element={<Designuru2025 />} />
                <Route path="/sports-day" element={<SportsDay />} />
                <Route path="/end-sem-jury" element={<EndSemJury />} />
                {/* Course Routes - 3 Week Programs */}
                <Route
                  path="/courses/generative-ai-creative-prototyping"
                  element={<GenerativeAICreativePrototyping />}
                />
                <Route path="/courses/vr-ar-prototyping" element={<VRARPrototyping />} />
                <Route path="/courses/parametric-design" element={<ParametricDesign />} />
                <Route path="/courses/motion-design-essentials" element={<MotionDesignEssentials />} />
                <Route path="/courses/ux-research-sprint" element={<UXResearchSprint />} />
                {/* Course Routes - 6 Week Programs */}
                <Route path="/courses/bim-interiors-small-projects" element={<BIMInteriorsSmallProjects />} />
                <Route path="/courses/ui-design-systems-figma" element={<UIDesignSystemsFigma />} />
                <Route path="/courses/3d-character-modeling" element={<ThreeDCharacterModeling />} />
                <Route path="/courses/brand-identity-packaging" element={<BrandIdentityPackaging />} />
                <Route path="/courses/digital-fashion-tech-packs" element={<DigitalFashionTechPacks />} />
                <Route path="/courses/applied-ai-design-automation" element={<AppliedAIDesignAutomation />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/design-iq" element={<DesignIQQuiz />} />
                <Route path="/tutelr" element={<Tutelr />} />
                <Route path="/certificate-programs/full-stack-gen-ai" element={<FullStackGenAI />} />
                <Route path="/certificate-programs/software-testing-qe" element={<SoftwareTestingQE />} />
                <Route path="/domain-status" element={<DomainStatus />} />
                <Route path="/tutelr/ethical-hacking-red-teaming" element={<EthicalHackingRedTeaming />} />
                <Route path="/tutelr/cloud-security-devsecops" element={<CloudSecurityDevSecOps />} />
                <Route path="/tutelr/digital-forensics-incident-response" element={<DigitalForensicsIncidentResponse />} />
                <Route path="/tutelr/soc-blue-teaming" element={<SocBlueTeaming />} />
                <Route path="/tutelr/grc-controls" element={<GrcControls />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <FloatingEnquiryForm />
              <QuizPopup />
              <FloatingCallCTA />
              <FloatingWhatsAppCTA />
              <FloatingScrollToTop />
            </BrowserRouter>
          </TooltipProvider>
        </HelmetProvider>
      </QueryClientProvider>
    );
  } catch {
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "red" }}>
        <h2>App Error</h2>
        <p>Something went wrong. Please refresh the page.</p>
      </div>
    );
  }
};

export default App;

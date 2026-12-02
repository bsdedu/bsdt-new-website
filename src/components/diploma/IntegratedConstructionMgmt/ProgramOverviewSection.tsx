import React from 'react';
import { RevealSection } from '@/components/ui-elements/RevealSection';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle } from 'lucide-react';
import { CurriculumTab } from './overview-tabs/CurriculumTab';
import { LearningOutcomesTab } from './overview-tabs/LearningOutcomesTab';
import { CareerPathsTab } from './overview-tabs/CareerPathsTab';
import { SoftwareToolsTab } from './overview-tabs/SoftwareToolsTab';

export const ProgramOverviewSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background to-background/95">
      <div className="container mx-auto px-6 md:px-8">
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="bsdOrange" className="mb-4">Program Overview</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-bsd-gray mb-6">
              Course Introduction
            </h2>
            <p className="text-lg text-foreground/70">
              The Post Graduate Diploma in Interior Construction &amp; Project Management (PGD in ICPM) is a practice-oriented programme designed to develop professionals who can understand, coordinate, manage, and deliver interior construction projects from drawings to completion. It focuses on the execution side of the interior industry — construction technology, materials, drawing interpretation, quantity estimation, BOQs, costing, procurement, scheduling, site management, contractor and vendor coordination, billing, quality control, safety, and project documentation.
            </p>

          </div>
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <RevealSection delay={100}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-bsd-gray">Program Highlights</h3>
              <div className="space-y-4">
                {[
                  'Complete interior project execution training from drawings to completion',
                  'Strong focus on the design-to-execution gap in the interior industry',
                  'Professional training in BOQ, quantity estimation, costing, billing and contracts',
                  '12 months (8 + 4) total — 8 academic months across 2 semesters, 1 month portfolio and career preparation, then a minimum 3-month industry internship included (3 days a week)'

                ].map((t) => (
                  <div key={t} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-bsd-orange mt-1 flex-shrink-0" />
                    <p className="text-foreground/80">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={200}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-bsd-gray">What You'll Learn</h3>
              <div className="space-y-4">
                {[
                  'Construction technology, materials and technical drawings',
                  'BOQ preparation, quantity estimation, costing and billing',
                  'Construction planning, scheduling, procurement and contracts',
                  'Site operations, quality control, safety and project documentation'
                ].map((t) => (

                  <div key={t} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-bsd-orange mt-1 flex-shrink-0" />
                    <p className="text-foreground/80">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>

        <RevealSection delay={300}>
          <Tabs defaultValue="curriculum" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="learning-outcomes">Learning Outcomes</TabsTrigger>
              <TabsTrigger value="career-paths">Career Paths</TabsTrigger>
              <TabsTrigger value="software">Software</TabsTrigger>
            </TabsList>
            <TabsContent value="curriculum" className="mt-8"><CurriculumTab /></TabsContent>
            <TabsContent value="learning-outcomes" className="mt-8"><LearningOutcomesTab /></TabsContent>
            <TabsContent value="career-paths" className="mt-8"><CareerPathsTab /></TabsContent>
            <TabsContent value="software" className="mt-8"><SoftwareToolsTab /></TabsContent>
          </Tabs>
        </RevealSection>
      </div>
    </section>
  );
};

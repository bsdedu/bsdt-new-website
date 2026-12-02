import { diplomaDurationLabel } from '../shared/programmeStructure';

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Monitor, Clock, Calendar, Award } from "lucide-react";
import { Link } from 'react-router-dom';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-bsd-light-gray to-white pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-bsd-gray">
              Professional / Post Graduate Diploma in<br />
              <span className="text-bsd-orange">Interior Design</span>
            </h1>
            
            <p className="text-lg text-foreground/80 max-w-xl">
              The Professional / Post Graduate Diploma in Interior Design is a 12-month (8 + 4), studio-based program designed to transform creative ideas into thoughtfully designed, execution-ready spaces.
              <br /><br />
              Across 2 semesters, students explore space planning, materials, lighting, digital design, detailing, costing, sustainability, AI, and project execution through hands-on residential and commercial design projects.
            </p>

            <div className="max-w-lg space-y-3 rounded-xl border border-bsd-orange/15 bg-white/90 px-6 py-5 shadow-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-bsd-orange mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-bsd-gray">{diplomaDurationLabel} Duration</span>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-bsd-orange mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-bsd-gray">Intakes: Aug, Nov, Feb &amp; May</span>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-bsd-orange mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-bsd-gray">Professional / Post Graduate Diploma Certificate Recognised by BSDT</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#enquiry-form">
                <Button size="lg" className="bg-bsd-orange hover:bg-bsd-orange/90 text-white">
                  Download Brochure
                </Button>
              </a>
              <a 
                href="https://apply.bsd.edu.in/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="border-bsd-orange text-bsd-orange hover:bg-bsd-orange/10">
                  Apply Now
                </Button>
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-bsd-orange/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-bsd-orange/10 rounded-full blur-3xl"></div>
            
            <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-bsd-orange/10">
              <div className="absolute top-0 right-0 w-24 h-24 bg-bsd-orange/10 rounded-bl-[100px]"></div>
              <div className="p-6">
                <div className="rounded-xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1474&q=80" 
                    alt="Interior Design Diploma" 
                    className="w-full h-[350px] object-cover"
                  />
                </div>
                
                <div className="flex justify-center -mt-6">
                  <div className="bg-white rounded-full p-2 shadow-md">
                    <div className="bg-bsd-orange/10 rounded-full p-3">
                      <Monitor className="w-8 h-8 text-bsd-orange" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

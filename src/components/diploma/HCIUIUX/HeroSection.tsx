import { diplomaDurationLabel } from '../shared/programmeStructure';

import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Monitor, Wifi, MapPin, Calendar, Clock, Award } from "lucide-react";
import { Link } from 'react-router-dom';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-bsd-light-gray to-white pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="bsdOrange" className="flex items-center gap-1.5">
                <Wifi className="w-3 h-3" /> Hybrid – Online & Offline
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1.5 border-bsd-orange/30 text-bsd-orange">
                <Clock className="w-3 h-3" /> {diplomaDurationLabel}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1.5 border-bsd-orange/30 text-bsd-orange">
                <Calendar className="w-3 h-3" /> Saturdays Only
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1.5 border-bsd-orange/30 text-bsd-orange">
                <Wifi className="w-3 h-3" /> Hybrid – Online & Offline
              </Badge>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-bsd-gray">
              Professional Diploma in<br />
              <span className="text-bsd-orange">HCI for UI/UX</span>
            </h1>
            
            <p className="text-lg text-foreground/80 max-w-xl">
              A focused 12-month (8 + 4) weekend program designed for working professionals and graduates. Delivered through a hybrid model combining online sessions with hands-on offline engagement at our Bangalore campus.
            </p>
            
            <div className="max-w-lg space-y-3 rounded-xl border border-bsd-orange/15 bg-white/90 px-6 py-5 shadow-sm">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-bsd-orange mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-bsd-gray">{diplomaDurationLabel} Duration (Saturday Classes)</span>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-bsd-orange mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-bsd-gray">Intakes: Jan &amp; Jul</span>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-bsd-orange mt-0.5 shrink-0" />
                <span className="text-sm font-medium text-bsd-gray">Professional Diploma Certificate Recognised by BSDT</span>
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
                    src="https://images.unsplash.com/photo-1587440871875-191322ee64b0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1474&q=80" 
                    alt="HCI for UI/UX Diploma" 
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

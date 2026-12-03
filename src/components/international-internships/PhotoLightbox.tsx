import React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { InternshipPhoto } from "./internshipData";

interface PhotoLightboxProps {
  photos: InternshipPhoto[];
  index: number | null;
  onChange: (index: number | null) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({ photos, index, onChange }) => {
  const photo = index === null ? null : photos[index];
  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + photos.length) % photos.length);
  };

  return (
    <Dialog open={photo !== null} onOpenChange={(open) => !open && onChange(null)}>
      <DialogContent
        className="max-w-5xl border-0 bg-black p-0 [&>button]:hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <DialogTitle className="sr-only">{photo?.alt ?? "Photo"}</DialogTitle>
        {photo && (
          <div className="relative">
            <img src={photo.src} alt={photo.alt} className="max-h-[85vh] w-full object-contain" />
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => onChange(null)}
              className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

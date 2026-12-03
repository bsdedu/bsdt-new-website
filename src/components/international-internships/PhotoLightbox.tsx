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
        className="max-w-5xl overflow-hidden rounded-2xl border-0 bg-black p-0 sm:rounded-2xl [&>button]:hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <DialogTitle className="sr-only">{photo?.alt ?? "Photo"}</DialogTitle>
        {photo && (
          <div className="relative">
            <img src={photo.src} alt={photo.alt} className="max-h-[85vh] w-full object-contain" />
            {(photo.caption || photo.label) && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-6 pb-5 pt-16 text-white">
                <p className="font-display text-lg font-semibold md:text-xl">{photo.caption ?? photo.label}</p>
                {photo.description && <p className="mt-1 text-sm text-white/85">{photo.description}</p>}
              </div>
            )}
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => onChange(null)}
              className="absolute right-3 top-3 rounded-full bg-white p-2 text-bsd-gray shadow-lg hover:bg-bsd-orange hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 text-bsd-gray shadow-lg hover:bg-bsd-orange hover:text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 text-bsd-gray shadow-lg hover:bg-bsd-orange hover:text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

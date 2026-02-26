import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Sticker } from "../constants";
import confetti from "canvas-confetti";
import { useEffect } from "react";

interface FullscreenViewProps {
  sticker: Sticker | null;
  onClose: () => void;
}

export function FullscreenView({ sticker, onClose }: FullscreenViewProps) {
  useEffect(() => {
    if (sticker) {
      // Trigger confetti when opened
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [sticker]);

  if (!sticker) return null;

  return (
    <AnimatePresence>
      {sticker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            layoutId={`card-${sticker.id}`}
            className="relative z-10 flex flex-col items-center bg-cream p-4 sm:p-6 rounded-3xl border-8 border-dark-grey shadow-[10px_10px_0px_0px_rgba(51,51,51,1)] w-full max-w-lg md:max-w-2xl mx-4"
            style={{ maxHeight: '90vh' }}
          >
            <button 
              onClick={onClose}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 bg-coral hover:bg-peach rounded-full border-4 border-dark-grey hover:scale-110 transition-all shadow-md z-20"
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8 text-cream" strokeWidth={3} />
            </button>

            <div className="w-full h-full flex flex-col items-center justify-between gap-4 overflow-y-auto no-scrollbar">
              <h2 className="text-sticker text-3xl sm:text-5xl tracking-wider text-center mt-2 shrink-0">
                ¡IMITA ESTO!
              </h2>
              
              {/* Image Container: constrained by height and width to ensure it fits without scrolling if possible */}
              <div className="relative shrink-0 aspect-square max-h-[65vh] sm:max-h-[70vh] w-auto max-w-full rounded-2xl overflow-hidden border-4 border-dark-grey bg-white shadow-lg mx-auto p-6 sm:p-8">
                 <img 
                  src={sticker.imageUrl} 
                  alt="Sticker to imitate"
                  className="w-full h-full object-contain"
                  style={{ imageRendering: 'crisp-edges' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="text-xl sm:text-2xl font-body font-bold text-dark-grey bg-lavender px-6 py-2 rounded-full border-4 border-dark-grey mb-2 shrink-0 shadow-md">
                Casilla {sticker.label}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

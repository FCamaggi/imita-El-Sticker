import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { Sticker } from "../constants";
import React from "react";
import { Check } from "lucide-react";

interface StickerCardProps {
  sticker: Sticker;
  onClick: (sticker: Sticker) => void;
}

export const StickerCard: React.FC<StickerCardProps> = ({ sticker, onClick }) => {
  return (
    <div className="relative w-full h-full">
      <motion.button
        layoutId={`card-${sticker.id}`}
        onClick={() => onClick(sticker)}
        className={cn(
          "group relative w-full h-full min-h-0 min-w-0 rounded-xl sm:rounded-2xl border-b-[3px] border-r-[3px] sm:border-b-4 sm:border-r-4 md:border-b-[5px] md:border-r-[5px] border-dark-grey transition-all active:border-b-0 active:border-r-0 active:translate-y-1 active:translate-x-1 flex items-center justify-center overflow-hidden shadow-lg",
          sticker.isRevealed 
            ? "bg-white cursor-default border-2 sm:border-[3px] md:border-4 border-dark-grey" 
            : "bg-pink-card hover:bg-lavender cursor-pointer border-t-2 border-l-2 sm:border-t-[3px] sm:border-l-[3px] md:border-t-4 md:border-l-4"
        )}
        style={{ containerType: 'size' }}
        whileHover={!sticker.isRevealed ? { scale: 1.05, rotate: Math.random() * 2 - 1 } : {}}
        whileTap={!sticker.isRevealed ? { scale: 0.95 } : {}}
      >
        {/* Background Pattern for Unrevealed */}
        {!sticker.isRevealed && (
          <div className="absolute inset-0 opacity-10" 
               style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '8px 8px' }} 
          />
        )}

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center p-1">
          {!sticker.isRevealed ? (
            <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
              {/* Use container query units or viewport units for robust scaling */}
              <span 
                className="font-display text-dark-grey drop-shadow-md tracking-wider leading-none text-center font-bold"
                style={{ fontSize: 'clamp(1.2rem, 3cqw, 4rem)' }}
              >
                {sticker.label}
              </span>
              <div className="mt-1 sm:mt-2 w-[40%] h-[5%] bg-dark-grey/30 rounded-full shadow-sm" />
            </div>
          ) : (
            <div className="relative w-full h-full bg-white">
              <motion.img 
                src={sticker.imageUrl} 
                alt="Revealed"
                className="h-full w-full object-contain rounded-lg p-1 opacity-90 group-hover:opacity-100 transition-opacity"
                style={{ imageRendering: 'crisp-edges' }}
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>

        {/* Decorative Elements */}
        {!sticker.isRevealed && (
          <>
            {/* Corner Fold */}
            <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[10px] border-l-transparent border-b-[10px] border-b-black/10 sm:border-l-[16px] sm:border-b-[16px] md:border-l-[20px] md:border-b-[20px]" />
            <div className="absolute bottom-0 right-0 w-0 h-0 border-t-[10px] border-t-transparent border-r-[10px] border-r-lavender sm:border-t-[16px] sm:border-r-[16px] md:border-t-[20px] md:border-r-[20px] drop-shadow-md" />
          </>
        )}
      </motion.button>

      {/* Check badge - OUTSIDE button, positioned OVER the border */}
      {sticker.isRevealed && (
        <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 md:-top-5 md:-right-5 z-30 pointer-events-none">
          <div className="bg-green-500 text-white rounded-full p-1.5 sm:p-2 md:p-2.5 shadow-lg transform rotate-12 border-2 sm:border-3 border-white">
            <Check className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" strokeWidth={4} />
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import { StickerCard } from './components/StickerCard';
import { FullscreenView } from './components/FullscreenView';
import { ConfirmModal } from './components/ConfirmModal';
import { Sticker } from './constants';
import { RotateCcw, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const { stickers, revealSticker, revealAll, resetGame, isLoaded } = useGameState();
  const [selectedSticker, setSelectedSticker] = useState<Sticker | null>(null);
  const [confirmAction, setConfirmAction] = useState<'reset' | 'reveal-all' | null>(null);

  const handleCardClick = (sticker: Sticker) => {
    // If it's already revealed, we can still show it again if desired, 
    // or maybe just do nothing. The prompt says "que se mantenga abierta esa casilla ya ocupada",
    // implying we can see it's used. Let's allow re-opening for fun, or maybe just new ones.
    // "luego salga que imagen o sticker estaba detrás de ese cuadradito" implies revealing.
    
    revealSticker(sticker.id);
    setSelectedSticker(sticker);
  };

  const handleCloseFullscreen = () => {
    setSelectedSticker(null);
  };

  const handleResetClick = () => {
    setConfirmAction('reset');
  };

  const handleRevealAllClick = () => {
    setConfirmAction('reveal-all');
  };

  const handleConfirm = () => {
    if (confirmAction === 'reset') {
      resetGame();
    } else if (confirmAction === 'reveal-all') {
      revealAll();
    }
    setConfirmAction(null);
  };

  const handleCancel = () => {
    setConfirmAction(null);
  };

  if (!isLoaded) return <div className="min-h-screen bg-pastel-pink flex items-center justify-center text-dark-grey font-bold text-xl">Cargando...</div>;

  return (
    <div className="h-screen w-screen bg-pastel-pink p-3 sm:p-6 md:p-8 overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col gap-2 sm:gap-4 max-w-7xl mx-auto w-full h-full">
        
        {/* Header - Shrinkable but visible */}
        <header className="flex-shrink-0 flex flex-row items-center justify-between gap-3 sm:gap-6 py-2 sm:py-3">
          <div className="relative">
            {/* Decorative background shape for title */}
            <div className="absolute -inset-3 sm:-inset-4 md:-inset-6 bg-cream border-3 sm:border-4 md:border-[6px] border-dark-grey rounded-[1rem] sm:rounded-[2rem] md:rounded-[2.5rem] shadow-[5px_5px_0px_0px_rgba(45,45,45,1)] sm:shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] md:shadow-[12px_12px_0px_0px_rgba(45,45,45,1)] -z-10 rotate-2" />
            <h1 className="text-sticker text-3xl sm:text-5xl md:text-6xl lg:text-7xl px-3 sm:px-5 md:px-6 py-1 sm:py-2 transform -rotate-2 whitespace-nowrap">
              IMITA EL STICKER
            </h1>
          </div>

          <div className="flex-shrink-0 flex gap-2 sm:gap-3">
            <button
              onClick={handleRevealAllClick}
              className="flex items-center gap-1 sm:gap-2 bg-lavender hover:bg-lavender/80 px-3 sm:px-5 md:px-6 py-2 sm:py-3 md:py-4 rounded-full border-3 sm:border-4 md:border-[5px] border-dark-grey font-bold text-dark-grey text-sm sm:text-base md:text-lg shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] sm:shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] md:shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 transition-all active:translate-y-2 active:shadow-none"
            >
              <Eye className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              <span className="hidden sm:inline">Revelar</span>
            </button>
            <button
              onClick={handleResetClick}
              className="flex items-center gap-1 sm:gap-2 bg-coral hover:bg-peach px-3 sm:px-5 md:px-6 py-2 sm:py-3 md:py-4 rounded-full border-3 sm:border-4 md:border-[5px] border-dark-grey font-bold text-cream text-sm sm:text-base md:text-lg shadow-[3px_3px_0px_0px_rgba(45,45,45,1)] sm:shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] md:shadow-[6px_6px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 transition-all active:translate-y-2 active:shadow-none"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              <span className="hidden sm:inline">Reiniciar</span>
            </button>
          </div>
        </header>

        {/* Grid - Takes remaining space, centered, maintains aspect ratio */}
        <main className="flex-1 min-h-0 w-full flex items-center justify-center px-1 sm:px-2">
          <div 
            className="grid grid-cols-8 grid-rows-5 gap-2 sm:gap-3 md:gap-4 lg:gap-5" 
            style={{ 
              aspectRatio: '8/5',
              width: 'min(100%, 160vh)',
              height: 'auto',
              maxHeight: '100%',
              maxWidth: '100%'
            }}
          >
            {stickers.map((sticker) => (
              <StickerCard 
                key={sticker.id} 
                sticker={sticker} 
                onClick={handleCardClick} 
              />
            ))}
          </div>
        </main>

        {/* Footer - Minimal height */}
        <footer className="flex-shrink-0 text-center pb-2 sm:pb-3">
          <p className="text-dark-grey font-bold text-sm sm:text-lg md:text-xl drop-shadow-sm truncate bg-cream/60 backdrop-blur-sm px-4 py-2 rounded-full inline-block border-2 border-dark-grey/20">
            ¡Elige una casilla y diviértete imitando!
          </p>
        </footer>

      </div>

      {/* Fullscreen Overlay */}
      {selectedSticker && (
        <FullscreenView 
          sticker={selectedSticker} 
          onClose={handleCloseFullscreen} 
        />
      )}

      {/* Confirmation Modals */}
      <ConfirmModal
        isOpen={confirmAction === 'reset'}
        title="¿Reiniciar?"
        message="Se perderá todo el progreso y se generará un nuevo tablero."
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText="Sí, reiniciar"
        cancelText="Cancelar"
      />
      <ConfirmModal
        isOpen={confirmAction === 'reveal-all'}
        title="¿Revelar todo?"
        message="Se mostrarán todas las imágenes al mismo tiempo."
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText="Sí, revelar"
        cancelText="Cancelar"
      />
    </div>
  );
}


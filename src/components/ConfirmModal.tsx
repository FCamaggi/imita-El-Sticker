import { motion, AnimatePresence } from "motion/react";
import { AlertCircle } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

export function ConfirmModal({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel,
  confirmText = "Confirmar",
  cancelText = "Cancelar"
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 bg-cream p-6 sm:p-8 rounded-3xl border-6 border-dark-grey shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] w-full max-w-md"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="bg-coral p-4 rounded-full border-4 border-dark-grey">
                <AlertCircle className="w-8 h-8 sm:w-10 sm:h-10 text-cream" strokeWidth={3} />
              </div>
              
              <h3 className="text-sticker text-2xl sm:text-3xl text-center">
                {title}
              </h3>
              
              <p className="text-dark-grey text-center font-body font-semibold text-base sm:text-lg">
                {message}
              </p>
              
              <div className="flex gap-3 sm:gap-4 w-full mt-2">
                <button
                  onClick={onCancel}
                  className="flex-1 bg-lavender hover:bg-lavender/80 px-6 py-3 rounded-full border-4 border-dark-grey font-bold text-dark-grey text-sm sm:text-base shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 transition-all active:translate-y-2 active:shadow-none"
                >
                  {cancelText}
                </button>
                <button
                  onClick={onConfirm}
                  className="flex-1 bg-coral hover:bg-peach px-6 py-3 rounded-full border-4 border-dark-grey font-bold text-cream text-sm sm:text-base shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] hover:translate-y-1 transition-all active:translate-y-2 active:shadow-none"
                >
                  {confirmText}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

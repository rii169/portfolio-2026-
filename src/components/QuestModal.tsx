import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { playSoftClick } from '../utils/soundEffects';

export interface QuestDetail {
  id: string;
  code: string;
  title: string;
  discipline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

interface QuestModalProps {
  quest: QuestDetail | null;
  onClose: () => void;
}

export const QuestModal: React.FC<QuestModalProps> = ({ quest, onClose }) => {
  useEffect(() => {
    if (!quest) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [quest, onClose]);

  if (!quest) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B1538]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quest-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-[#FFF6FA] border-4 border-[#FF64A6] rounded-3xl p-5 sm:p-7 shadow-[0_24px_48px_rgba(27,21,56,0.35)]"
        onClick={(e) => {
          e.stopPropagation();
          playSoftClick();
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close mission preview"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FF64A6] text-white flex items-center justify-center hover:bg-[#E64D8E] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-xs font-pixel text-[#2C2680] tracking-wider uppercase mb-1">
          {quest.code} · {quest.discipline}
        </div>
        <h3
          id="quest-modal-title"
          className="font-pixel text-2xl sm:text-3xl text-[#FF58A1] mb-4"
        >
          {quest.title}
        </h3>

        <div className="w-full max-h-[380px] rounded-2xl overflow-hidden border-2 border-[#FFD2E6] bg-white mb-4 flex items-center justify-center">
          <img
            src={quest.imageSrc}
            alt={quest.imageAlt}
            className="w-full h-full max-h-[380px] object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <p className="font-condensed text-lg text-[#2C2680] leading-relaxed">
          {quest.description}
        </p>
      </div>
    </div>
  );
};

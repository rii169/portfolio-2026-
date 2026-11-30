import React, { useState } from 'react';
import { playFlipSound } from '../utils/soundEffects';

export const CheeseLetterGrid: React.FC = () => {
  return (
    <div className="w-full max-w-[460px] rounded-2xl overflow-hidden shadow-[0_12px_28px_rgba(38,31,122,0.16)] border-2 border-white/60 bg-[#CBE39E]">
      <img
        src="/assets/figma/cheese_letters_exact.png"
        alt="Cheese-inspired experimental typography explorations A B C and D E F"
        className="w-full h-auto block"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export const CheeseFlipCard: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    playFlipSound();
    setIsFlipped((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full max-w-[520px] flex items-center justify-between mb-3 px-1">
        <h3 className="font-pixel text-[#FF62A4] text-base sm:text-xl tracking-wide uppercase">
          FLIP THE CARD!
        </h3>
        <span className="font-pixel text-[#2C2680] text-[10px] sm:text-xs">
          {isFlipped ? 'ABC POSTER (CLICK TO FLIP)' : 'SAY CHEESE (CLICK TO FLIP)'}
        </span>
      </div>

      <button
        type="button"
        onClick={handleFlip}
        aria-pressed={isFlipped}
        aria-label="Flip between Say Cheese card and ABC cheese poster"
        className="perspective-1400 w-full max-w-[520px] aspect-square cursor-pointer focus-visible:outline-4 focus-visible:outline-[#FF62A4] rounded-xl group"
      >
        <div
          className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front Face: Exact SAY CHEESE board from Figma */}
          <div className="absolute inset-0 backface-hidden rounded-xl overflow-hidden shadow-[0_18px_36px_rgba(44,38,128,0.22)] border-2 border-white/70 group-hover:scale-[1.01] transition-transform bg-[#B81D18]">
            <img
              src="/assets/figma/say_cheese_exact.png"
              alt="Say Cheese experimental typography exploration card"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Back Face: Exact ABC Cheese Alphabet Poster from Figma */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl overflow-hidden shadow-[0_18px_36px_rgba(185,4,4,0.28)] border-2 border-white/70 group-hover:scale-[1.01] transition-transform bg-[#B90404]">
            <img
              src="/assets/figma/abc_poster_exact.png"
              alt="ABC full cheese alphabet poster with mouse illustration"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </button>
    </div>
  );
};

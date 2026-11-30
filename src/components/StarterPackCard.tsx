import React, { useState } from 'react';
import { playNavBlipSound } from '../utils/soundEffects';

interface AppSkill {
  id: string;
  name: string;
  src: string;
  positionStyle: React.CSSProperties;
}

const APP_SKILLS: AppSkill[] = [
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    src: '/assets/figma/icon_ai_clean.png',
    positionStyle: { top: '41%', left: '14.5%', width: '21.5%' },
  },
  {
    id: 'capcut',
    name: 'CapCut',
    src: '/assets/figma/icon_capcut_clean.png',
    positionStyle: { top: '46%', left: '40%', width: '21.5%' },
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    src: '/assets/figma/icon_ps_clean.png',
    positionStyle: { top: '57.8%', left: '22%', width: '20.5%' },
  },
  {
    id: 'figma',
    name: 'Figma',
    src: '/assets/figma/icon_figma_clean.png',
    positionStyle: { top: '57.5%', left: '61%', width: '20.5%' },
  },
  {
    id: 'canva',
    name: 'Canva',
    src: '/assets/figma/icon_canva_clean.png',
    positionStyle: { top: '71%', left: '43%', width: '21.5%' },
  },
];

export const StarterPackCard: React.FC = () => {
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);

  return (
    <div className="relative w-[270px] sm:w-[310px] md:w-[330px] select-none">
      {/* Exact Graphic Designer Starter Pack Card from user's Figma */}
      <img
        src="/assets/figma/starter_pack_tray_base.png"
        alt="Graphic designer starter pack"
        className="w-full h-auto block drop-shadow-[0_14px_28px_rgba(201,49,115,0.22)]"
        referrerPolicy="no-referrer"
      />

      {/* Exact 5 App Icons positioned inside the blister tray — scale up on hover */}
      {APP_SKILLS.map((app) => {
        const isHovered = hoveredApp === app.id;
        return (
          <button
            key={app.id}
            type="button"
            onClick={() => playNavBlipSound()}
            onMouseEnter={() => setHoveredApp(app.id)}
            onMouseLeave={() => setHoveredApp(null)}
            onFocus={() => setHoveredApp(app.id)}
            onBlur={() => setHoveredApp(null)}
            aria-label={app.name}
            style={app.positionStyle}
            className="absolute cursor-pointer transition-transform duration-200 ease-out hover:scale-125 focus-visible:scale-125 focus:outline-none z-10 hover:z-30"
          >
            <img
              src={app.src}
              alt={app.name}
              className="w-full h-auto block pointer-events-none"
              style={{
                filter: isHovered
                  ? 'drop-shadow(0 10px 16px rgba(44, 38, 128, 0.34))'
                  : 'drop-shadow(0 3px 6px rgba(44, 38, 128, 0.16))',
              }}
              referrerPolicy="no-referrer"
            />
            {isHovered && (
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#2C2680] text-white font-pixel text-[9px] px-2 py-0.5 rounded whitespace-nowrap shadow-md pointer-events-none">
                {app.name}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

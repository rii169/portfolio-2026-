import React, { useEffect, useState } from 'react';

interface PinkPixelCursorProps {
  active: boolean;
  x: number;
  y: number;
  isPressed: boolean;
  isHoveringButton: boolean;
  hasMoved: boolean;
}

const PixelCursorSvg: React.FC<{ isPressed: boolean; isHoveringButton: boolean }> = ({
  isPressed,
  isHoveringButton,
}) => (
  <svg
    viewBox="0 0 28 32"
    className={`w-12 h-14 sm:w-14 sm:h-16 drop-shadow-[3px_4px_0px_rgba(44,38,128,0.22)] transition-transform duration-100 ${
      isPressed ? 'scale-90' : isHoveringButton ? 'scale-110' : 'scale-100'
    }`}
    style={{ imageRendering: 'pixelated' }}
    aria-hidden="true"
  >
    {/* Crisp pink pixel-stepped outline */}
    <path
      d="M2 2h3v2h3v2h3v2h3v2h3v2h3v2h3v2h2v3h-6v1h-2v4h2v3h-3v2h-3v-2h-1v-4h-2v-3H9v2H7v2H4v-3H2V2z"
      fill="#FF5CA2"
    />
    {/* Inner white pixel body */}
    <path
      d="M4 5h2v2h3v2h3v2h3v2h3v2h3v2h-5v2h-2v4h2v3h-3v-3h-2v-4H9v2H7v2H5V5z"
      fill="#FFFFFF"
    />
  </svg>
);

export const PinkPixelCursor: React.FC<PinkPixelCursorProps> = ({
  active,
  x,
  y,
  isPressed,
  isHoveringButton,
  hasMoved,
}) => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
    }
  }, []);

  if (isTouchDevice || !active || !hasMoved) {
    return null;
  }

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-50"
      style={{
        transform: `translate3d(${x - 6}px, ${y - 4}px, 0)`,
      }}
    >
      <PixelCursorSvg isPressed={isPressed} isHoveringButton={isHoveringButton} />
    </div>
  );
};

export const StaticPinkCursorHint: React.FC = () => (
  <div className="pointer-events-none select-none animate-bounce" aria-hidden="true">
    <PixelCursorSvg isPressed={false} isHoveringButton={false} />
  </div>
);

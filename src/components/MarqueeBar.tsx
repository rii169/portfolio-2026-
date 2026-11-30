import React from 'react';

export interface MarqueeItem {
  label: string;
  onClick?: () => void;
}

interface MarqueeBarProps {
  items: MarqueeItem[];
  sticky?: boolean;
  className?: string;
}

export const MarqueeBar: React.FC<MarqueeBarProps> = ({
  items,
  sticky = false,
  className = '',
}) => {
  const renderChunk = (prefix: string) => (
    <div className="flex items-center shrink-0" aria-hidden={prefix !== 'primary'}>
      {items.map((item, idx) => (
        <React.Fragment key={`${prefix}-${idx}`}>
          {item.onClick ? (
            <button
              type="button"
              onClick={item.onClick}
              tabIndex={prefix === 'primary' ? 0 : -1}
              className="font-pixel text-white text-xs sm:text-sm tracking-[0.12em] uppercase px-3 py-1 hover:text-[#FFF28F] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              {item.label}
            </button>
          ) : (
            <span className="font-pixel text-white text-xs sm:text-sm tracking-[0.12em] uppercase px-3 py-1 whitespace-nowrap shrink-0">
              {item.label}
            </span>
          )}
          <span
            className="text-white text-xs sm:text-sm px-2 select-none shrink-0"
            aria-hidden="true"
          >
            ★
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee-container w-full bg-[#FF64A6] border-y-2 border-[#E64D8E] overflow-hidden select-none ${
        sticky ? 'sticky top-0 z-40 shadow-sm' : 'relative z-20'
      } ${className}`}
    >
      <div className="animate-marquee py-1.5 items-center">
        {renderChunk('primary')}
        {renderChunk('dup-1')}
        {renderChunk('dup-2')}
        {renderChunk('dup-3')}
      </div>
    </div>
  );
};

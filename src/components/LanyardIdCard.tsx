import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface LanyardIdCardProps {
  dropKey: number;
}

export const LanyardIdCard: React.FC<LanyardIdCardProps> = ({ dropKey }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Observe the stationary wrapper (NOT the translated motion.div) so it always triggers reliably
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const [swingAngle, setSwingAngle] = useState(0);

  const handleSwing = () => {
    setSwingAngle((prev) => (prev === 0 ? 3.5 : -prev));
    setTimeout(() => setSwingAngle(0), 420);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full flex justify-center sm:justify-end min-h-[340px]"
    >
      <motion.div
        key={dropKey}
        initial={{ y: -260, rotate: -3, opacity: 1 }}
        animate={isInView || dropKey > 1 ? { y: 0, rotate: 0, opacity: 1 } : { y: -260, rotate: -3, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 12,
          mass: 1.05,
        }}
        onClick={handleSwing}
        className="relative flex justify-center sm:justify-end select-none cursor-pointer origin-top"
        title="Player 01 ID Card"
      >
        <motion.div
          animate={{ rotate: swingAngle }}
          transition={{ type: 'spring', stiffness: 180, damping: 10 }}
          className="origin-top animate-lanyard-sway"
        >
          <img
            src="/assets/figma/id_card_final.png"
            alt="Ridhima Player 01 hanging lanyard ID card"
            className="w-[290px] sm:w-[360px] md:w-[410px] h-auto object-contain drop-shadow-[0_14px_26px_rgba(32,45,60,0.2)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

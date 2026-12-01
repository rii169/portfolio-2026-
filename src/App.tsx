import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Instagram, Volume2, VolumeX } from 'lucide-react';
import { MarqueeBar } from './components/MarqueeBar';
import { PinkPixelCursor, StaticPinkCursorHint } from './components/PinkPixelCursor';
import { LanyardIdCard } from './components/LanyardIdCard';
import { StarterPackCard } from './components/StarterPackCard';
import { CheeseFlipCard, CheeseLetterGrid } from './components/CheeseQuestVisuals';
import { QuestDetail, QuestModal } from './components/QuestModal';
import {
  playCardOpenSound,
  playContinueSound,
  playNavBlipSound,
  playQuestSound,
  playSoftClick,
  playStartSound,
  stopBgMusic,
  toggleBgMusic,
} from './utils/soundEffects';

const QUEST_MODALS: Record<string, QuestDetail> = {
  paws: {
    id: 'paws',
    code: 'PAWS & PANS',
    title: 'FINAL WEBSITE DESIGN',
    discipline: 'UI/UX · Mobile & Web',
    description:
      'PAWS & PANS — Homemade dog recipe booklet & interactive mobile recipe companion with voice-guided cooking steps and custom recipe builder.',
    imageSrc: '/assets/aistudio/Image_01-12-26_at_2.30_PM_1cdbe535.png',
    imageAlt: 'Paws and Pans mobile website screens and QR code',
  },
  poster: {
    id: 'poster',
    code: 'QUEST 03',
    title: 'JUGNI — POSTER DESIGN',
    discipline: 'Digital Collage · Typography',
    description:
      'An experimental digital collage exploring Indian cultural imagery through layers of classical dance, mythology, ornamental patterns, and Devanagari typography.',
    imageSrc: '/assets/aistudio/Image_01-12-26_at_2.18_PM_3a1c2e4e.png',
    imageAlt: 'Jugni experimental cultural poster design',
  },
};

export default function App() {
  const [showSkillsPage, setShowSkillsPage] = useState(false);
  const [idCardDropKey, setIdCardDropKey] = useState(1);
  const [activeModalQuest, setActiveModalQuest] = useState<QuestDetail | null>(null);
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [bgmOn, setBgmOn] = useState(false);

  // Big Pink Pixel Cursor state for Page 1
  const [heroCursorActive, setHeroCursorActive] = useState(false);
  const [cursorHasMoved, setCursorHasMoved] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorPressed, setCursorPressed] = useState(false);
  const [hoveringStart, setHoveringStart] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const questsRef = useRef<HTMLElement>(null);
  const cheeseRef = useRef<HTMLElement>(null);
  const pawsRef = useRef<HTMLElement>(null);
  const posterRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleGlobalClick = () => {
      playSoftClick();
    };
    window.addEventListener('click', handleGlobalClick);
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      stopBgMusic();
    };
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleBgm = () => {
    const nextState = toggleBgMusic();
    setBgmOn(nextState);
  };

  const handleStartClick = () => {
    playStartSound();
    setIdCardDropKey((k) => k + 1);
    scrollToSection(aboutRef);
  };

  const handleConnectClick = () => {
    playNavBlipSound();
    navigator.clipboard?.writeText('@RIISOTTO.404').catch(() => {});
    setCopiedHandle(true);
    setTimeout(() => setCopiedHandle(false), 2200);
  };

  return (
    <div className="min-h-screen w-full bg-[#BEE2FF] text-[#1E1929] overflow-x-hidden">
      {/* Custom Big Pink Pixel Cursor overlay active inside Page 1 */}
      <PinkPixelCursor
        active={heroCursorActive}
        x={cursorPos.x}
        y={cursorPos.y}
        isPressed={cursorPressed}
        isHoveringButton={hoveringStart}
        hasMoved={cursorHasMoved}
      />

      {/* Sticky Top Pink Marquee Bar */}
      <MarqueeBar
        sticky
        items={[
          {
            label: 'ABOUT',
            onClick: () => {
              playNavBlipSound();
              scrollToSection(aboutRef);
            },
          },
          {
            label: 'MY WORK',
            onClick: () => {
              playNavBlipSound();
              scrollToSection(questsRef);
            },
          },
          {
            label: 'CONTACT ME',
            onClick: () => {
              playNavBlipSound();
              scrollToSection(footerRef);
            },
          },
        ]}
      />

      {/* =================================================================== */}
      {/* PAGE 1: HERO / START SCREEN                                         */}
      {/* =================================================================== */}
      <section
        ref={heroRef}
        id="hero-section"
        onMouseEnter={() => setHeroCursorActive(true)}
        onMouseLeave={() => {
          setHeroCursorActive(false);
          setHoveringStart(false);
        }}
        onMouseMove={(e) => {
          setCursorHasMoved(true);
          setCursorPos({ x: e.clientX, y: e.clientY });
        }}
        onMouseDown={() => setCursorPressed(true)}
        onMouseUp={() => setCursorPressed(false)}
        className="relative min-h-[calc(100vh-38px)] w-full flex items-center justify-center px-4 sm:px-8 py-12 overflow-hidden md:cursor-none"
      >
        {/* User's Exact Hero Pixel Meadow Background */}
        <img
          src="/assets/figma/hero_exact_bg.png"
          alt="Pixel art sunlit flower meadow background"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          referrerPolicy="no-referrer"
        />

        {/* Rounded Translucent Glass Frame matching Screenshot 1 */}
        <div className="relative z-10 w-full max-w-[920px] rounded-[36px] sm:rounded-[48px] border-[5px] sm:border-[6px] border-[#D36C90] bg-[#FDF5FA]/75 backdrop-blur-md px-6 py-8 sm:px-12 sm:py-11 shadow-[0_18px_40px_rgba(74,40,70,0.14)]">
          {/* Retro Pink BGM Audio Toggle on Start Page */}
          <div className="flex justify-end mb-4 sm:mb-0 sm:absolute sm:top-5 sm:right-7 z-20">
            <button
              type="button"
              onClick={handleToggleBgm}
              onMouseEnter={() => setHoveringStart(true)}
              onMouseLeave={() => setHoveringStart(false)}
              aria-pressed={bgmOn}
              aria-label={bgmOn ? 'Turn background music off' : 'Turn background music on'}
              className={`inline-flex items-center gap-2 font-pixel text-white text-[11px] sm:text-xs tracking-[0.12em] px-4 py-2 rounded-lg pixel-btn-shadow transition-colors md:cursor-none cursor-pointer focus-visible:outline-4 focus-visible:outline-[#2C2680] ${
                bgmOn ? 'bg-[#FF58A1] hover:bg-[#F04591]' : 'bg-[#FF8DC0] hover:bg-[#FF73B2]'
              }`}
            >
              {bgmOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{bgmOn ? 'BGM: ON' : 'BGM: OFF'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
            {/* Left: Retro MacOS Pink Window with User's Exact Dithered Photo */}
            <div className="sm:col-span-5 flex justify-center">
              <div className="w-full max-w-[290px] bg-[#C40C4E] rounded-[22px] p-2.5 sm:p-3 shadow-[0_14px_26px_rgba(140,12,58,0.28)]">
                <div className="bg-[#FF66A3] rounded-t-[14px] rounded-b-[4px] px-3 py-2 flex items-center gap-2 mb-2.5">
                  <span className="w-3 h-3 rounded-full bg-[#FFE26A]" />
                  <span className="w-3 h-3 rounded-full bg-[#6AE38C]" />
                  <span className="w-3 h-3 rounded-full bg-[#E8203B]" />
                </div>
                <div className="w-full aspect-square rounded-[14px] overflow-hidden bg-[#D8D8D8]">
                  <img
                    src="/assets/aistudio/image_fcb13e02.png"
                    alt="Monochrome halftone childhood portrait of Ridhima"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Right: User's Exact 2026 PORTFOLIO Dot-Matrix Font + START Button */}
            <div className="sm:col-span-7 flex flex-col items-center text-center relative">
              <img
                src="/assets/figma/hero_title_exact.png"
                alt="2026 PORTFOLIO"
                className="w-[290px] sm:w-[370px] h-auto mb-6 select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />

              <div className="relative inline-flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleStartClick}
                  onMouseEnter={() => setHoveringStart(true)}
                  onMouseLeave={() => setHoveringStart(false)}
                  className="font-pixel text-white text-lg sm:text-xl tracking-[0.18em] bg-[#FF8DC0] hover:bg-[#FF73B2] px-10 sm:px-14 py-3 rounded-lg pixel-btn-shadow transition-colors md:cursor-none cursor-pointer focus-visible:outline-4 focus-visible:outline-[#2C2680]"
                >
                  START
                </button>

                {!cursorHasMoved && (
                  <div className="absolute -right-12 -bottom-9">
                    <StaticPinkCursorHint />
                  </div>
                )}
              </div>

              <p className="font-pixel text-[#1E1929] text-[11px] sm:text-xs tracking-[0.14em] mt-5">
                ✦ PRESS START TO BEGIN ✦
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PAGE 2 & PAGE 3: LEVEL 01 (MEET THE PLAYER -> PLAYER'S SKILLS)      */}
      {/* =================================================================== */}
      <section
        ref={aboutRef}
        id="about-section"
        className="relative w-full overflow-hidden"
      >
        <MarqueeBar
          items={[
            {
              label: 'ABOUT ME',
              onClick: () => {
                playCardOpenSound();
                setShowSkillsPage(false);
              },
            },
            {
              label: 'SKILLS',
              onClick: () => {
                playCardOpenSound();
                setShowSkillsPage(true);
              },
            },
          ]}
        />

        <div className="relative min-h-[620px] sm:min-h-[680px] w-full pb-14">
          {/* User's Exact Meadow Backdrop */}
          <img
            src="/assets/figma/meadow_bg_seamless.png"
            alt="Pixel meadow background for Level 01"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
            style={{ imageRendering: 'pixelated' }}
            referrerPolicy="no-referrer"
          />

          {/* Always keep About Me / Skills on LEFT and ID Card on RIGHT */}
          <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8 grid grid-cols-12 gap-4 sm:gap-8 items-start">
            {/* LEFT SIDE: Page 2 (About Me) <-> Page 3 (Player's Skills) */}
            <div className="col-span-12 sm:col-span-6 pt-7 sm:pt-10">
              <AnimatePresence mode="wait">
                {!showSkillsPage ? (
                  <motion.div
                    key="page-2-about"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="flex flex-col items-start"
                  >
                    <div className="bg-[#FFF28F] rounded-[28px] px-5 sm:px-6 py-3 mb-4 shadow-sm inline-block">
                      <div className="font-pixel text-[#261F7A] text-lg sm:text-2xl leading-tight">
                        LEVEL 01
                      </div>
                      <div className="font-pixel text-[#261F7A] text-lg sm:text-2xl leading-tight">
                        MEET THE PLAYER
                      </div>
                    </div>

                    <div className="font-pixel text-[#EBF6DF] text-base sm:text-xl tracking-wider drop-shadow-[0_2px_0_rgba(38,31,122,0.35)] mb-1">
                      PLAYER 01:
                    </div>
                    <h2 className="font-pixel text-[#FF6BA9] text-3xl sm:text-5xl tracking-wide drop-shadow-[0_3px_0_rgba(255,255,255,0.65)] mb-5">
                      RIDHIMA
                    </h2>

                    {/* Clickable ABOUT ME Card -> Reveals Page 3 */}
                    <button
                      type="button"
                      onClick={() => {
                        playCardOpenSound();
                        setShowSkillsPage(true);
                      }}
                      aria-label="Open Player Skills card"
                      className="group relative w-full max-w-[490px] text-left cursor-pointer focus-visible:outline-4 focus-visible:outline-[#2C2680] transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div
                        className="absolute -left-2.5 top-3 bottom-0 w-full rounded-[24px] bg-[#FFB8DA] border-2 border-[#2B1422]"
                        aria-hidden="true"
                      />

                      <div className="relative rounded-[24px] overflow-hidden border-2 border-[#2B1422] bg-[#FFD9EC] shadow-[0_12px_24px_rgba(43,20,34,0.16)]">
                        <div className="bg-[#FF62A4] border-b-2 border-[#2B1422] px-5 py-2.5 flex items-center justify-center gap-4">
                          <span className="text-white text-base sm:text-lg">✦</span>
                          <span className="font-pixel text-white text-lg sm:text-2xl tracking-[0.1em]">
                            ABOUT ME
                          </span>
                          <span className="text-white text-base sm:text-lg">✦</span>
                        </div>

                        <div className="px-5 sm:px-7 py-5 sm:py-6">
                          <p className="font-pixel text-[#1E1420] text-xs sm:text-[15px] leading-[1.65] tracking-wide">
                            HEY! I&apos;M RIDHIMA, A SECOND-YEAR COMMUNICATION DESIGN STUDENT
                            WHO LOVES EXPERIMENTING WITH VISUALS, TYPOGRAPHY AND CREATIVE
                            STORYTELLING.
                          </p>
                          <div className="mt-3 flex items-center justify-end">
                            <span className="font-pixel text-[10px] text-[#C40C4E] group-hover:translate-x-1 transition-transform">
                              CLICK FOR SKILLS ▸
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="page-3-skills"
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex flex-col items-start"
                  >
                    <h2 className="font-pixel text-[#2C2680] text-2xl sm:text-4xl tracking-wider mb-5">
                      PLAYER&apos;S SKILLS
                    </h2>

                    <StarterPackCard />

                    <button
                      type="button"
                      onClick={() => {
                        playCardOpenSound();
                        setShowSkillsPage(false);
                      }}
                      className="mt-6 font-pixel text-xs sm:text-sm text-[#2C2680] bg-[#FFF28F] hover:bg-[#FFE95A] border-2 border-[#2C2680] rounded-full px-5 py-2 shadow-sm transition-colors cursor-pointer"
                    >
                      ← BACK TO ABOUT ME
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RIGHT SIDE: Exact Falling Lanyard + ID Card (stays strictly on the right) */}
            <div className="col-span-12 sm:col-span-6 flex justify-center sm:justify-end pt-0">
              <LanyardIdCard dropKey={idCardDropKey} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PAGE 4: LEVEL 02 (MY QUESTS)                                        */}
      {/* =================================================================== */}
      <section
        ref={questsRef}
        id="quests-section"
        className="relative w-full overflow-hidden"
      >
        <MarqueeBar items={[{ label: 'MY QUESTS' }]} />

        <div className="relative min-h-[620px] sm:min-h-[700px] w-full py-10 sm:py-12">
          {/* User's Exact Meadow Backdrop */}
          <img
            src="/assets/figma/meadow_bg_seamless.png"
            alt="Pixel meadow background for Level 02 Quests"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-10">
            <div className="bg-[#FFF28F] rounded-[28px] px-6 py-3.5 mb-7 shadow-sm inline-block">
              <div className="font-pixel text-[#261F7A] text-xl sm:text-2xl leading-tight">
                LEVEL 02
              </div>
              <div className="font-pixel text-[#261F7A] text-xl sm:text-2xl leading-tight">
                MY QUESTS
              </div>
            </div>

            <div className="flex justify-center mb-10">
              <div className="bg-[#FFF28F] rounded-full px-10 sm:px-14 py-2.5 shadow-sm">
                <span className="font-pixel text-[#FF5CA2] text-lg sm:text-2xl tracking-[0.14em]">
                  SELECT A MISSION
                </span>
              </div>
            </div>

            {/* Three Exact Quest Cards from User's Figma */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-end justify-items-center max-w-[960px] mx-auto">
              {/* QUEST 01: CHEESE TYPE */}
              <div className="flex flex-col items-center w-full max-w-[250px]">
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    scrollToSection(cheeseRef);
                  }}
                  className="w-full aspect-square rounded-[26px] overflow-hidden shadow-[0_14px_28px_rgba(38,31,122,0.22)] hover:-translate-y-2 transition-transform duration-200 cursor-pointer bg-[#B90404]"
                >
                  <img
                    src="/assets/figma/abc_poster_exact.png"
                    alt="Quest 01 Cheese Type poster"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    scrollToSection(cheeseRef);
                  }}
                  className="mt-5 bg-[#FF64A6] hover:bg-[#F04B92] text-white rounded-full px-7 py-2 shadow-md transition-colors cursor-pointer text-center"
                >
                  <div className="font-pixel text-xs sm:text-sm leading-tight">QUEST 01</div>
                  <div className="font-pixel text-xs sm:text-sm leading-tight">CHEESE TYPE</div>
                </button>
              </div>

              {/* QUEST 02: PAWS & PANS */}
              <div className="flex flex-col items-center w-full max-w-[270px]">
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    scrollToSection(pawsRef);
                  }}
                  className="w-full aspect-[92/78] rounded-[18px] overflow-hidden shadow-[0_14px_28px_rgba(38,31,122,0.22)] hover:-translate-y-2 transition-transform duration-200 cursor-pointer bg-white"
                >
                  <img
                    src="/assets/figma/quest_paws_pans_exact.png"
                    alt="Quest 02 Paws and Pans card"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    scrollToSection(pawsRef);
                  }}
                  className="mt-5 bg-[#FF64A6] hover:bg-[#F04B92] text-white rounded-full px-7 py-2 shadow-md transition-colors cursor-pointer text-center"
                >
                  <div className="font-pixel text-xs sm:text-sm leading-tight">QUEST 02</div>
                  <div className="font-pixel text-xs sm:text-sm leading-tight">PAWS &amp; PANS</div>
                </button>
              </div>

              {/* QUEST 03: POSTER */}
              <div className="flex flex-col items-center w-full max-w-[235px]">
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    scrollToSection(posterRef);
                  }}
                  className="w-full aspect-[3/3.8] rounded-[34px] overflow-hidden shadow-[0_14px_28px_rgba(38,31,122,0.24)] bg-[#5E0A2C] p-3.5 hover:-translate-y-2 transition-transform duration-200 cursor-pointer"
                >
                  <div className="w-full h-full rounded-[20px] overflow-hidden bg-white">
                    <img
                      src="/assets/aistudio/Image_01-12-26_at_2.18_PM_3a1c2e4e.png"
                      alt="Quest 03 graphic design poster"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    scrollToSection(posterRef);
                  }}
                  className="mt-5 bg-[#FF64A6] hover:bg-[#F04B92] text-white rounded-full px-8 py-2 shadow-md transition-colors cursor-pointer text-center"
                >
                  <div className="font-pixel text-xs sm:text-sm leading-tight">QUEST 03</div>
                  <div className="font-pixel text-xs sm:text-sm leading-tight">POSTER</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PAGE 5 & PAGE 6: THE CHEESE QUEST + FLIP THE CARD + FOOTER          */}
      {/* =================================================================== */}
      <section
        ref={cheeseRef}
        id="cheese-quest-section"
        className="relative w-full overflow-hidden"
      >
        <MarqueeBar items={[{ label: 'GRAPHIC DESIGN · TYPOGRAPHY' }]} />

        {/* Upper Cheese Quest Area */}
        <div className="relative w-full pt-12 pb-16">
          <img
            src="/assets/figma/meadow_bg_seamless.png"
            alt="Pixel sky and meadow backdrop"
            className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none select-none"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-10">
            <div className="inline-block bg-[#2E278F] rounded-full px-8 py-3 shadow-md mb-8">
              <h2 className="font-pixel text-[#FF7AB6] text-xl sm:text-3xl tracking-wider">
                THE CHEESE QUEST
              </h2>
            </div>

            <div className="max-w-[760px] mb-10">
              <h3 className="font-pixel text-[#2C2680] text-base sm:text-xl mb-2">
                MISSION BRIEF
              </h3>
              <p className="font-pixel text-[#2C2680] text-sm sm:text-lg leading-relaxed">
                AN EXPERIMENTAL TYPOGRAPHY PROJECT EXPLORING HOW LETTERFORMS CAN BE
                TRANSFORMED THROUGH A PLAYFUL CHEESE-INSPIRED VISUAL LANGUAGE.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
              <div className="md:col-span-7 flex justify-center">
                <CheeseLetterGrid />
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end">
                <div className="w-full max-w-[390px] bg-[#2E278F] rounded-[28px] p-7 sm:p-8 shadow-[0_16px_32px_rgba(46,39,143,0.28)]">
                  <h3 className="font-pixel text-[#FF7AB6] text-xl sm:text-2xl tracking-wide mb-4">
                    EXPLORATION
                  </h3>
                  <p className="font-condensed text-white text-lg sm:text-[20px] leading-[1.45]">
                    I began by experimenting with cheese-inspired letterforms, using
                    Swiss cheese holes, melted edges and rounded shapes to transform
                    ordinary alphabets into playful, recognisable characters. Through
                    different forms, structures and variations, I explored how cheese
                    could influence the personality and visual language of each letter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Cheese Quest: FLIP THE CARD (Say Cheese <-> ABC) */}
        <div className="relative w-full pt-10 pb-16">
          <img
            src="/assets/figma/sky_bg_seamless.png"
            alt="Pixel clouds sky backdrop"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-10">
            <div className="flex justify-center">
              <CheeseFlipCard />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PAGE 7: PAWS & PANS                                                 */}
      {/* =================================================================== */}
      <section
        ref={pawsRef}
        id="paws-pans-section"
        className="relative w-full overflow-hidden"
      >
        <MarqueeBar items={[{ label: 'PAWS & PANS' }]} />

        <div className="relative w-full pt-10 pb-16">
          <img
            src="/assets/figma/meadow_bg_seamless.png"
            alt="Pixel sky and meadow backdrop for Paws and Pans"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-10">
            {/* PAWS & PANS Pink Pill Title */}
            <div className="inline-block bg-[#FF64A6] rounded-full px-7 py-2 shadow-sm mb-6">
              <h2 className="font-pixel text-[#2C2680] text-lg sm:text-2xl tracking-wider">
                PAWS &amp; PANS
              </h2>
            </div>

            {/* Mission Brief + Pixel Paws */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-10">
              <div className="md:col-span-9">
                <h3 className="font-pixel text-[#2C2680] text-lg sm:text-2xl tracking-wide mb-3">
                  MISSION BRIEF
                </h3>
                <div className="rounded-[34px] border-[4px] sm:border-[5px] border-[#D36C90] bg-[#FDF5FA]/75 backdrop-blur-sm px-6 sm:px-8 py-5 sm:py-6 shadow-[0_14px_30px_rgba(74,40,70,0.12)]">
                  <p className="font-pixel text-[#1E1929] text-xs sm:text-[15px] leading-[1.7] tracking-wide">
                    PAWS &amp; PANS IS A HOMEMADE DOG RECIPE BOOKLET &amp; WEBSITE
                    DESIGNED FOR URBAN PET PARENTS.
                    <br />
                    IT FOCUSES ON CREATING A BALANCE BETWEEN EMOTIONAL BONDING AND SAFE,
                    HEALTHY FEEDING THROUGH SIMPLE AND CULTURALLY FAMILIAR RECIPES.
                  </p>
                </div>
              </div>

              <div className="md:col-span-3 flex justify-center md:justify-end">
                <img
                  src="/assets/figma/paws_pixel_cluster.png"
                  alt="Floating pixel pink paw prints"
                  className="w-[105px] sm:w-[130px] h-auto select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(255,100,166,0.28)]"
                  style={{ imageRendering: 'pixelated' }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Font Exploration + Color Palette Cards */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center mb-12">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full rounded-xl overflow-hidden shadow-[0_14px_28px_rgba(38,31,122,0.18)] border-2 border-white/60 bg-[#962225]">
                  <img
                    src="/assets/figma/paws_font_exploration.png"
                    alt="Paws and Pans primary and secondary font exploration"
                    className="w-full h-auto block"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="md:col-span-7 flex justify-center">
                <div className="w-full rounded-xl overflow-hidden shadow-[0_14px_28px_rgba(38,31,122,0.18)] border-2 border-white/60 bg-[#DDD7C8]">
                  <img
                    src="/assets/figma/paws_color_palette.png"
                    alt="Paws and Pans color palette exploration"
                    className="w-full h-auto block"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* FINAL DESIGN Section */}
            <div>
              <div className="inline-block bg-[#FF64A6] rounded-full px-7 py-2 shadow-sm mb-6">
                <h3 className="font-pixel text-[#2C2680] text-lg sm:text-2xl tracking-wider">
                  FINAL DESIGN
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  playQuestSound();
                  setActiveModalQuest(QUEST_MODALS.paws);
                }}
                aria-label="Enlarge Paws and Pans website mobile screens"
                className="w-full rounded-2xl overflow-hidden shadow-[0_16px_36px_rgba(38,31,122,0.2)] border-[3px] border-white/75 bg-[#FFD6E6] hover:scale-[1.01] transition-transform cursor-pointer block"
              >
                <img
                  src="/assets/aistudio/Image_01-12-26_at_2.30_PM_1cdbe535.png"
                  alt="Paws and Pans final website mobile screens and QR code"
                  className="w-full h-auto block"
                  referrerPolicy="no-referrer"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PAGE 8: POSTER DESIGN                                               */}
      {/* =================================================================== */}
      <section
        ref={posterRef}
        id="poster-design-section"
        className="relative w-full overflow-hidden"
      >
        <MarqueeBar items={[{ label: 'POSTER DESIGN' }]} />

        <div className="relative w-full pt-10 pb-16">
          <img
            src="/assets/figma/meadow_bg_seamless.png"
            alt="Pixel sky and meadow backdrop for Poster Design"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-10">
            <div className="inline-block bg-[#FF64A6] rounded-full px-7 py-2 shadow-sm mb-7">
              <h2 className="font-pixel text-[#2C2680] text-lg sm:text-2xl tracking-wider">
                POSTER DESIGN
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
              {/* Left: Translucent Pink Description Card + Made With Ai */}
              <div className="md:col-span-6">
                <div className="rounded-[28px] bg-[#FF7CB5]/70 backdrop-blur-sm border-2 border-white/45 px-6 sm:px-8 py-7 sm:py-8 shadow-[0_16px_32px_rgba(44,38,128,0.18)] text-white">
                  <p className="font-condensed text-xl sm:text-[23px] font-semibold leading-[1.45] mb-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                    An experimental digital collage exploring Indian cultural imagery
                    through layers of classical dance, mythology and ornamental patterns. I
                    experimented with textures, grain, overlays, colour treatments and
                    image blending to create a vintage-inspired, surreal aesthetic.
                  </p>
                  <p className="font-condensed text-xl sm:text-[23px] font-semibold leading-[1.45] mb-7 drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                    Created by digitally layering cut-out images and experimenting with
                    Photoshop brushes, blending modes, grain textures and colour overlays.
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="font-condensed text-xl sm:text-2xl font-bold tracking-wide">
                      made with :
                    </span>
                    <img
                      src="/assets/figma/icon_ai_clean.png"
                      alt="Adobe Illustrator"
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Right: High-Res Jugni Poster */}
              <div className="md:col-span-6 flex justify-center md:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    playQuestSound();
                    setActiveModalQuest(QUEST_MODALS.poster);
                  }}
                  aria-label="Enlarge Jugni poster design"
                  className="w-full max-w-[400px] rounded-[22px] overflow-hidden shadow-[0_18px_38px_rgba(38,31,122,0.24)] border-2 border-white/60 hover:-translate-y-1.5 transition-transform duration-200 cursor-pointer bg-white"
                >
                  <img
                    src="/assets/aistudio/Image_01-12-26_at_2.18_PM_3a1c2e4e.png"
                    alt="Jugni experimental digital collage poster"
                    className="w-full h-auto block"
                    referrerPolicy="no-referrer"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* FOOTER: THANK YOU FOR PLAYING / GAME OVER CONTINUE?                 */}
      {/* =================================================================== */}
      <footer
        ref={footerRef}
        id="footer-section"
        className="relative w-full pt-12 pb-12 overflow-hidden"
      >
        <img
          src="/assets/figma/sky_bg_seamless.png"
          alt="Pixel clouds sky footer backdrop"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          referrerPolicy="no-referrer"
        />

        <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 pt-4">
            <div>
              <h3 className="font-pixel text-[#FF62A4] text-xl sm:text-3xl leading-snug mb-3">
                THANK YOU FOR
                <br />
                PLAYING!
              </h3>
              <div className="flex flex-wrap items-center gap-3 font-pixel text-[#2C2680] text-sm sm:text-base">
                <span>LETS CONNECT</span>
                <button
                  type="button"
                  onClick={handleConnectClick}
                  className="inline-flex items-center gap-2 text-[#FF62A4] hover:text-[#E64D8E] transition-colors cursor-pointer"
                >
                  <Instagram className="w-5 h-5" />
                  <span className="text-[#2C2680] underline decoration-[#FF62A4] underline-offset-4">
                    @RIISOTTO.404
                  </span>
                </button>
                {copiedHandle && (
                  <span className="font-pixel text-[10px] text-[#2C2680] bg-[#FFF28F] px-2 py-0.5 rounded">
                    COPIED!
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <button
                type="button"
                onClick={() => {
                  playContinueSound();
                  scrollToSection(heroRef);
                }}
                aria-label="Game Over Continue - Scroll back to start"
                className="cursor-pointer hover:scale-105 transition-transform focus-visible:outline-4 focus-visible:outline-[#FF62A4] rounded-lg"
              >
                <img
                  src="/assets/figma/game_over_exact.png"
                  alt="GAME OVER CONTINUE?"
                  className="w-[155px] sm:w-[195px] h-auto"
                  referrerPolicy="no-referrer"
                />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal for Quest 02 & Quest 03 */}
      <QuestModal
        quest={activeModalQuest}
        onClose={() => setActiveModalQuest(null)}
      />
    </div>
  );
}

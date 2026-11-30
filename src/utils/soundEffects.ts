// Lightweight Web Audio API retro-arcade sound synthesizer (zero external dependencies)

let audioCtx: AudioContext | null = null;
let lastDedicatedSoundAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  options: {
    type?: OscillatorType;
    gain?: number;
    delay?: number;
    endFreq?: number;
  } = {}
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const {
    type = 'square',
    gain = 0.08,
    delay = 0,
    endFreq,
  } = options;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
  }

  amp.gain.setValueAtTime(0.0001, startTime);
  amp.gain.linearRampToValueAtTime(gain, startTime + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.01);
}

function markDedicatedSound() {
  lastDedicatedSoundAt = performance.now();
}

/** Soft, subtle tactile click played anywhere on the page */
export function playSoftClick() {
  if (performance.now() - lastDedicatedSoundAt < 60) return;
  playTone(720, 0.038, {
    type: 'triangle',
    gain: 0.045,
    endFreq: 420,
  });
}

/** Retro 8-bit chime for the Page 1 START button */
export function playStartSound() {
  markDedicatedSound();
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((note, idx) => {
    playTone(note, 0.09, {
      type: 'square',
      gain: 0.07,
      delay: idx * 0.065,
    });
  });
}

/** Playful retro RPG mission-select sound for Quest cards */
export function playQuestSound() {
  markDedicatedSound();
  playTone(587.33, 0.075, { type: 'square', gain: 0.07, delay: 0 });
  playTone(880, 0.13, { type: 'square', gain: 0.075, delay: 0.07 });
}

/** Cozy menu/card switch sound for About Me <-> Skills */
export function playCardOpenSound() {
  markDedicatedSound();
  playTone(440, 0.07, { type: 'triangle', gain: 0.09, delay: 0 });
  playTone(659.25, 0.11, { type: 'triangle', gain: 0.09, delay: 0.06 });
}

/** Crisp 3D card-flip sweep for Say Cheese <-> ABC card */
export function playFlipSound() {
  markDedicatedSound();
  playTone(392, 0.12, {
    type: 'triangle',
    gain: 0.085,
    endFreq: 784,
  });
}

/** Cute retro chime for app icon hover/tap or nav links */
export function playNavBlipSound() {
  markDedicatedSound();
  playTone(698.46, 0.06, { type: 'square', gain: 0.055, delay: 0 });
  playTone(932.33, 0.08, { type: 'square', gain: 0.05, delay: 0.045 });
}

/** Retro Continue? reset fanfare */
export function playContinueSound() {
  markDedicatedSound();
  const notes = [659.25, 783.99, 1046.5];
  notes.forEach((note, idx) => {
    playTone(note, 0.1, {
      type: 'triangle',
      gain: 0.09,
      delay: idx * 0.075,
    });
  });
}

// ---------------------------------------------------------------------------
// Retro 8-bit Chiptune Background Music Sequencer
// ---------------------------------------------------------------------------

let bgmPlaying = false;
let bgmTimer: number | null = null;
let bgmStep = 0;
let bgmNextStepTime = 0;
let bgmMasterGain: GainNode | null = null;

// Cozy upbeat retro game melody (C major / A minor sunlit meadow loop, 16th/8th feel @ 132 BPM)
const STEP_DURATION = 0.17; // ~176ms per eighth-note step

// Frequency table (Hz), 0 = rest
const N = {
  R: 0,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

// 32-step cheerful 8-bit overworld loop
const MELODY_PATTERN: number[] = [
  N.E5, N.G5, N.E5, N.C5, N.D5, N.E5, N.G5, N.R,
  N.A5, N.G5, N.E5, N.C5, N.D5, N.R,  N.E5, N.D5,
  N.C5, N.E5, N.G5, N.E5, N.F5, N.E5, N.D5, N.R,
  N.G4, N.B4, N.D5, N.G5, N.E5, N.R,  N.C5, N.R,
];

const BASS_PATTERN: number[] = [
  N.C3, N.R, N.G3, N.R, N.C3, N.R, N.G3, N.R,
  N.A3, N.R, N.E3, N.R, N.G3, N.R, N.D3, N.R,
  N.F3, N.R, N.C3, N.R, N.D3, N.R, N.G3, N.R,
  N.G3, N.R, N.D3, N.R, N.C3, N.R, N.G3, N.R,
];

const ARP_PATTERN: number[] = [
  N.C4, N.E4, N.G4, N.E4, N.C4, N.E4, N.G4, N.E4,
  N.A3, N.C4, N.E4, N.C4, N.G3, N.B3, N.D4, N.B3,
  N.F3, N.A3, N.C4, N.A3, N.F3, N.A3, N.D4, N.B3,
  N.G3, N.B3, N.D4, N.B3, N.C4, N.E4, N.G4, N.E4,
];

function getBgmMasterGain(ctx: AudioContext): GainNode {
  if (!bgmMasterGain) {
    bgmMasterGain = ctx.createGain();
    bgmMasterGain.gain.setValueAtTime(0.9, ctx.currentTime);
    bgmMasterGain.connect(ctx.destination);
  }
  return bgmMasterGain;
}

function scheduleBgmNote(
  ctx: AudioContext,
  master: GainNode,
  freq: number,
  startTime: number,
  duration: number,
  type: OscillatorType,
  peakGain: number
) {
  if (freq <= 0) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  amp.gain.setValueAtTime(0.0001, startTime);
  amp.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(amp);
  amp.connect(master);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.015);
}

function schedulerTick() {
  if (!bgmPlaying) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const master = getBgmMasterGain(ctx);

  const lookahead = 0.25;
  while (bgmNextStepTime < ctx.currentTime + lookahead) {
    const step = bgmStep % MELODY_PATTERN.length;
    const t = bgmNextStepTime;

    scheduleBgmNote(ctx, master, MELODY_PATTERN[step], t, STEP_DURATION * 0.85, 'square', 0.026);
    scheduleBgmNote(ctx, master, BASS_PATTERN[step], t, STEP_DURATION * 1.4, 'triangle', 0.045);
    scheduleBgmNote(ctx, master, ARP_PATTERN[step], t, STEP_DURATION * 0.65, 'triangle', 0.016);

    bgmNextStepTime += STEP_DURATION;
    bgmStep += 1;
  }
}

export function startBgMusic(): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;

  markDedicatedSound();
  if (bgmPlaying) return true;

  const master = getBgmMasterGain(ctx);
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(0.001, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.95, ctx.currentTime + 0.12);

  bgmPlaying = true;
  bgmStep = 0;
  bgmNextStepTime = ctx.currentTime + 0.05;

  schedulerTick();
  bgmTimer = window.setInterval(schedulerTick, 80);
  return true;
}

export function stopBgMusic(): boolean {
  markDedicatedSound();
  bgmPlaying = false;
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
  if (audioCtx && bgmMasterGain) {
    const now = audioCtx.currentTime;
    bgmMasterGain.gain.cancelScheduledValues(now);
    bgmMasterGain.gain.setValueAtTime(bgmMasterGain.gain.value, now);
    bgmMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.08);
  }
  return false;
}

export function toggleBgMusic(): boolean {
  if (bgmPlaying) {
    return stopBgMusic();
  }
  return startBgMusic();
}

export function isBgMusicPlaying(): boolean {
  return bgmPlaying;
}


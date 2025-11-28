
let audioContext: AudioContext | null = null;
let isMuted = false;

const getContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
};

export const setMuted = (muted: boolean) => {
  isMuted = muted;
};

export const getMuted = () => isMuted;

const playTone = (freq: number, type: OscillatorType, duration: number, startTime: number, vol: number = 0.05) => {
  if (isMuted) return;
  const ctx = getContext();
  if (ctx.state === 'suspended') ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  // Subtle attack and release
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(vol, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);
};

export const playClick = () => {
  if (isMuted) return;
  const ctx = getContext();
  const t = ctx.currentTime;
  // Very short, high pitch "tick" - softer
  playTone(800, 'sine', 0.05, t, 0.03);
};

export const playSuccess = () => {
  if (isMuted) return;
  const ctx = getContext();
  const t = ctx.currentTime;
  // Rising major triad arpeggio - softer
  playTone(523.25, 'sine', 0.15, t, 0.08); // C5
  playTone(659.25, 'sine', 0.15, t + 0.08, 0.08); // E5
  playTone(783.99, 'sine', 0.3, t + 0.16, 0.08); // G5
};

export const playError = () => {
  if (isMuted) return;
  const ctx = getContext();
  const t = ctx.currentTime;
  // Dissonant low tone - softer
  playTone(150, 'triangle', 0.3, t, 0.05); // Changed to triangle for softer buzz
  playTone(140, 'triangle', 0.3, t + 0.1, 0.05);
};

export const playFanfare = () => {
  if (isMuted) return;
  const ctx = getContext();
  const t = ctx.currentTime;
  // Simple fanfare sequence
  playTone(523.25, 'triangle', 0.1, t, 0.08);
  playTone(523.25, 'triangle', 0.1, t + 0.15, 0.08);
  playTone(523.25, 'triangle', 0.1, t + 0.30, 0.08);
  playTone(659.25, 'triangle', 0.4, t + 0.45, 0.08); // Long E
};
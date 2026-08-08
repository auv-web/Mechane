let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

function isSoundEnabled() {
  try {
    return localStorage.getItem("mechane_sound_effects_enabled") !== "false";
  } catch {
    return true;
  }
}

function playTone(freq: number, startTime: number, durationSec: number, ctx: AudioContext, gainValue = 0.12) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(gainValue, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + durationSec);
}

export function playCorrectSound() {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  playTone(587.33, now, 0.12, ctx); // D5
  playTone(880, now + 0.1, 0.18, ctx); // A5
}

export function playIncorrectSound() {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  playTone(220, now, 0.22, ctx, 0.1); // A3
}

export function playCompleteSound() {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  playTone(523.25, now, 0.14, ctx); // C5
  playTone(659.25, now + 0.12, 0.14, ctx); // E5
  playTone(783.99, now + 0.24, 0.28, ctx); // G5
}

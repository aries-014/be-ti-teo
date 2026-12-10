export type PrenatalTrackEngineId =
  | 'lullaby-box'
  | 'mozart-dawn'
  | 'rain-stream'
  | 'moonlight-piano'
  | 'ocean-breath'
  | 'spring-flute'
  | 'vn-folk'
  | 'womb-harmony';

interface ActivePlayback {
  ctx: AudioContext;
  masterGain: GainNode;
  stepTimer: number | null;
  stopTimer: number | null;
  noiseSource: AudioBufferSourceNode | null;
  lfoOsc: OscillatorNode | null;
}

let activePlayback: ActivePlayback | null = null;

function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  return new Ctor();
}

function playSoftNote(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  durationSec: number,
  waveform: OscillatorType = 'sine',
  peakGain = 0.22
): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = waveform;
  osc.frequency.setValueAtTime(freq, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.exponentialRampToValueAtTime(peakGain, now + 0.08);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(env);
  env.connect(dest);
  osc.start(now);
  osc.stop(now + durationSec + 0.05);
}

const TRACK_NOTES: Record<
  Exclude<PrenatalTrackEngineId, 'rain-stream' | 'ocean-breath'>,
  { freqs: number[]; intervalMs: number; durationSec: number; wave: OscillatorType; bassFreq?: number }
> = {
  // Warm pentatonic music-box lullaby (C4 major pentatonic)
  'lullaby-box': {
    freqs: [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66],
    intervalMs: 750,
    durationSec: 1.5,
    wave: 'sine',
    bassFreq: 130.81,
  },
  // Mozart-inspired gentle C-major arpeggio
  'mozart-dawn': {
    freqs: [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23, 246.94, 329.63, 392.0, 523.25],
    intervalMs: 560,
    durationSec: 1.15,
    wave: 'triangle',
    bassFreq: 130.81,
  },
  // Moonlight soft chordal voicing (F major calm)
  'moonlight-piano': {
    freqs: [174.61, 220.0, 261.63, 349.23, 261.63, 220.0, 196.0, 261.63, 329.63, 261.63],
    intervalMs: 880,
    durationSec: 1.9,
    wave: 'sine',
    bassFreq: 87.31,
  },
  // Spring garden flute melody (G major airy)
  'spring-flute': {
    freqs: [392.0, 440.0, 493.88, 587.33, 493.88, 440.0, 392.0, 329.63],
    intervalMs: 680,
    durationSec: 1.35,
    wave: 'sine',
    bassFreq: 196.0,
  },
  // Vietnamese pentatonic lullaby (G-A-C-D-E)
  'vn-folk': {
    freqs: [293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66, 261.63],
    intervalMs: 780,
    durationSec: 1.6,
    wave: 'triangle',
    bassFreq: 146.83,
  },
  // Warm low womb-like rhythmic pulse (65 BPM gentle bass + harmonic)
  'womb-harmony': {
    freqs: [110.0, 110.0, 164.81, 110.0, 146.83, 110.0],
    intervalMs: 920,
    durationSec: 0.75,
    wave: 'sine',
  },
};

function startAmbientNoise(
  ctx: AudioContext,
  dest: AudioNode,
  mode: 'rain-stream' | 'ocean-breath'
): { noiseSource: AudioBufferSourceNode; lfoOsc: OscillatorNode | null } {
  const bufferSize = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    // Brown-like smoothed noise for soothing water/rain texture
    data[i] = (lastOut + 0.025 * white) / 1.025;
    lastOut = data[i];
    data[i] *= 2.8;
  }

  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = buffer;
  noiseSource.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = mode === 'rain-stream' ? 680 : 420;

  const modGain = ctx.createGain();
  modGain.gain.value = mode === 'rain-stream' ? 0.35 : 0.28;

  let lfoOsc: OscillatorNode | null = null;
  if (mode === 'ocean-breath') {
    // 14s gentle breathing wave cycle (~4s in / 4s hold / 6s out)
    lfoOsc = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfoOsc.type = 'sine';
    lfoOsc.frequency.value = 0.08;
    lfoDepth.gain.value = 0.16;
    lfoOsc.connect(lfoDepth);
    lfoDepth.connect(modGain.gain);
    lfoOsc.start();
  }

  noiseSource.connect(filter);
  filter.connect(modGain);
  modGain.connect(dest);
  noiseSource.start();

  return { noiseSource, lfoOsc };
}

export function stopPrenatalAudio(): void {
  if (!activePlayback) return;
  const { ctx, stepTimer, stopTimer, noiseSource, lfoOsc } = activePlayback;
  activePlayback = null;

  if (stepTimer !== null) window.clearInterval(stepTimer);
  if (stopTimer !== null) window.clearTimeout(stopTimer);
  try {
    noiseSource?.stop();
  } catch {
    // ignore already stopped
  }
  try {
    lfoOsc?.stop();
  } catch {
    // ignore already stopped
  }
  try {
    void ctx.close();
  } catch {
    // ignore close error
  }
}

/**
 * Starts a gentle, volume-capped prenatal audio track via Web Audio API.
 * Returns false if Web Audio is unsupported in the current environment.
 */
export function startPrenatalAudio(
  engineId: PrenatalTrackEngineId,
  volumeLevel: number,
  durationMinutes: number,
  onAutoStop?: () => void
): boolean {
  stopPrenatalAudio();

  const ctx = createAudioContext();
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }

  // Cap output strictly so audio stays soft and safe (< 0.25 master gain)
  const clampedVol = Math.max(0.05, Math.min(1, volumeLevel));
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(clampedVol * 0.24, ctx.currentTime + 0.6);

  const warmFilter = ctx.createBiquadFilter();
  warmFilter.type = 'lowpass';
  warmFilter.frequency.value = 1150;
  warmFilter.connect(masterGain);
  masterGain.connect(ctx.destination);

  let stepTimer: number | null = null;
  let noiseSource: AudioBufferSourceNode | null = null;
  let lfoOsc: OscillatorNode | null = null;

  if (engineId === 'rain-stream' || engineId === 'ocean-breath') {
    const ambient = startAmbientNoise(ctx, warmFilter, engineId);
    noiseSource = ambient.noiseSource;
    lfoOsc = ambient.lfoOsc;
  } else {
    const pattern = TRACK_NOTES[engineId];
    let step = 0;
    const tick = () => {
      const freq = pattern.freqs[step % pattern.freqs.length];
      playSoftNote(ctx, warmFilter, freq, pattern.durationSec, pattern.wave, 0.22);
      if (pattern.bassFreq && step % 4 === 0) {
        playSoftNote(ctx, warmFilter, pattern.bassFreq, pattern.durationSec * 1.4, 'sine', 0.14);
      }
      step += 1;
    };
    tick();
    stepTimer = window.setInterval(tick, pattern.intervalMs);
  }

  const stopTimer =
    durationMinutes > 0
      ? window.setTimeout(() => {
          stopPrenatalAudio();
          onAutoStop?.();
        }, durationMinutes * 60 * 1000)
      : null;

  activePlayback = {
    ctx,
    masterGain,
    stepTimer,
    stopTimer,
    noiseSource,
    lfoOsc,
  };
  return true;
}

export function setPrenatalAudioVolume(volumeLevel: number): void {
  if (!activePlayback) return;
  const clamped = Math.max(0.05, Math.min(1, volumeLevel));
  const { ctx, masterGain } = activePlayback;
  masterGain.gain.setTargetAtTime(clamped * 0.24, ctx.currentTime, 0.15);
}

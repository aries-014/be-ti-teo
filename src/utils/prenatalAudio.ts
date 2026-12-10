export type PrenatalTrackEngineId =
  | 'ru-con-nam-bo'
  | 'ru-con-bac-bo'
  | 'beo-dat-may-troi'
  | 'ly-cay-bong'
  | 'hue-dan-bau'
  | 'mozart-twinkle'
  | 'mozart-k448'
  | 'mozart-nachtmusik'
  | 'mozart-clarinet-adagio'
  | 'mozart-k467'
  | 'mozart-lullaby'
  | 'violin-vivaldi-spring'
  | 'violin-ave-maria'
  | 'violin-canon-d'
  | 'violin-bach-air'
  | 'violin-thais'
  | 'violin-traumerei'
  | 'brahms-lullaby'
  | 'debussy-clair'
  | 'rain-stream'
  | 'ocean-breath'
  | 'womb-harmony';

type InstrumentProfile = 'harp' | 'violin' | 'piano' | 'flute' | 'womb';

interface MelodyPattern {
  profile: InstrumentProfile;
  stepSec: number;
  notes: readonly string[];
  bassCycle?: readonly string[];
}

const SAMPLE_RATE = 22050;

const NOTE_FREQ: Record<string, number> = {
  A2: 110.0, Bb2: 116.54, B2: 123.47,
  C3: 130.81, 'C#3': 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, 'F#3': 185.0, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, 'C#4': 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, 'F#4': 369.99, G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, 'C#5': 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, 'F#5': 739.99, G5: 783.99, A5: 880.0,
};

const MELODIES: Record<Exclude<PrenatalTrackEngineId, 'rain-stream' | 'ocean-breath'>, MelodyPattern> = {
  // === DÂN CA RU CON & NGŨ CUNG VIỆT NAM ===
  'ru-con-nam-bo': {
    profile: 'flute',
    stepSec: 0.62,
    notes: ['G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', '-', 'D4'],
    bassCycle: ['C3', 'G3', 'A3', 'G3'],
  },
  'ru-con-bac-bo': {
    profile: 'harp',
    stepSec: 0.58,
    notes: ['D4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4'],
    bassCycle: ['G3', 'D3', 'C3', 'G3'],
  },
  'beo-dat-may-troi': {
    profile: 'flute',
    stepSec: 0.68,
    notes: ['E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', '-'],
    bassCycle: ['A3', 'E3', 'G3', 'C3'],
  },
  'ly-cay-bong': {
    profile: 'harp',
    stepSec: 0.52,
    notes: ['C4', 'E4', 'G4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4', '-'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'hue-dan-bau': {
    profile: 'flute',
    stepSec: 0.72,
    notes: ['D4', 'F4', 'G4', 'A4', 'G4', 'F4', 'D4', 'C4', 'D4', 'G4', 'A4', 'C5', 'A4', 'G4', 'F4', 'D4'],
    bassCycle: ['D3', 'A3', 'G3', 'D3'],
  },

  // === TUYỂN TẬP MOZART ===
  'mozart-twinkle': {
    profile: 'piano',
    stepSec: 0.5,
    notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', '-', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4', '-'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'mozart-k448': {
    profile: 'piano',
    stepSec: 0.48,
    notes: ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'G4', 'B4', 'D5', 'B4', 'A4', 'G4', 'F#4', 'A4', 'E4', 'D4'],
    bassCycle: ['D3', 'G3', 'A3', 'D3'],
  },
  'mozart-nachtmusik': {
    profile: 'violin',
    stepSec: 0.56,
    notes: ['C4', 'E4', 'G4', 'E4', 'F4', 'A4', 'G4', '-', 'E4', 'G4', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'mozart-clarinet-adagio': {
    profile: 'flute',
    stepSec: 0.68,
    notes: ['A4', 'G4', 'F#4', 'D4', 'E4', 'F#4', 'G4', 'E4', 'F#4', 'A4', 'D5', 'C#5', 'B4', 'A4', 'G4', 'F#4'],
    bassCycle: ['D3', 'A3', 'G3', 'D3'],
  },
  'mozart-k467': {
    profile: 'piano',
    stepSec: 0.6,
    notes: ['F4', 'A4', 'C5', 'A4', 'Bb4', 'G4', 'E4', 'C4', 'F4', 'A4', 'C5', 'D5', 'C5', 'Bb4', 'A4', 'G4'],
    bassCycle: ['F3', 'Bb3', 'C3', 'F3'],
  },
  'mozart-lullaby': {
    profile: 'harp',
    stepSec: 0.6,
    notes: ['G4', 'E4', 'E4', 'F4', 'D4', 'D4', 'C4', 'E4', 'G4', 'C5', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'],
    bassCycle: ['C3', 'G3', 'F3', 'C3'],
  },

  // === TUYỂN TẬP VIOLIN & NHẠC DÂY ===
  'violin-vivaldi-spring': {
    profile: 'violin',
    stepSec: 0.58,
    notes: ['E4', 'Ab4', 'B4', 'B4', 'A4', 'Ab4', 'F#4', 'E4', 'E4', 'A4', 'B4', 'C#5', 'B4', 'A4', 'Ab4', 'E4'],
    bassCycle: ['E3', 'A3', 'B3', 'E3'],
  },
  'violin-ave-maria': {
    profile: 'violin',
    stepSec: 0.72,
    notes: ['C4', 'D4', 'E4', 'G4', 'F4', 'E4', 'D4', 'C4', 'A4', 'G4', 'F4', 'E4', 'D4', 'E4', 'C4', '-'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'violin-canon-d': {
    profile: 'violin',
    stepSec: 0.62,
    notes: ['F#5', 'E5', 'D5', 'C#5', 'B4', 'A4', 'B4', 'C#5', 'D5', 'C#5', 'B4', 'A4', 'G4', 'F#4', 'G4', 'E4'],
    bassCycle: ['D3', 'A2', 'B2', 'F#3'],
  },
  'violin-bach-air': {
    profile: 'violin',
    stepSec: 0.74,
    notes: ['E4', 'F#4', 'G4', 'A4', 'B4', 'A4', 'G4', 'F#4', 'E4', 'D4', 'C4', 'B3', 'C4', 'D4', 'E4', '-'],
    bassCycle: ['C3', 'B2', 'A2', 'G3'],
  },
  'violin-thais': {
    profile: 'violin',
    stepSec: 0.68,
    notes: ['F#4', 'A4', 'D5', 'F#5', 'E5', 'D5', 'B4', 'A4', 'G4', 'B4', 'E5', 'D5', 'C#5', 'A4', 'F#4', '-'],
    bassCycle: ['D3', 'G3', 'A3', 'D3'],
  },
  'violin-traumerei': {
    profile: 'violin',
    stepSec: 0.66,
    notes: ['C4', 'F4', 'E4', 'F4', 'A4', 'C5', 'F5', 'D5', 'C5', 'Bb4', 'A4', 'G4', 'A4', 'F4', 'E4', 'F4'],
    bassCycle: ['F3', 'Bb3', 'C3', 'F3'],
  },

  // === HÁT RU QUỐC TẾ & THƯ GIÃN ===
  'brahms-lullaby': {
    profile: 'harp',
    stepSec: 0.58,
    notes: ['E4', 'E4', 'G4', 'E4', 'E4', 'G4', 'E4', 'G4', 'C5', 'B4', 'A4', 'A4', 'G4', 'D4', 'E4', 'F4'],
    bassCycle: ['C3', 'G3', 'F3', 'C3'],
  },
  'debussy-clair': {
    profile: 'piano',
    stepSec: 0.7,
    notes: ['F4', 'C#4', 'Eb4', 'C#4', 'C4', 'Bb3', 'Ab3', 'Bb3', 'C4', 'Eb4', 'F4', 'Ab4', 'F4', 'Eb4', 'C#4', 'C4'],
    bassCycle: ['F3', 'Bb3', 'Eb3', 'Ab3'],
  },
  'womb-harmony': {
    profile: 'womb',
    stepSec: 0.96,
    notes: ['A2', 'A2', 'A2', 'A2', 'A2', 'A2', 'A2', 'A2'],
  },
};

function renderInstrumentNote(
  buffer: Float32Array,
  startSample: number,
  durSamples: number,
  freq: number,
  profile: InstrumentProfile,
  amp: number
): void {
  const len = buffer.length;
  const twoPi = Math.PI * 2;
  const attackSamples =
    profile === 'violin'
      ? Math.min(durSamples * 0.25, Math.floor(0.14 * SAMPLE_RATE))
      : profile === 'flute'
        ? Math.min(durSamples * 0.2, Math.floor(0.09 * SAMPLE_RATE))
        : Math.floor(0.018 * SAMPLE_RATE);

  for (let i = 0; i < durSamples; i++) {
    const idx = (startSample + i) % len;
    const t = i / SAMPLE_RATE;
    const normT = i / durSamples;

    let env = 1;
    if (i < attackSamples) {
      env = i / Math.max(1, attackSamples);
    } else if (profile === 'piano' || profile === 'harp') {
      env = Math.exp(-3.4 * (normT - attackSamples / durSamples));
    } else {
      const releaseStart = 0.75;
      if (normT > releaseStart) {
        env = Math.max(0, 1 - (normT - releaseStart) / (1 - releaseStart));
      }
    }

    let sample = 0;
    if (profile === 'violin') {
      const vib = 1 + 0.0038 * Math.sin(twoPi * 5.4 * t);
      const w = twoPi * freq * vib * t;
      sample =
        0.62 * Math.sin(w) +
        0.28 * Math.sin(2 * w) +
        0.14 * Math.sin(3 * w) +
        0.06 * Math.sin(4 * w);
    } else if (profile === 'flute') {
      const vib = 1 + 0.0028 * Math.sin(twoPi * 4.5 * t);
      const w = twoPi * freq * vib * t;
      sample = 0.8 * Math.sin(w) + 0.16 * Math.sin(2 * w) + 0.04 * Math.sin(3 * w);
    } else if (profile === 'piano') {
      const w = twoPi * freq * t;
      sample =
        0.72 * Math.sin(w) +
        0.24 * Math.sin(2 * w) * Math.exp(-2.5 * t) +
        0.1 * Math.sin(3 * w) * Math.exp(-4.0 * t);
    } else {
      // harp / music box
      const w = twoPi * freq * t;
      sample = 0.78 * Math.sin(w) + 0.2 * Math.sin(2 * w) + 0.05 * Math.sin(3 * w);
    }

    buffer[idx] += sample * env * amp;
  }
}

/** Synthesizes seamless PCM float samples (-1..1) for any track engine. */
export function synthesizePrenatalSamples(engineId: PrenatalTrackEngineId): Float32Array {
  if (engineId === 'rain-stream') {
    const totalSamples = SAMPLE_RATE * 10;
    const buf = new Float32Array(totalSamples);
    let seed = 1337;
    let brown = 0;
    for (let i = 0; i < totalSamples; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const white = (seed / 0xffffffff) * 2 - 1;
      brown = (brown + 0.04 * white) / 1.04;
      const crossFade = 0.85 + 0.15 * Math.sin((Math.PI * 2 * i) / totalSamples);
      buf[i] = brown * 2.2 * crossFade;
    }
    return normalizeAudioBuffer(buf, 0.72);
  }

  if (engineId === 'ocean-breath') {
    const totalSamples = SAMPLE_RATE * 14; // 14s 4-4-6 breath wave cycle
    const buf = new Float32Array(totalSamples);
    let seed = 4242;
    let brown = 0;
    for (let i = 0; i < totalSamples; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const white = (seed / 0xffffffff) * 2 - 1;
      brown = (brown + 0.03 * white) / 1.03;
      const phase = (i / totalSamples) * Math.PI * 2;
      const waveEnv = 0.35 + 0.65 * (0.5 - 0.5 * Math.cos(phase));
      buf[i] = brown * 2.4 * waveEnv;
    }
    return normalizeAudioBuffer(buf, 0.74);
  }

  const pattern = MELODIES[engineId];
  if (pattern.profile === 'womb') {
    // 8 cycles of ~62 BPM double lub-dub maternal heartbeat + warm pad
    const beatSamples = Math.floor(pattern.stepSec * SAMPLE_RATE);
    const totalSamples = beatSamples * pattern.notes.length;
    const buf = new Float32Array(totalSamples);
    for (let b = 0; b < pattern.notes.length; b++) {
      const baseIdx = b * beatSamples;
      const dubIdx = baseIdx + Math.floor(0.24 * SAMPLE_RATE);
      for (let i = 0; i < Math.floor(0.18 * SAMPLE_RATE); i++) {
        const t = i / SAMPLE_RATE;
        const env = Math.sin((Math.PI * i) / (0.18 * SAMPLE_RATE));
        const thump = Math.sin(Math.PI * 2 * 56 * t) * 0.7 + Math.sin(Math.PI * 2 * 85 * t) * 0.3;
        buf[(baseIdx + i) % totalSamples] += thump * env * 0.65;
        buf[(dubIdx + i) % totalSamples] += thump * env * 0.45;
      }
    }
    for (let i = 0; i < totalSamples; i++) {
      const t = i / SAMPLE_RATE;
      buf[i] += 0.14 * Math.sin(Math.PI * 2 * 110 * t) + 0.08 * Math.sin(Math.PI * 2 * 164.81 * t);
    }
    return normalizeAudioBuffer(buf, 0.76);
  }

  const stepSamples = Math.floor(pattern.stepSec * SAMPLE_RATE);
  const totalSamples = stepSamples * pattern.notes.length;
  const buf = new Float32Array(totalSamples);

  pattern.notes.forEach((noteName, stepIdx) => {
    const startSample = stepIdx * stepSamples;
    const freq = NOTE_FREQ[noteName];
    if (freq) {
      const noteLen = Math.floor(stepSamples * 1.45);
      renderInstrumentNote(buf, startSample, noteLen, freq, pattern.profile, 0.48);
    }

    if (pattern.bassCycle && stepIdx % 4 === 0) {
      const bassNote = pattern.bassCycle[Math.floor(stepIdx / 4) % pattern.bassCycle.length];
      const bassFreq = NOTE_FREQ[bassNote];
      if (bassFreq) {
        const bassLen = stepSamples * 4;
        renderInstrumentNote(buf, startSample, bassLen, bassFreq, 'harp', 0.24);
      }
    }
  });

  // Warm 2-tap room reverb inside the seamless loop
  const tap1 = Math.floor(0.15 * SAMPLE_RATE);
  const tap2 = Math.floor(0.28 * SAMPLE_RATE);
  const wet = new Float32Array(totalSamples);
  for (let i = 0; i < totalSamples; i++) {
    const d1 = buf[(i - tap1 + totalSamples) % totalSamples];
    const d2 = buf[(i - tap2 + totalSamples) % totalSamples];
    wet[i] = buf[i] + 0.2 * d1 + 0.11 * d2;
  }

  return normalizeAudioBuffer(wet, 0.78);
}

function normalizeAudioBuffer(buf: Float32Array, targetPeak: number): Float32Array {
  let maxAbs = 0;
  for (let i = 0; i < buf.length; i++) {
    const a = Math.abs(buf[i]);
    if (a > maxAbs) maxAbs = a;
  }
  if (maxAbs < 1e-6) return buf;
  const scale = targetPeak / maxAbs;
  for (let i = 0; i < buf.length; i++) {
    buf[i] *= scale;
  }
  return buf;
}

/** Encodes an already-synthesized float PCM sample array (-1..1) into a 16-bit PCM WAV byte array. */
export function encodeSamplesToWav(samples: Float32Array): Uint8Array {
  const dataBytes = samples.length * 2;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);

  const writeAscii = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // Bits per sample
  writeAscii(36, 'data');
  view.setUint32(40, dataBytes, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, Math.round(clamped * 32767), true);
    offset += 2;
  }

  return new Uint8Array(buffer);
}

/** Synthesizes and encodes a track into a standard 16-bit PCM WAV byte array. */
export function buildWavBytes(engineId: PrenatalTrackEngineId): Uint8Array {
  return encodeSamplesToWav(synthesizePrenatalSamples(engineId));
}

const wavUrlCache = new Map<PrenatalTrackEngineId, string>();

export function getOrCreateTrackWavUrl(engineId: PrenatalTrackEngineId): string {
  const cached = wavUrlCache.get(engineId);
  if (cached) return cached;
  const bytes = buildWavBytes(engineId);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'audio/wav' });
  const url = URL.createObjectURL(blob);
  wavUrlCache.set(engineId, url);
  return url;
}

interface ActiveMediaSession {
  audio: HTMLAudioElement;
  stopTimer: number | null;
}

let activeMedia: ActiveMediaSession | null = null;

export function stopPrenatalAudio(): void {
  if (!activeMedia) return;
  const { audio, stopTimer } = activeMedia;
  activeMedia = null;
  if (stopTimer !== null) window.clearTimeout(stopTimer);
  try {
    audio.pause();
    audio.currentTime = 0;
  } catch {
    // ignore cleanup error
  }
}

export async function startPrenatalAudio(
  engineId: PrenatalTrackEngineId,
  volumeLevel: number,
  durationMinutes: number,
  onAutoStop?: () => void
): Promise<boolean> {
  stopPrenatalAudio();

  if (typeof Audio === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
    return false;
  }

  try {
    const url = getOrCreateTrackWavUrl(engineId);
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = Math.max(0.05, Math.min(1, volumeLevel));

    const stopTimer =
      durationMinutes > 0
        ? window.setTimeout(() => {
            stopPrenatalAudio();
            onAutoStop?.();
          }, durationMinutes * 60 * 1000)
        : null;

    activeMedia = { audio, stopTimer };
    await audio.play();
    return true;
  } catch {
    stopPrenatalAudio();
    return false;
  }
}

export function setPrenatalAudioVolume(volumeLevel: number): void {
  if (!activeMedia) return;
  activeMedia.audio.volume = Math.max(0.05, Math.min(1, volumeLevel));
}

export function getActivePrenatalAudioElement(): HTMLAudioElement | null {
  return activeMedia?.audio ?? null;
}

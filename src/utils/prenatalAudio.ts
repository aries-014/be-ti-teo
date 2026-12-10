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
  stepMs: number;
  notes: readonly string[]; // Note names like 'C4', 'Eb4', 'F#4', or '-' for rest
  bassCycle?: readonly string[];
}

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
    stepMs: 680,
    notes: ['G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', '-', 'D4'],
    bassCycle: ['C3', 'G3', 'A3', 'G3'],
  },
  'ru-con-bac-bo': {
    profile: 'harp',
    stepMs: 640,
    notes: ['D4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4'],
    bassCycle: ['G3', 'D3', 'C3', 'G3'],
  },
  'beo-dat-may-troi': {
    profile: 'flute',
    stepMs: 740,
    notes: ['E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', '-'],
    bassCycle: ['A3', 'E3', 'G3', 'C3'],
  },
  'ly-cay-bong': {
    profile: 'harp',
    stepMs: 560,
    notes: ['C4', 'E4', 'G4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', 'D4', 'E4', 'G4', 'E4', 'D4', 'C4', '-'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'hue-dan-bau': {
    profile: 'flute',
    stepMs: 780,
    notes: ['D4', 'F4', 'G4', 'A4', 'G4', 'F4', 'D4', 'C4', 'D4', 'G4', 'A4', 'C5', 'A4', 'G4', 'F4', 'D4'],
    bassCycle: ['D3', 'A3', 'G3', 'D3'],
  },

  // === TUYỂN TẬP MOZART ===
  'mozart-twinkle': {
    profile: 'piano',
    stepMs: 540,
    notes: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', '-', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4', '-'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'mozart-k448': {
    profile: 'piano',
    stepMs: 520,
    notes: ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'G4', 'B4', 'D5', 'B4', 'A4', 'G4', 'F#4', 'A4', 'E4', 'D4'],
    bassCycle: ['D3', 'G3', 'A3', 'D3'],
  },
  'mozart-nachtmusik': {
    profile: 'violin',
    stepMs: 600,
    notes: ['C4', 'E4', 'G4', 'E4', 'F4', 'A4', 'G4', '-', 'E4', 'G4', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'mozart-clarinet-adagio': {
    profile: 'flute',
    stepMs: 760,
    notes: ['A4', 'G4', 'F#4', 'D4', 'E4', 'F#4', 'G4', 'E4', 'F#4', 'A4', 'D5', 'C#5', 'B4', 'A4', 'G4', 'F#4'],
    bassCycle: ['D3', 'A3', 'G3', 'D3'],
  },
  'mozart-k467': {
    profile: 'piano',
    stepMs: 650,
    notes: ['F4', 'A4', 'C5', 'A4', 'Bb4', 'G4', 'E4', 'C4', 'F4', 'A4', 'C5', 'D5', 'C5', 'Bb4', 'A4', 'G4'],
    bassCycle: ['F3', 'Bb3', 'C3', 'F3'],
  },
  'mozart-lullaby': {
    profile: 'harp',
    stepMs: 660,
    notes: ['G4', 'E4', 'E4', 'F4', 'D4', 'D4', 'C4', 'E4', 'G4', 'C5', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'],
    bassCycle: ['C3', 'G3', 'F3', 'C3'],
  },

  // === TUYỂN TẬP VIOLIN & NHẠC DÂY ===
  'violin-vivaldi-spring': {
    profile: 'violin',
    stepMs: 620,
    notes: ['E4', 'G#4', 'B4', 'B4', 'A4', 'G#4', 'F#4', 'E4', 'E4', 'A4', 'B4', 'C#5', 'B4', 'A4', 'G#4', 'E4'].map((n) =>
      n === 'G#4' ? 'Ab4' : n === 'C#5' ? 'C#5' : n
    ),
    bassCycle: ['E3', 'A3', 'B3', 'E3'],
  },
  'violin-ave-maria': {
    profile: 'violin',
    stepMs: 780,
    notes: ['C4', 'D4', 'E4', 'G4', 'F4', 'E4', 'D4', 'C4', 'A4', 'G4', 'F4', 'E4', 'D4', 'E4', 'C4', '-'],
    bassCycle: ['C3', 'F3', 'G3', 'C3'],
  },
  'violin-canon-d': {
    profile: 'violin',
    stepMs: 680,
    notes: ['F#5', 'E5', 'D5', 'C#5', 'B4', 'A4', 'B4', 'C#5', 'D5', 'C#5', 'B4', 'A4', 'G4', 'F#4', 'G4', 'E4'],
    bassCycle: ['D3', 'A2', 'B2', 'F#3', 'G3', 'D3', 'G3', 'A3'],
  },
  'violin-bach-air': {
    profile: 'violin',
    stepMs: 820,
    notes: ['E4', 'F#4', 'G4', 'A4', 'B4', 'A4', 'G4', 'F#4', 'E4', 'D4', 'C4', 'B3', 'C4', 'D4', 'E4', '-'],
    bassCycle: ['C3', 'B2', 'A2', 'G3'],
  },
  'violin-thais': {
    profile: 'violin',
    stepMs: 750,
    notes: ['F#4', 'A4', 'D5', 'F#5', 'E5', 'D5', 'B4', 'A4', 'G4', 'B4', 'E5', 'D5', 'C#5', 'A4', 'F#4', '-'],
    bassCycle: ['D3', 'G3', 'A3', 'D3'],
  },
  'violin-traumerei': {
    profile: 'violin',
    stepMs: 720,
    notes: ['C4', 'F4', 'E4', 'F4', 'A4', 'C5', 'F5', 'D5', 'C5', 'Bb4', 'A4', 'G4', 'A4', 'F4', 'E4', 'F4'],
    bassCycle: ['F3', 'Bb3', 'C3', 'F3'],
  },

  // === HÁT RU QUỐC TẾ & THƯ GIÃN ===
  'brahms-lullaby': {
    profile: 'harp',
    stepMs: 640,
    notes: ['E4', 'E4', 'G4', 'E4', 'E4', 'G4', 'E4', 'G4', 'C5', 'B4', 'A4', 'A4', 'G4', 'D4', 'E4', 'F4'],
    bassCycle: ['C3', 'G3', 'F3', 'C3'],
  },
  'debussy-clair': {
    profile: 'piano',
    stepMs: 760,
    notes: ['F4', 'Db4' in NOTE_FREQ ? 'Db4' : 'C#4', 'Eb4', 'C#4', 'C4', 'Bb3', 'Ab3', 'Bb3', 'C4', 'Eb4', 'F4', 'Ab4', 'F4', 'Eb4', 'C#4', 'C4'],
    bassCycle: ['F3', 'Bb3', 'Eb3', 'Ab3'],
  },
  'womb-harmony': {
    profile: 'womb',
    stepMs: 920,
    notes: ['A2', 'A2', 'E3', 'A2', 'D3', 'A2'],
  },
};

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

function playProfileNote(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  durationSec: number,
  profile: InstrumentProfile,
  isBass = false
): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();

  if (isBass || profile === 'womb') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(profile === 'womb' ? 0.24 : 0.13, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(env);
    env.connect(dest);
    osc.start(now);
    osc.stop(now + durationSec + 0.06);
    return;
  }

  if (profile === 'violin') {
    // Warm bowed string: filtered sawtooth + gentle sine body + subtle vibrato
    const bodyOsc = ctx.createOscillator();
    osc.type = 'sawtooth';
    bodyOsc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    bodyOsc.frequency.setValueAtTime(freq, now);

    const vibrato = ctx.createOscillator();
    const vibDepth = ctx.createGain();
    vibrato.frequency.value = 5.2;
    vibDepth.gain.value = 2.6;
    vibrato.connect(vibDepth);
    vibDepth.connect(osc.frequency);
    vibDepth.connect(bodyOsc.frequency);

    const stringFilter = ctx.createBiquadFilter();
    stringFilter.type = 'lowpass';
    stringFilter.frequency.value = 920;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.18);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(stringFilter);
    bodyOsc.connect(stringFilter);
    stringFilter.connect(env);
    env.connect(dest);

    osc.start(now);
    bodyOsc.start(now);
    vibrato.start(now);
    osc.stop(now + durationSec + 0.06);
    bodyOsc.stop(now + durationSec + 0.06);
    vibrato.stop(now + durationSec + 0.06);
    return;
  }

  if (profile === 'flute') {
    osc.type = 'sine';
    const overtone = ctx.createOscillator();
    overtone.type = 'triangle';
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.22;

    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.2, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(dest);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.06);
    overtone.stop(now + durationSec + 0.06);
    return;
  }

  if (profile === 'piano') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.15);
    osc.connect(env);
    env.connect(dest);
    osc.start(now);
    osc.stop(now + durationSec * 1.2 + 0.06);
    return;
  }

  // harp / lullaby music box
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.22, now + 0.04);
  env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.3);
  osc.connect(env);
  env.connect(dest);
  osc.start(now);
  osc.stop(now + durationSec * 1.35 + 0.06);
}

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
    // ignore
  }
  try {
    lfoOsc?.stop();
  } catch {
    // ignore
  }
  try {
    void ctx.close();
  } catch {
    // ignore
  }
}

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

  const clampedVol = Math.max(0.05, Math.min(1, volumeLevel));
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  masterGain.gain.linearRampToValueAtTime(clampedVol * 0.24, ctx.currentTime + 0.6);

  const warmFilter = ctx.createBiquadFilter();
  warmFilter.type = 'lowpass';
  warmFilter.frequency.value = 1180;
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
    const pattern = MELODIES[engineId];
    let step = 0;
    const durationSec = (pattern.stepMs / 1000) * 1.65;
    const tick = () => {
      const note = pattern.notes[step % pattern.notes.length];
      const freq = NOTE_FREQ[note];
      if (freq) {
        playProfileNote(ctx, warmFilter, freq, durationSec, pattern.profile, false);
      }
      if (pattern.bassCycle && step % 4 === 0) {
        const bassNote = pattern.bassCycle[Math.floor(step / 4) % pattern.bassCycle.length];
        const bassFreq = NOTE_FREQ[bassNote];
        if (bassFreq) {
          playProfileNote(ctx, warmFilter, bassFreq, durationSec * 1.6, pattern.profile, true);
        }
      }
      step += 1;
    };
    tick();
    stepTimer = window.setInterval(tick, pattern.stepMs);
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

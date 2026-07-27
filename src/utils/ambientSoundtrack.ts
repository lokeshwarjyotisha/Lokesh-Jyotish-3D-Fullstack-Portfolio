// Web Audio API Generative Sci-Fi Ambient Soundtrack Engine

let audioCtx: AudioContext | null = null;
let isPlaying = false;
let masterGain: GainNode | null = null;
let oscillators: OscillatorNode[] = [];
let lfo: OscillatorNode | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export const isAmbientPlaying = (): boolean => isPlaying;

export const toggleAmbientSoundtrack = (): boolean => {
  if (isPlaying) {
    stopAmbientSoundtrack();
    return false;
  } else {
    startAmbientSoundtrack();
    return true;
  }
};

export const startAmbientSoundtrack = () => {
  if (isPlaying) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 3); // Soft fade-in

    // Lowpass Filter for warm ambient feel
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, ctx.currentTime);

    // LFO to slowly modulate filter frequency (breathing effect)
    lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // 12-second slow breath

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(150, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Ambient Chord Frequencies: C2, G2, C3, Eb3, G3, Bb3 (C minor 7th ambient pad)
    const chordFrequencies = [65.41, 98.0, 130.81, 155.56, 196.0, 233.08];

    oscillators = chordFrequencies.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Slight detune for spatial thickness
      const detuneAmount = (idx - 2.5) * 4;
      osc.detune.setValueAtTime(detuneAmount, ctx.currentTime);

      oscGain.gain.setValueAtTime(0.08 / chordFrequencies.length, ctx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();

      return osc;
    });

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    isPlaying = true;
  } catch (e) {
    // Audio context error
  }
};

export const stopAmbientSoundtrack = () => {
  if (!isPlaying || !audioCtx || !masterGain) return;
  try {
    // Fade out
    masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.5);
    setTimeout(() => {
      oscillators.forEach(osc => {
        try { osc.stop(); } catch(e){}
      });
      oscillators = [];
      if (lfo) {
        try { lfo.stop(); } catch(e){}
        lfo = null;
      }
      isPlaying = false;
    }, 1500);
  } catch (e) {
    isPlaying = false;
  }
};

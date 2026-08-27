// High Quality Web Audio Synthesizer for acoustic birthday melody + sound effects
// Completely offline, no external audio files required, ultra responsive.

class AmbientAudioPlayer {
  private audioCtx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timerId: number | null = null;

  private initContext() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtxClass();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Play a soft acoustic bell / kalimba / piano note
  private playNote(freq: number, duration: number, delay: number, gainValue = 0.08) {
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const startTime = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(gainValue, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, startTime);

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  // Melodic birthday music box loop in F Major / D Minor (warm, relaxing, acoustic)
  private playMelodyLoop() {
    if (!this.isPlaying) return;

    const notes = [
      { f: 349.23, d: 0.8 }, // F4
      { f: 349.23, d: 0.8 }, // F4
      { f: 392.00, d: 1.4 }, // G4
      { f: 349.23, d: 1.4 }, // F4
      { f: 466.16, d: 1.4 }, // Bb4
      { f: 440.00, d: 2.2 }, // A4

      { f: 349.23, d: 0.8 }, // F4
      { f: 349.23, d: 0.8 }, // F4
      { f: 392.00, d: 1.4 }, // G4
      { f: 349.23, d: 1.4 }, // F4
      { f: 523.25, d: 1.4 }, // C5
      { f: 466.16, d: 2.2 }, // Bb4

      { f: 349.23, d: 0.8 }, // F4
      { f: 349.23, d: 0.8 }, // F4
      { f: 698.46, d: 1.4 }, // F5
      { f: 587.33, d: 1.4 }, // D5
      { f: 466.16, d: 1.4 }, // Bb4
      { f: 440.00, d: 1.4 }, // A4
      { f: 392.00, d: 2.0 }, // G4

      { f: 622.25, d: 0.8 }, // Eb5
      { f: 622.25, d: 0.8 }, // Eb5
      { f: 587.33, d: 1.4 }, // D5
      { f: 466.16, d: 1.4 }, // Bb4
      { f: 523.25, d: 1.4 }, // C5
      { f: 466.16, d: 3.0 }, // Bb4
    ];

    let currentDelay = 0;
    const tempo = 0.46;

    notes.forEach((note) => {
      this.playNote(note.f, note.d, currentDelay, 0.08);
      if (Math.random() > 0.4) {
        this.playNote(note.f * 0.5, note.d * 1.6, currentDelay, 0.035);
      }
      currentDelay += tempo;
    });

    const totalLoopDuration = (currentDelay + 1.5) * 1000;

    this.timerId = window.setTimeout(() => {
      if (this.isPlaying) {
        this.playMelodyLoop();
      }
    }, totalLoopDuration);
  }

  public toggle(): boolean {
    this.initContext();
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    this.initContext();
    this.isPlaying = true;
    this.playMelodyLoop();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public getPlayingState(): boolean {
    return this.isPlaying;
  }

  // Sound effect: Magical chime
  public playChime() {
    try {
      this.initContext();
      if (!this.audioCtx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        this.playNote(freq, 1.2, idx * 0.07, 0.07);
      });
    } catch {
      // Ignore
    }
  }

  // Sound effect: Gentle candle blow
  public playBlowSound() {
    try {
      this.initContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const bufferSize = ctx.sampleRate * 0.7;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(360, ctx.currentTime);
      filter.Q.setValueAtTime(1.8, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();
    } catch {
      // Ignore
    }
  }

  // Sound effect: Wax seal pop / unbox
  public playPopSound() {
    try {
      this.initContext();
      if (!this.audioCtx) return;
      const ctx = this.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {
      // Ignore
    }
  }

  // Sound effect: Turkish oud / string acoustic pluck
  public playTurkishSnippet() {
    try {
      this.initContext();
      if (!this.audioCtx) return;
      // Rast / Hijaz melodic progression notes: D4, Eb4, F#4, G4, A4
      const notes = [293.66, 311.13, 369.99, 392.0, 440.0, 392.0, 369.99, 293.66];
      notes.forEach((freq, idx) => {
        this.playNote(freq, 0.8, idx * 0.18, 0.08);
      });
    } catch {
      // Ignore
    }
  }
}

export const ambientMusic = new AmbientAudioPlayer();


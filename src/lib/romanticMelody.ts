"use client";

/**
 * Self-contained Web Audio API romantic music-box / warm pad generator.
 * Plays gently across reading & photo scenes and automatically ducks during
 * scenes or modals with their own video/candle audio.
 */

type Listener = (enabled: boolean) => void;

// Dreamy romantic progression: Fmaj9 -> Dm9 -> Bbmaj7 -> C6
const PROGRESSION: number[][] = [
  [174.61, 220.0, 261.63, 329.63, 392.0],
  [146.83, 220.0, 261.63, 329.63, 349.23],
  [116.54, 174.61, 220.0, 293.66, 349.23],
  [130.81, 196.0, 220.0, 261.63, 329.63],
];

const PATTERN = [0, 2, 3, 4, 2, 3, 1, 4];

class RomanticMelodyEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private userEnabled = false;
  private duckedCount = 0;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.userEnabled);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    for (const l of this.listeners) l(this.userEnabled);
  }

  isEnabled(): boolean {
    return this.userEnabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1380;
        filter.Q.value = 0.7;

        const delay = ctx.createDelay(1.0);
        delay.delayTime.value = 0.38;

        const feedback = ctx.createGain();
        feedback.gain.value = 0.28;

        const wet = ctx.createGain();
        wet.gain.value = 0.3;

        filter.connect(master);
        filter.connect(delay);
        delay.connect(feedback);
        feedback.connect(delay);
        delay.connect(wet);
        wet.connect(master);
        master.connect(ctx.destination);

        this.ctx = ctx;
        this.masterGain = master;
        this.filterNode = filter;
      } catch {
        return null;
      }
    }

    return this.ctx;
  }

  private playNote(freq: number, duration: number, volume: number) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.07, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.filterNode);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  private tick() {
    if (!this.userEnabled || this.duckedCount > 0 || !this.ctx) return;

    const chordIdx = Math.floor(this.step / 8) % PROGRESSION.length;
    const chord = PROGRESSION[chordIdx];
    const beat = this.step % 8;

    if (beat === 0) {
      this.playNote(chord[0] * 0.5, 3.4, 0.12);
    }

    this.playNote(chord[PATTERN[beat]], 2.0, 0.095);

    if (beat === 4) {
      this.playNote(chord[4] * 2, 1.5, 0.03);
    }

    this.step += 1;
  }

  private updateOutputGain() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const shouldSound = this.userEnabled && this.duckedCount === 0;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(
      shouldSound ? 0.42 : 0.0001,
      now + (shouldSound ? 0.8 : 0.35)
    );
  }

  async enable(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }

    if (this.userEnabled) return;
    this.userEnabled = true;
    this.notify();
    this.updateOutputGain();

    if (!this.timerId) {
      this.tick();
      this.timerId = setInterval(() => this.tick(), 640);
    }
  }

  disable(): void {
    if (!this.userEnabled) return;
    this.userEnabled = false;
    this.notify();

    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    this.updateOutputGain();
  }

  async toggle(): Promise<void> {
    if (this.userEnabled) {
      this.disable();
    } else {
      await this.enable();
    }
  }

  setDucked(ducked: boolean) {
    if (ducked) {
      this.duckedCount += 1;
    } else {
      this.duckedCount = Math.max(0, this.duckedCount - 1);
    }
    this.updateOutputGain();
  }
}

export const romanticMelody = new RomanticMelodyEngine();

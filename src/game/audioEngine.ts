import { KingdomId, WeatherType } from './types';

/**
 * 100% Procedural Web Audio API Fantasy Soundtrack, Ambient & SFX Synthesizer.
 * Zero external audio files — generates region-specific fantasy themes,
 * soaring Fermix dragon-flight harmonies, combat drums, underwater muffled serenity,
 * directional environmental ambience, dialogue chimes, and boss/aerial audio cues.
 */
export class EldoriaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private dialogueGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private musicInterval: number | null = null;
  private stepIndex = 0;

  private currentKingdom: KingdomId = 'aurevian';
  private inCombat = false;
  private isFlying = false;
  private isUnderwater = false;
  private isCelebration = false;
  private currentWeather: WeatherType = 'clear';

  private masterVol = 0.7;
  private musicVol = 0.45;
  private sfxVol = 0.75;
  private dialogueVol = 0.85;
  private ambientVol = 0.55;
  private combatVol = 0.85;
  private uiVol = 0.75;
  private spatialAudioEnabled = true;
  private started = false;

  public setSpatialAudio(enabled: boolean): void {
    this.spatialAudioEnabled = enabled;
  }

  public suspend(): void {
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  public resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private connectToSfx(node: AudioNode, pan = 0): void {
    if (!this.ctx || !this.sfxGain) return;
    if (
      this.spatialAudioEnabled &&
      Math.abs(pan) > 0.02 &&
      typeof this.ctx.createStereoPanner === 'function'
    ) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.92, Math.min(0.92, pan));
      node.connect(panner);
      panner.connect(this.sfxGain);
    } else {
      node.connect(this.sfxGain);
    }
  }

  public unlock(): void {
    if (this.started && this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.dialogueGain = this.ctx.createGain();
    this.ambientGain = this.ctx.createGain();

    this.masterGain.gain.value = this.masterVol;
    this.musicGain.gain.value = this.musicVol;
    this.sfxGain.gain.value = this.sfxVol;
    this.dialogueGain.gain.value = this.dialogueVol;
    this.ambientGain.gain.value = this.ambientVol;

    this.musicGain.connect(this.masterGain);
    this.sfxGain.connect(this.masterGain);
    this.dialogueGain.connect(this.masterGain);
    this.ambientGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
    this.started = true;
    this.startMusicLoop();
  }

  public setVolumes(
    master: number,
    music: number,
    sfx: number,
    dialogue = this.dialogueVol,
    ambient = this.ambientVol,
    combat = this.combatVol,
    ui = this.uiVol
  ): void {
    this.masterVol = master;
    this.musicVol = music;
    this.sfxVol = sfx;
    this.dialogueVol = dialogue;
    this.ambientVol = ambient;
    this.combatVol = combat;
    this.uiVol = ui;
    const effectiveSfx = sfx * (0.45 + 0.55 * combat);
    const effectiveDialogue = dialogue * (0.5 + 0.5 * ui);
    const now = this.ctx?.currentTime ?? 0;
    if (this.masterGain && this.ctx) this.masterGain.gain.setTargetAtTime(master, now, 0.06);
    if (this.musicGain && this.ctx) this.musicGain.gain.setTargetAtTime(music, now, 0.08);
    if (this.sfxGain && this.ctx) this.sfxGain.gain.setTargetAtTime(effectiveSfx, now, 0.05);
    if (this.dialogueGain && this.ctx) this.dialogueGain.gain.setTargetAtTime(effectiveDialogue, now, 0.05);
    if (this.ambientGain && this.ctx) this.ambientGain.gain.setTargetAtTime(ambient, now, 0.08);
  }

  public setMood(
    kingdom: KingdomId,
    inCombat: boolean,
    opts?: {
      isFlying?: boolean;
      isUnderwater?: boolean;
      isCelebration?: boolean;
      weather?: WeatherType;
    }
  ): void {
    this.currentKingdom = kingdom;
    this.inCombat = inCombat;
    if (opts) {
      if (opts.isFlying !== undefined) this.isFlying = opts.isFlying;
      if (opts.isUnderwater !== undefined) this.isUnderwater = opts.isUnderwater;
      if (opts.isCelebration !== undefined) this.isCelebration = opts.isCelebration;
      if (opts.weather !== undefined) this.currentWeather = opts.weather;
    }
  }

  private startMusicLoop(): void {
    if (this.musicInterval !== null) return;
    // Scales in Hz tuned to fantasy modes per kingdom
    const kingdomScales: Record<KingdomId, number[]> = {
      aurevian: [146.83, 174.61, 220.0, 261.63, 293.66, 329.63, 440.0], // D Dorian heroic
      silverwyn: [164.81, 196.0, 246.94, 293.66, 329.63, 392.0, 493.88], // E Aeolian mystical
      ebonreach: [130.81, 155.56, 196.0, 207.65, 246.94, 261.63, 311.13], // C Harmonic minor dark
      thornhelm: [110.0, 130.81, 164.81, 196.0, 220.0, 261.63, 329.63], // A Minor vast
      drakemoor: [116.54, 130.81, 155.56, 174.61, 207.65, 233.08, 293.66], // Phrygian fiery
    };

    const arpPattern = [0, 2, 4, 2, 5, 4, 3, 1];
    const flightPattern = [0, 4, 6, 4, 5, 2, 4, 6];

    this.musicInterval = window.setInterval(() => {
      if (!this.ctx || !this.musicGain || this.ctx.state !== 'running') return;
      if (this.masterVol <= 0.01) return;

      const now = this.ctx.currentTime;
      const scale = kingdomScales[this.currentKingdom];

      // Ambient weather/underwater texture pulse every 2 steps
      if (this.ambientGain && this.ambientVol > 0.02 && this.stepIndex % 2 === 0) {
        this.playAmbientPulse(now);
      }

      if (this.musicVol <= 0.01) {
        this.stepIndex++;
        return;
      }

      const pat = this.isFlying && !this.inCombat ? flightPattern : arpPattern;
      const idx = pat[this.stepIndex % pat.length];
      let freq = scale[idx];
      if (this.isCelebration && !this.inCombat) {
        freq *= 1.122; // warm major brightness in liberated settlements
      }

      // Warm lute / harp pluck (muffled underwater, brassier during flight/combat)
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      osc.type = this.inCombat
        ? 'sawtooth'
        : this.isUnderwater
        ? 'sine'
        : this.isFlying
        ? 'triangle'
        : 'triangle';
      osc.frequency.setValueAtTime(this.isUnderwater ? freq * 0.5 : freq, now);

      filter.type = 'lowpass';
      const cutoff = this.isUnderwater ? 360 : this.inCombat ? 1150 : this.isFlying ? 1050 : 820;
      filter.frequency.setValueAtTime(cutoff, now);
      filter.frequency.exponentialRampToValueAtTime(this.isUnderwater ? 180 : 260, now + 0.85);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(
        this.isUnderwater ? 0.07 : this.inCombat ? 0.14 : 0.09,
        now + 0.04
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + 1.0);

      // Fermix soaring horn fifth harmony while flying
      if (this.isFlying && this.stepIndex % 4 === 0 && !this.isUnderwater) {
        const horn = this.ctx.createOscillator();
        const hg = this.ctx.createGain();
        const hf = this.ctx.createBiquadFilter();
        horn.type = 'sawtooth';
        horn.frequency.setValueAtTime(scale[2], now);
        hf.type = 'lowpass';
        hf.frequency.setValueAtTime(620, now);
        hg.gain.setValueAtTime(0.0001, now);
        hg.gain.linearRampToValueAtTime(0.075, now + 0.35);
        hg.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
        horn.connect(hf);
        hf.connect(hg);
        hg.connect(this.musicGain);
        horn.start(now);
        horn.stop(now + 2.3);
      }

      // Deep orchestral drone on every 4th beat
      if (this.stepIndex % 4 === 0) {
        const bass = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(scale[0] * 0.5, now);
        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.linearRampToValueAtTime(this.inCombat ? 0.2 : 0.12, now + 0.25);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
        bass.connect(bassGain);
        bassGain.connect(this.musicGain);
        bass.start(now);
        bass.stop(now + 2.7);
      }

      // Combat war drum pulse
      if (this.inCombat && this.stepIndex % 2 === 0) {
        this.playDrumThump(now);
      }

      this.stepIndex++;
    }, 680);
  }

  private playAmbientPulse(now: number): void {
    if (!this.ctx || !this.ambientGain) return;
    const dur = 1.25;
    const bufLen = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = this.isUnderwater ? 'lowpass' : 'bandpass';
    if (this.isUnderwater) {
      filter.frequency.setValueAtTime(220, now);
    } else if (this.currentWeather === 'rain') {
      filter.frequency.setValueAtTime(1400, now);
    } else if (this.currentWeather === 'snow' || this.isFlying) {
      filter.frequency.setValueAtTime(520, now);
    } else {
      filter.frequency.setValueAtTime(380, now);
    }
    filter.Q.value = this.isUnderwater ? 1.0 : 2.2;

    const g = this.ctx.createGain();
    const level = this.isUnderwater
      ? 0.08
      : this.currentWeather === 'rain'
      ? 0.07
      : this.isFlying
      ? 0.065
      : 0.032;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.ambientGain);
    src.start(now);

    // Kingdom-distinct tonal ambient texture (Silverwyn chimes, Drakemoor lava rumble, Aurevian birdsong)
    if (!this.isUnderwater && this.stepIndex % 6 === 0) {
      if (this.currentKingdom === 'silverwyn') {
        const chime = this.ctx.createOscillator();
        const cg = this.ctx.createGain();
        chime.type = 'sine';
        chime.frequency.setValueAtTime(987.77 + Math.random() * 220, now + 0.15);
        cg.gain.setValueAtTime(0.0001, now + 0.15);
        cg.gain.linearRampToValueAtTime(0.025, now + 0.25);
        cg.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
        chime.connect(cg);
        cg.connect(this.ambientGain);
        chime.start(now + 0.15);
        chime.stop(now + 1.25);
      } else if (this.currentKingdom === 'drakemoor') {
        const rumble = this.ctx.createOscillator();
        const rg = this.ctx.createGain();
        rumble.type = 'triangle';
        rumble.frequency.setValueAtTime(52, now);
        rumble.frequency.linearRampToValueAtTime(42, now + 1.1);
        rg.gain.setValueAtTime(0.0001, now);
        rg.gain.linearRampToValueAtTime(0.045, now + 0.3);
        rg.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
        rumble.connect(rg);
        rg.connect(this.ambientGain);
        rumble.start(now);
        rumble.stop(now + 1.2);
      }
    }
  }

  private playDrumThump(now: number): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.18);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g);
    g.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playDialogueChime(warm = true): void {
    if (!this.ctx || !this.dialogueGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(warm ? 330 : 246.94, now);
    osc.frequency.exponentialRampToValueAtTime(warm ? 440 : 293.66, now + 0.14);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g);
    g.connect(this.dialogueGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playSwordSwing(comboStep: number, isAetherion: boolean): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    const bufLen = Math.floor(this.ctx.sampleRate * 0.16);
    const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const baseFreq = 650 + comboStep * 180;
    filter.frequency.setValueAtTime(baseFreq, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.15);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.24, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(now);

    if (isAetherion) {
      const chime = this.ctx.createOscillator();
      const cg = this.ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(587.33 + comboStep * 110, now);
      chime.frequency.exponentialRampToValueAtTime(880, now + 0.18);
      cg.gain.setValueAtTime(0.11, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      chime.connect(cg);
      cg.connect(this.sfxGain);
      chime.start(now);
      chime.stop(now + 0.24);
    }
  }

  public playHitImpact(heavy = false, pan = 0): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 180 : 280, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.16);
    g.gain.setValueAtTime(heavy ? 0.34 : 0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g);
    this.connectToSfx(g, pan);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playFootstep(surface: 'grass' | 'stone' | 'snow' | 'water' | 'ash' = 'grass'): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const dur = surface === 'water' ? 0.14 : 0.075;
    const bufLen = Math.max(64, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(
      surface === 'stone'
        ? 980
        : surface === 'snow'
        ? 1450
        : surface === 'water'
        ? 720
        : surface === 'ash'
        ? 460
        : 580,
      now
    );
    filter.Q.value = surface === 'stone' ? 2.4 : 1.3;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(surface === 'water' ? 0.08 : 0.048, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(now);
  }

  public playDragonWingbeat(boosting = false): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const dur = boosting ? 0.24 : 0.34;
    const bufLen = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(boosting ? 420 : 280, now);
    filter.frequency.exponentialRampToValueAtTime(95, now + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(boosting ? 0.16 : 0.11, now + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(now);
  }

  public playStaggerBell(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    [523.25, 783.99].forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.05);
      g.gain.setValueAtTime(0.2, now + idx * 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.55 + idx * 0.05);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now + idx * 0.05);
      osc.stop(now + 0.6 + idx * 0.05);
    });
  }

  public playMagicCast(kind: 'aether' | 'light' | 'nova'): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const freqs =
      kind === 'light'
        ? [523.25, 659.25, 783.99]
        : kind === 'nova'
        ? [220, 329.63, 440, 659.25]
        : [392.0, 587.33];

    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.04);
      osc.frequency.exponentialRampToValueAtTime(f * 1.15, now + 0.38 + idx * 0.04);
      g.gain.setValueAtTime(0.001, now + idx * 0.04);
      g.gain.linearRampToValueAtTime(0.14, now + 0.05 + idx * 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45 + idx * 0.04);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.48 + idx * 0.04);
    });
  }

  public playDragonRoar(pan = 0): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc2.type = 'square';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.9);
    osc2.frequency.setValueAtTime(98, now);
    osc2.frequency.exponentialRampToValueAtTime(44, now + 0.9);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(150, now + 0.95);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(g);
    this.connectToSfx(g, pan);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.05);
    osc2.stop(now + 1.05);
  }

  public playDragonFire(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const bufLen = Math.floor(this.ctx.sampleRate * 0.55);
    const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufLen) * Math.PI);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.52);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(now);
  }

  public playWaterSplash(intense = false): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const dur = intense ? 0.32 : 0.2;
    const bufLen = Math.floor(this.ctx.sampleRate * dur);
    const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    filter.frequency.setValueAtTime(intense ? 1100 : 880, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(intense ? 0.19 : 0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    noise.start(now);
  }

  public playBossTelegraph(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.45);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.1);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playRingChime(step: number): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const scale = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    const freq = scale[step % scale.length];
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.32);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playQuestComplete(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const notes = [293.66, 369.99, 440.0, 587.33]; // D major heroic fanfare
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  // Expansion XIV — Dragon Vocalizations, World Raid Horn, Relic Discovery & Companion Cues
  public playDragonVocalization(kind: 'purr' | 'warcry' | 'chime'): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    if (kind === 'purr') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(64, now);
      osc.frequency.linearRampToValueAtTime(52, now + 0.55);
      filter.frequency.setValueAtTime(210, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.15, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.68);
    } else if (kind === 'warcry') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.22);
      osc.frequency.exponentialRampToValueAtTime(118, now + 0.72);
      filter.frequency.setValueAtTime(680, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.76);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.8);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.36);
      filter.frequency.setValueAtTime(1600, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.48);
    }
  }

  public playRaidHorn(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const freqs = [98.0, 146.83, 196.0];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * 0.96, now);
      osc.frequency.linearRampToValueAtTime(f, now + 0.25);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480 + idx * 140, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(idx === 0 ? 0.18 : 0.1, now + 0.16);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 1.3);
    });
  }

  public playRelicDiscovery(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const chord = [440, 554.37, 659.25, 880, 1108.73];
    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.065;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.13, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.75);
    });
  }

  public playCompanionChime(): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const arp = [329.63, 392.0, 493.88, 659.25];
    arp.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.07;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.48);
    });
  }

  // Expansion XV — Ancient Civilization Motifs, Crown Trial / Siege / Arena Cues & Lore Narration
  public playAncientCivMotif(kingdom: 'aurevian' | 'silverwyn' | 'ebonreach' | 'thornhelm' | 'drakemoor'): void {
    if (!this.ctx || !this.musicGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const scales: Record<typeof kingdom, number[]> = {
      aurevian: [293.66, 369.99, 440.0, 587.33, 659.25], // Solari golden harp
      silverwyn: [329.63, 392.0, 493.88, 587.33, 783.99], // Sylvan crystal flute
      ebonreach: [220.0, 261.63, 329.63, 392.0, 440.0], // Umbral dusk bells
      thornhelm: [196.0, 246.94, 293.66, 392.0, 440.0], // Ironcrown alpine horn
      drakemoor: [146.83, 220.0, 293.66, 349.23, 440.0], // First Conclave choir
    };
    const notes = scales[kingdom] ?? scales.aurevian;
    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = kingdom === 'drakemoor' || kingdom === 'thornhelm' ? 'triangle' : 'sine';
      const t = now + idx * 0.16;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  public playCrownTrialFanfare(grade: 'bronze' | 'silver' | 'gold' | 'platinum' = 'gold'): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const chord =
      grade === 'platinum'
        ? [392.0, 493.88, 587.33, 783.99, 987.77]
        : grade === 'gold'
        ? [349.23, 440.0, 523.25, 698.46]
        : [293.66, 369.99, 440.0];
    chord.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.08;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.15, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.76);
    });
  }

  public playSiegeHorn(urgent = false): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const freqs = urgent ? [110.0, 155.56, 220.0] : [130.81, 196.0];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * 0.94, now);
      osc.frequency.linearRampToValueAtTime(f, now + 0.22);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(540 + idx * 120, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.05);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 1.1);
    });
  }

  public playArenaFanfare(victory = true): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const seq = victory ? [329.63, 440.0, 554.37, 659.25] : [261.63, 246.94, 220.0];
    seq.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.085;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }

  public speakLoreNarration(text: string, enabled: boolean): void {
    if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95;
      utter.pitch = 1.0;
      utter.volume = Math.min(1, Math.max(0.2, this.dialogueVol * this.masterVol));
      window.speechSynthesis.speak(utter);
    } catch {
      // gracefully ignore browsers that restrict speechSynthesis
    }
  }

  public stopLoreNarration(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }

  public dispose(): void {
    this.stopLoreNarration();
    if (this.musicInterval !== null) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

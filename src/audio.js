// Procedural Web Audio API synthesizer for cozy café sound effects
// and 5 distinct chill weather background music tracks (one per atmosphere).

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 5 distinct chill café arrangements — each with its own tempo, timbre, chords, melody & ambience
export const WEATHER_TRACKS = {
  morning: {
    title: 'Sunbeam Bossa',
    icon: '☀️',
    beatSec: 0.46, // ~78 BPM relaxed morning café groove
    totalBeats: 32,
    leadStyle: 'kalimba',
    chordStyle: 'rhodesBright',
    percussion: 'shaker',
    rainLayer: false,
    chords: [
      [0, [48, 55, 59, 62, 64], 3.8],   // Cmaj9
      [4, [57, 60, 64, 67, 71], 3.8],   // Am9
      [8, [50, 57, 60, 64, 65], 3.8],   // Dm9
      [12, [55, 59, 62, 64, 65], 3.8],  // G13
      [16, [52, 55, 59, 62, 64], 3.8],  // Em7
      [20, [57, 60, 64, 67], 3.8],      // Am7
      [24, [50, 53, 57, 60, 64], 3.8],  // Dm9
      [28, [55, 59, 62, 65], 3.8]       // G7
    ],
    melody: [
      [0.5, 76, 1.2, 0.85], [2, 79, 1.0, 0.8], [3, 76, 0.9, 0.75],
      [4.5, 74, 1.4, 0.82], [6.5, 72, 1.3, 0.78],
      [8.5, 74, 1.1, 0.85], [10, 76, 1.1, 0.82], [11.5, 79, 1.8, 0.88],
      [14, 74, 1.6, 0.74],
      [16.5, 79, 1.2, 0.86], [18, 81, 1.0, 0.82], [19, 79, 0.9, 0.78],
      [20.5, 76, 1.5, 0.84], [22.5, 72, 1.2, 0.76],
      [24.5, 74, 1.1, 0.84], [26, 76, 1.1, 0.84], [27.5, 74, 1.2, 0.8],
      [29, 72, 2.4, 0.88]
    ]
  },

  rainy: {
    title: 'Rainy Window Lo-Fi',
    icon: '🌧️',
    beatSec: 0.56, // ~64 BPM slow soothing rainy piano + soft window rain
    totalBeats: 32,
    leadStyle: 'feltPiano',
    chordStyle: 'warmFelt',
    percussion: 'none',
    rainLayer: true,
    chords: [
      [0, [50, 57, 60, 64], 3.9],       // Dm9
      [4, [46, 53, 57, 62], 3.9],       // Bbmaj7
      [8, [55, 58, 62, 65], 3.9],       // Gm7
      [12, [48, 55, 58, 62], 3.9],      // C9sus4
      [16, [53, 57, 60, 64], 3.9],      // Fmaj7
      [20, [50, 53, 57, 60], 3.9],      // Dm7
      [24, [55, 58, 62, 64], 3.9],      // Gm6/9
      [28, [45, 52, 55, 61], 3.9]       // A7(b9) gentle resolve
    ],
    melody: [
      [1, 76, 1.8, 0.82], [3, 74, 1.2, 0.75],
      [5, 72, 2.2, 0.8], [7.5, 69, 1.2, 0.7],
      [9, 70, 1.8, 0.82], [11, 74, 1.6, 0.78],
      [13, 72, 2.5, 0.76],
      [17, 77, 1.7, 0.85], [19, 76, 1.2, 0.78],
      [21, 74, 2.1, 0.82], [23.5, 72, 1.1, 0.72],
      [25, 70, 1.6, 0.8], [27, 69, 1.4, 0.76],
      [29, 69, 2.6, 0.8]
    ]
  },

  golden: {
    title: 'Golden Sunset Soul',
    icon: '🌅',
    beatSec: 0.50, // ~72 BPM honeyed sunset vibraphone & warm electric piano
    totalBeats: 32,
    leadStyle: 'vibraphone',
    chordStyle: 'rhodesWarm',
    percussion: 'shaker',
    rainLayer: false,
    chords: [
      [0, [50, 57, 61, 64], 3.8],       // Dmaj9
      [4, [47, 54, 57, 62], 3.8],       // Bm7
      [8, [55, 59, 62, 66], 3.8],       // Gmaj7
      [12, [45, 52, 55, 59, 62], 3.8],  // A9sus4
      [16, [54, 57, 61, 64], 3.8],      // F#m7
      [20, [47, 54, 57, 61], 3.8],      // Bm9
      [24, [52, 55, 59, 62], 3.8],      // Em7
      [28, [45, 52, 57, 61], 3.8]       // A13
    ],
    melody: [
      [0, 73, 1.5, 0.85], [2, 74, 1.0, 0.8], [3, 78, 1.6, 0.88],
      [5.5, 74, 1.4, 0.8], [7, 73, 1.0, 0.75],
      [8.5, 71, 1.6, 0.85], [10.5, 74, 1.4, 0.82],
      [12.5, 73, 2.8, 0.84],
      [16.5, 78, 1.4, 0.86], [18, 76, 1.1, 0.82], [19.5, 73, 1.5, 0.8],
      [21.5, 74, 2.0, 0.84],
      [24.5, 71, 1.2, 0.8], [26, 73, 1.2, 0.82], [27.5, 74, 1.3, 0.84],
      [29, 73, 2.5, 0.86]
    ]
  },

  midnight: {
    title: 'Midnight Starlight Lo-Fi',
    icon: '🌙',
    beatSec: 0.58, // ~62 BPM dreamy nocturnal pad & soft starry chime
    totalBeats: 32,
    leadStyle: 'starChime',
    chordStyle: 'dreamPad',
    percussion: 'none',
    rainLayer: false,
    chords: [
      [0, [53, 57, 60, 64], 3.95],      // Fmaj7
      [4, [52, 55, 59, 62], 3.95],      // Em7
      [8, [50, 57, 60, 64], 3.95],      // Dm9
      [12, [48, 55, 59, 62], 3.95],     // Cmaj9
      [16, [53, 57, 60, 64], 3.95],     // Fmaj7
      [20, [52, 56, 59, 62], 3.95],     // E7(soft) -> Am
      [24, [45, 52, 57, 60], 3.95],     // Am9
      [28, [55, 59, 62, 64], 3.95]      // G6
    ],
    melody: [
      [0.5, 81, 2.2, 0.78], [3, 79, 1.4, 0.72],
      [5, 76, 2.4, 0.76],
      [8.5, 77, 1.8, 0.8], [10.5, 76, 1.3, 0.74],
      [12.5, 74, 2.8, 0.78],
      [16.5, 81, 1.8, 0.8], [18.5, 84, 1.6, 0.82],
      [20.5, 79, 2.6, 0.76],
      [24.5, 76, 1.8, 0.78], [26.5, 74, 1.4, 0.74],
      [28.5, 72, 3.0, 0.8]
    ]
  },

  christmas: {
    title: 'Cozy Christmas Eve',
    icon: '🎄',
    beatSec: 0.48, // ~78 BPM warm holiday celesta music-box & sleigh shimmer
    totalBeats: 32,
    leadStyle: 'celesta',
    chordStyle: 'rhodesWarm',
    percussion: 'sleigh',
    rainLayer: false,
    chords: [
      [0, [53, 60, 64, 69], 3.8],       // Fmaj7
      [4, [53, 60, 65, 69], 3.8],       // F6
      [8, [57, 64, 67, 72], 3.8],       // Am7
      [12, [50, 57, 60, 65], 3.8],      // Dm7
      [16, [58, 62, 65, 69], 3.8],      // Bbmaj7
      [20, [53, 60, 64, 69], 3.8],      // Fmaj7
      [24, [55, 58, 62, 65], 1.9],      // Gm7
      [26, [48, 55, 58, 64], 1.9],      // C7
      [28, [53, 57, 60, 64], 3.8]       // Fmaj7
    ],
    melody: [
      [0, 81, 0.9, 0.9], [1, 81, 0.9, 0.82], [2, 81, 1.8, 0.95],
      [4, 81, 0.9, 0.9], [5, 81, 0.9, 0.82], [6, 81, 1.8, 0.95],
      [8, 81, 0.9, 0.9], [9, 84, 0.9, 0.95], [10, 77, 1.35, 0.88], [11.5, 79, 0.5, 0.82],
      [12, 81, 2.8, 0.96], [15, 77, 0.8, 0.7],
      [16, 82, 0.9, 0.92], [17, 82, 0.9, 0.85], [18, 82, 1.35, 0.9], [19.5, 82, 0.5, 0.8],
      [20, 82, 0.9, 0.88], [21, 81, 0.9, 0.88], [22, 81, 0.9, 0.84], [23, 81, 0.45, 0.78], [23.5, 81, 0.45, 0.78],
      [24, 84, 0.95, 0.94], [25, 84, 0.9, 0.88], [26, 82, 0.95, 0.88], [27, 79, 0.95, 0.85],
      [28, 77, 2.6, 0.95], [30.5, 84, 1.2, 0.62]
    ]
  }
};

class CozyAudio {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;

    // Chill Weather Music state (enabled by default; plays automatically once AudioContext unlocks)
    this.musicEnabled = true;
    this.currentTheme = 'morning';
    this.activePlayingTheme = null;
    this.bgmTimer = null;
    this.bgmStartTime = 0;
    this.bgmScheduledNotes = new Set();
    this.bgmMasterGain = null;

    // Cached buffers
    this.sleighBuffer = null;
    this.shakerBuffer = null;
    this.rainNodes = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.musicEnabled && this.activePlayingTheme !== this.currentTheme) {
      this.startWeatherMusic(this.currentTheme);
    }
    return this.ctx;
  }

  getTrackMeta(themeId = this.currentTheme) {
    return WEATHER_TRACKS[themeId] || WEATHER_TRACKS.morning;
  }

  // Called whenever the room/weather atmosphere changes
  syncThemeAudio(themeId) {
    const validTheme = WEATHER_TRACKS[themeId] ? themeId : 'morning';
    const changed = this.currentTheme !== validTheme;
    this.currentTheme = validTheme;

    if (!this.musicEnabled) {
      this.stopWeatherMusic();
      return;
    }

    if (this.ctx && (changed || this.activePlayingTheme !== validTheme)) {
      this.startWeatherMusic(validTheme);
    }
  }

  toggleThemeAmbientOrMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      this.ensureContext();
      this.startWeatherMusic(this.currentTheme);
    } else {
      this.stopWeatherMusic();
    }
    return this.musicEnabled;
  }

  isThemeAmbientOrMusicActive() {
    return this.musicEnabled;
  }

  startWeatherMusic(themeId) {
    const ctx = this.ctx;
    if (!ctx) return;

    const track = WEATHER_TRACKS[themeId] || WEATHER_TRACKS.morning;
    this.stopWeatherMusic();

    this.activePlayingTheme = themeId;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.88, ctx.currentTime + 0.55);
    master.connect(ctx.destination);
    this.bgmMasterGain = master;

    // Optional soft window rain bed for Rainy Afternoon
    if (track.rainLayer) {
      this.startSoftRainLayer(master);
    }

    this.bgmStartTime = ctx.currentTime + 0.08;
    this.bgmScheduledNotes.clear();

    const tick = () => {
      if (this.activePlayingTheme !== themeId || !this.ctx || !this.bgmMasterGain) return;
      const now = this.ctx.currentTime;
      const lookahead = 0.35;
      const beatSec = track.beatSec;
      const loopDur = track.totalBeats * beatSec;
      const elapsed = Math.max(0, now - this.bgmStartTime);
      const currentLoop = Math.floor(elapsed / loopDur);

      for (let loopIdx = currentLoop; loopIdx <= currentLoop + 1; loopIdx++) {
        const loopBase = this.bgmStartTime + loopIdx * loopDur;

        // Melody notes
        track.melody.forEach(([beat, midi, durBeats, vel], idx) => {
          const key = `m-${loopIdx}-${idx}`;
          if (this.bgmScheduledNotes.has(key)) return;
          const t = loopBase + beat * beatSec;
          if (t >= now - 0.05 && t <= now + lookahead) {
            this.bgmScheduledNotes.add(key);
            this.scheduleLeadNote(track.leadStyle, t, midiToFreq(midi), durBeats * beatSec, vel);
          }
        });

        // Chords
        track.chords.forEach(([beat, notes, durBeats], idx) => {
          const key = `c-${loopIdx}-${idx}`;
          if (this.bgmScheduledNotes.has(key)) return;
          const t = loopBase + beat * beatSec;
          if (t >= now - 0.05 && t <= now + lookahead) {
            this.bgmScheduledNotes.add(key);
            this.scheduleChord(track.chordStyle, t, notes.map(midiToFreq), durBeats * beatSec);
          }
        });

        // Gentle percussion texture
        if (track.percussion !== 'none') {
          for (let b = 0; b < track.totalBeats; b += 2) {
            const key = `p-${loopIdx}-${b}`;
            if (this.bgmScheduledNotes.has(key)) return;
            const t = loopBase + b * beatSec;
            if (t >= now - 0.05 && t <= now + lookahead) {
              this.bgmScheduledNotes.add(key);
              if (track.percussion === 'sleigh') {
                this.scheduleSoftSleighBell(t, b % 4 === 0 ? 1 : 0.6);
              } else if (track.percussion === 'shaker') {
                this.scheduleSoftShaker(t, b % 4 === 0 ? 0.85 : 0.5);
              }
            }
          }
        }
      }

      if (this.bgmScheduledNotes.size > 280) {
        for (const k of this.bgmScheduledNotes) {
          if (!k.includes(`-${currentLoop}-`) && !k.includes(`-${currentLoop + 1}-`)) {
            this.bgmScheduledNotes.delete(k);
          }
        }
      }
    };

    tick();
    this.bgmTimer = setInterval(tick, 110);
  }

  scheduleLeadNote(style, time, freq, durSec, vel = 0.85) {
    const ctx = this.ctx;
    const out = this.bgmMasterGain;
    if (!ctx || !out) return;

    if (style === 'kalimba') {
      // Plucky warm acoustic thumb-piano tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      const peak = 0.05 * vel;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.38, durSec * 0.95));
      osc.connect(gain);
      gain.connect(out);
      osc.start(time);
      osc.stop(time + Math.max(0.42, durSec));

      // Tiny woody attack harmonic
      const click = ctx.createOscillator();
      const cGain = ctx.createGain();
      click.type = 'triangle';
      click.frequency.setValueAtTime(freq * 3, time);
      cGain.gain.setValueAtTime(peak * 0.16, time);
      cGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
      click.connect(cGain);
      cGain.connect(out);
      click.start(time);
      click.stop(time + 0.05);
      return;
    }

    if (style === 'feltPiano') {
      // Muted intimate rainy-day felt piano
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, time);
      filter.frequency.exponentialRampToValueAtTime(420, time + durSec);

      const peak = 0.052 * vel;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.028);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.75, durSec * 1.2));

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start(time);
      osc.stop(time + Math.max(0.8, durSec * 1.25));
      return;
    }

    if (style === 'vibraphone') {
      // Honeyed sunset vibraphone with subtle tremolo shimmer
      const osc = ctx.createOscillator();
      const trem = ctx.createOscillator();
      const tremGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      const peak = 0.046 * vel;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.022);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.7, durSec * 1.3));

      trem.type = 'sine';
      trem.frequency.setValueAtTime(4.8, time);
      tremGain.gain.setValueAtTime(peak * 0.18, time);
      trem.connect(tremGain);
      tremGain.connect(gain.gain);

      osc.connect(gain);
      gain.connect(out);
      osc.start(time);
      trem.start(time);
      const stopAt = time + Math.max(0.75, durSec * 1.35);
      osc.stop(stopAt);
      trem.stop(stopAt);
      return;
    }

    if (style === 'starChime') {
      // Soft dreamy nocturnal bell with long airy tail
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      const peak = 0.04 * vel;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(1.1, durSec * 1.45));
      osc.connect(gain);
      gain.connect(out);
      osc.start(time);
      osc.stop(time + Math.max(1.15, durSec * 1.5));
      return;
    }

    // Default: 'celesta' (Cozy Christmas music-box chime)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    const peak = 0.048 * vel;
    gain1.gain.setValueAtTime(0.0001, time);
    gain1.gain.linearRampToValueAtTime(peak, time + 0.016);
    gain1.gain.exponentialRampToValueAtTime(peak * 0.35, time + 0.22);
    gain1.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(0.55, durSec * 1.25));

    osc1.connect(gain1);
    gain1.connect(out);
    osc1.start(time);
    osc1.stop(time + Math.max(0.6, durSec * 1.3));

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);
    gain2.gain.setValueAtTime(0.0001, time);
    gain2.gain.linearRampToValueAtTime(peak * 0.22, time + 0.008);
    gain2.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);

    osc2.connect(gain2);
    gain2.connect(out);
    osc2.start(time);
    osc2.stop(time + 0.25);
  }

  scheduleChord(style, time, freqs, durSec) {
    const ctx = this.ctx;
    const out = this.bgmMasterGain;
    if (!ctx || !out) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const cutoff = style === 'rhodesBright'
      ? 980
      : style === 'warmFelt'
        ? 620
        : style === 'dreamPad'
          ? 540
          : 780;
    filter.frequency.setValueAtTime(cutoff, time);
    filter.connect(out);

    const attack = style === 'dreamPad' ? 0.35 : 0.08;
    const rollStep = style === 'dreamPad' ? 0.01 : 0.026;
    const peakGain = style === 'dreamPad' ? 0.016 : 0.019;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      const t = time + idx * rollStep;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peakGain, t + attack);
      gain.gain.exponentialRampToValueAtTime(peakGain * 0.48, t + durSec * 0.68);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + durSec + 0.28);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(t);
      osc.stop(t + durSec + 0.34);
    });
  }

  scheduleSoftShaker(time, accent = 0.7) {
    const ctx = this.ctx;
    const out = this.bgmMasterGain;
    if (!ctx || !out) return;

    if (!this.shakerBuffer) {
      const len = Math.floor(ctx.sampleRate * 0.065);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI) * Math.exp(-i / (ctx.sampleRate * 0.025));
        ch[i] = (Math.random() * 2 - 1) * env;
      }
      this.shakerBuffer = buf;
    }

    const src = ctx.createBufferSource();
    src.buffer = this.shakerBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(4200, time);
    filter.Q.setValueAtTime(1.4, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.009 * accent, time);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(time);
  }

  scheduleSoftSleighBell(time, accent = 1) {
    const ctx = this.ctx;
    const out = this.bgmMasterGain;
    if (!ctx || !out) return;

    if (!this.sleighBuffer) {
      const len = Math.floor(ctx.sampleRate * 0.14);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.exp(-i / (ctx.sampleRate * 0.032));
        const metallic =
          Math.sin(2 * Math.PI * 3120 * (i / ctx.sampleRate)) * 0.4 +
          Math.sin(2 * Math.PI * 4480 * (i / ctx.sampleRate)) * 0.35 +
          (Math.random() * 2 - 1) * 0.25;
        ch[i] = metallic * env;
      }
      this.sleighBuffer = buf;
    }

    const src = ctx.createBufferSource();
    src.buffer = this.sleighBuffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.012 * accent, time);
    src.connect(gain);
    gain.connect(out);
    src.start(time);
  }

  startSoftRainLayer(destinationNode) {
    const ctx = this.ctx;
    if (!ctx) return;
    this.stopSoftRainLayer();

    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.02) * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 580;

    const gain = ctx.createGain();
    gain.gain.value = 0.034;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(destinationNode);
    noise.start();
    this.rainNodes = { noise };
  }

  stopSoftRainLayer() {
    if (this.rainNodes) {
      try {
        this.rainNodes.noise.stop();
        this.rainNodes.noise.disconnect();
      } catch {
        // ignore
      }
      this.rainNodes = null;
    }
  }

  stopWeatherMusic() {
    this.activePlayingTheme = null;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.stopSoftRainLayer();
    if (this.bgmMasterGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        const g = this.bgmMasterGain;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        setTimeout(() => {
          try { g.disconnect(); } catch {}
        }, 220);
      } catch {
        // ignore
      }
      this.bgmMasterGain = null;
    }
    this.bgmScheduledNotes.clear();
  }

  // --- Gameplay Sound Effects ---

  playKeyClick(pitchOffset = 0) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240 + pitchOffset * 18 + (Math.random() * 20 - 10), now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.045);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playTypo() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(125, now + 0.08);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  playWordComplete(kind = 'task') {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (kind === 'rainbow') {
      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.09, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.4);
      });
      return;
    }

    if (kind === 'currency') {
      const notes = [987.77, 1318.51];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + i * 0.065;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.09, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.27);
      });
      return;
    }

    const notes = [440, 554.37, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.04;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.065, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  playSkill(skillId) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (skillId === 'slowBrew') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.45);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    } else {
      const notes = [392, 523.25, 783.99];
      notes.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.05;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.09, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.28);
      });
    }
  }

  playMiss() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.24);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  playShopPurchase() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }
}

export const audio = new CozyAudio();

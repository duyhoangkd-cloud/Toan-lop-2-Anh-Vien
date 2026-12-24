// Web Audio API sound effects + 4-track sequential MP3 study BGM (soft low volume)
// + Web Speech API Vietnamese voice reader

const BGM_PLAYLIST: readonly string[] = [
  '/assets/aistudio/the_mountain-studying-593069_6f200128.mp3',
  '/assets/aistudio/the_mountain-study-music-602501_f4f6b5af.mp3',
  '/assets/aistudio/luceris-study-music-602504_e5da6d7a.mp3',
  '/assets/aistudio/atlasaudio-light-room-study-music-602059_90fb1f79.mp3',
];

const BGM_BASE_VOLUME = 0.12;
const BGM_DUCKED_VOLUME = 0.04;

class SpaceSoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private musicEnabled = true;
  private bgmAudio: HTMLAudioElement | null = null;
  private bgmTrackIndex = 0;
  private bgmHasStarted = false;
  private bgmDucked = false;
  private bgmConsecutiveErrors = 0;

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.pauseMusic();
        } else if (this.musicEnabled && this.bgmHasStarted) {
          this.ensureMusicStarted();
        }
      });
    }
  }

  public setEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public isEnabled() {
    return this.sfxEnabled;
  }

  public isSfxEnabled() {
    return this.sfxEnabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.ensureMusicStarted();
    } else {
      this.pauseMusic();
    }
  }

  public isMusicEnabled() {
    return this.musicEnabled;
  }

  public isMusicPlaying() {
    return Boolean(this.bgmAudio && !this.bgmAudio.paused);
  }

  public setMusicDucked(ducked: boolean) {
    this.bgmDucked = ducked;
    if (this.bgmAudio) {
      this.bgmAudio.volume = ducked ? BGM_DUCKED_VOLUME : BGM_BASE_VOLUME;
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getSfxContext(): AudioContext | null {
    if (!this.sfxEnabled) return null;
    return this.ensureContext();
  }

  private initBgmAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }
    if (!this.bgmAudio) {
      const audio = new Audio(BGM_PLAYLIST[this.bgmTrackIndex]);
      audio.preload = 'auto';
      audio.loop = false;
      audio.volume = this.bgmDucked ? BGM_DUCKED_VOLUME : BGM_BASE_VOLUME;

      audio.addEventListener('playing', () => {
        this.bgmHasStarted = true;
        this.bgmConsecutiveErrors = 0;
      });

      audio.addEventListener('ended', () => {
        this.bgmConsecutiveErrors = 0;
        this.advanceToNextTrack();
      });

      audio.addEventListener('error', () => {
        if (this.bgmConsecutiveErrors < BGM_PLAYLIST.length) {
          this.bgmConsecutiveErrors += 1;
          this.advanceToNextTrack();
        }
      });

      this.bgmAudio = audio;
    }
    return this.bgmAudio;
  }

  private advanceToNextTrack() {
    if (!this.bgmAudio) return;
    this.bgmTrackIndex = (this.bgmTrackIndex + 1) % BGM_PLAYLIST.length;
    this.bgmAudio.src = BGM_PLAYLIST[this.bgmTrackIndex];
    this.bgmAudio.volume = this.bgmDucked ? BGM_DUCKED_VOLUME : BGM_BASE_VOLUME;
    if (this.musicEnabled && (typeof document === 'undefined' || !document.hidden)) {
      this.bgmAudio.play().catch(() => {});
    }
  }

  /** Call inside any user gesture to unlock and start the 4-track sequential study BGM */
  public ensureMusicStarted() {
    if (!this.musicEnabled || typeof document === 'undefined' || document.hidden) {
      return;
    }
    const audio = this.initBgmAudio();
    if (!audio) return;
    audio.volume = this.bgmDucked ? BGM_DUCKED_VOLUME : BGM_BASE_VOLUME;
    if (audio.paused) {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.bgmHasStarted = true;
          })
          .catch(() => {
            // Browser blocked autoplay prior to user gesture; will start on first interaction.
          });
      }
    }
  }

  private pauseMusic() {
    if (this.bgmAudio && !this.bgmAudio.paused) {
      this.bgmAudio.pause();
    }
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType = 'sine',
    peakGain = 0.16
  ) {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  /** Synthesize a single crisp firework burst (soft pop + twinkling sparkle) */
  private playFireworkBurst(startTime: number, pitchBoost = 0) {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    // 1. Filtered noise pop
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.045));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100 + pitchBoost, startTime);
    filter.Q.setValueAtTime(0.9, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.16, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.21);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(startTime);

    // 2. Sparkling star chimes right after pop
    const sparkles = [1174.66, 1567.98, 2093.0];
    sparkles.forEach((f, idx) => {
      this.playTone(
        f + pitchBoost * 0.5,
        startTime + 0.03 + idx * 0.035,
        0.16,
        'sine',
        0.055
      );
    });
  }

  /** Joyful "ting-ting" chime; pitch lifts gently with combo streak */
  public playCorrect(combo = 1) {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const lift = Math.min(combo - 1, 5) * 32;
    this.playTone(587.33 + lift, now, 0.16, 'triangle', 0.16); // D5+
    this.playTone(880 + lift * 1.25, now + 0.09, 0.28, 'sine', 0.18); // A5+
    this.playTone(1174.66 + lift * 1.25, now + 0.17, 0.22, 'sine', 0.1);
  }

  /** Combo fanfare for 3+ streak */
  public playCombo() {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, now + idx * 0.07, 0.24, 'triangle', 0.15);
    });
  }

  /** Soft, encouraging low "bụp" sound — never harsh */
  public playWrong() {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.18);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  /** Gentle tap sound for buttons */
  public playClick() {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(620, now, 0.06, 'sine', 0.07);
  }

  /** Crisp whoosh-chime when flipping a flashcard */
  public playFlip() {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(440, now, 0.08, 'triangle', 0.08);
    this.playTone(660, now + 0.05, 0.1, 'sine', 0.09);
  }

  /** Playful bright bell-sparkle when transitioning steps in "Xem Rô-bốt giải mẫu" */
  public playStep() {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(587.33, now, 0.1, 'sine', 0.1);
    this.playTone(880, now + 0.06, 0.16, 'triangle', 0.11);
  }

  /** Celebration trumpet fanfare + fireworks bursts when completing a round */
  public playVictory() {
    const ctx = this.getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Celebratory trumpet / chime fanfare
    const melody = [
      { f: 523.25, t: 0, d: 0.15 },
      { f: 659.25, t: 0.12, d: 0.15 },
      { f: 783.99, t: 0.24, d: 0.15 },
      { f: 1046.5, t: 0.36, d: 0.32 },
      { f: 783.99, t: 0.58, d: 0.14 },
      { f: 1046.5, t: 0.72, d: 0.52 },
    ];
    melody.forEach((m) => {
      this.playTone(m.f, now + m.t, m.d, 'triangle', 0.15);
      this.playTone(m.f * 0.5, now + m.t, m.d * 0.9, 'sine', 0.08);
    });

    // Staggered cosmic firework pops
    this.playFireworkBurst(now + 0.18, 0);
    this.playFireworkBurst(now + 0.65, 250);
    this.playFireworkBurst(now + 1.18, -140);
    this.playFireworkBurst(now + 1.72, 320);
  }
}

export const soundEngine = new SpaceSoundEngine();

/* =========================================================================
 * VIETNAMESE VOICE READER (Web Speech API — speechSynthesis, lang = 'vi-VN')
 * ========================================================================= */
function formatMathTextForVietnameseSpeech(raw: string): string {
  return raw
    .replace(/\bm²\b/gi, ' mét vuông ')
    .replace(/\bdm²\b/gi, ' đề xi mét vuông ')
    .replace(/\bcm²\b/gi, ' xăng ti mét vuông ')
    .replace(/\bmm²\b/gi, ' mi li mét vuông ')
    .replace(/(\d)\s*×\s*(\d)/g, '$1 nhân $2')
    .replace(/×/g, ' nhân ')
    .replace(/(\d)\s*:\s*(\d)/g, '$1 chia $2')
    .replace(/(\d)\s*\+\s*(\d)/g, '$1 cộng $2')
    .replace(/(\d)\s*[−-]\s*(\d)/g, '$1 trừ $2')
    .replace(/=/g, ' bằng ')
    .replace(/≈/g, ' xấp xỉ ')
    .replace(/≥/g, ' lớn hơn hoặc bằng ')
    .replace(/≤/g, ' bé hơn hoặc bằng ')
    .replace(/</g, ' bé hơn ')
    .replace(/>/g, ' lớn hơn ')
    .replace(/→/g, ', suy ra ')
    .replace(/°/g, ' độ ')
    .replace(/·/g, ', ')
    .replace(/[🎬✨✂●]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

class VietnameseSpeechReader {
  private currentId: string | null = null;
  private listeners = new Set<(activeId: string | null) => void>();

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public getActiveId(): string | null {
    return this.currentId;
  }

  public subscribe(fn: (activeId: string | null) => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    soundEngine.setMusicDucked(this.currentId !== null);
    for (const fn of this.listeners) {
      fn(this.currentId);
    }
  }

  public stop() {
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    if (this.currentId !== null) {
      this.currentId = null;
      this.notify();
    }
  }

  public toggleSpeak(id: string, text: string) {
    if (!this.isSupported()) return;
    if (this.currentId === id) {
      this.stop();
      return;
    }

    window.speechSynthesis.cancel();
    const spokenText = formatMathTextForVietnameseSpeech(text);
    if (!spokenText) return;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.94;
    utterance.pitch = 1.04;

    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) {
      utterance.voice = viVoice;
    }

    this.currentId = id;
    this.notify();

    utterance.onend = () => {
      if (this.currentId === id) {
        this.currentId = null;
        this.notify();
      }
    };
    utterance.onerror = () => {
      if (this.currentId === id) {
        this.currentId = null;
        this.notify();
      }
    };

    window.speechSynthesis.speak(utterance);
  }
}

export const speechReader = new VietnameseSpeechReader();

export interface TrackInfo {
  title: string;
  artist: string;
}

export class AudioManager {
  private ctx: AudioContext | null = null;
  private bgmElement: HTMLAudioElement | null = null;
  private voElement: HTMLAudioElement | null = null;
  private bgmGain: GainNode | null = null;
  private initialized = false;
  private isFadingOut = false;
  private currentTrack: TrackInfo | null = null;

  init() {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.value = 0.75;
    this.bgmGain.connect(this.ctx.destination);
    
    this.initialized = true;
  }

  playBgm(url: string, trackInfo?: TrackInfo) {
    this.init();
    if (!this.ctx || !this.bgmGain) return;

    if (trackInfo) {
      this.currentTrack = trackInfo;
    } else {
      // Default placeholder if none provided
      this.currentTrack = {
        title: "Local Forecast Theme",
        artist: "Imgn8sn",
      };
    }

    if (!this.bgmElement) {
      this.bgmElement = new Audio(url);
      this.bgmElement.loop = true;
      this.bgmElement.crossOrigin = "anonymous";
      const source = this.ctx.createMediaElementSource(this.bgmElement);
      source.connect(this.bgmGain);
    }
    
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    
    // Reset fade flag and ensure volume is normal when starting
    this.isFadingOut = false;
    if (this.bgmGain) {
      this.bgmGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.bgmGain.gain.value = 0.75;
    }

    this.bgmElement.play().catch(e => console.warn("BGM play failed:", e));
  }

  getCurrentTrack(): TrackInfo | null {
    return this.currentTrack;
  }

  stopBgm() {
    if (this.bgmElement) {
      this.bgmElement.pause();
      this.bgmElement.currentTime = 0;
    }
  }

  /** Fade out the music at the end of the sequence. */
  fadeOutBgm() {
    if (this.isFadingOut) return;
    if (!this.ctx || !this.bgmGain || !this.bgmElement) return;
    
    this.isFadingOut = true;
    const now = this.ctx.currentTime;
    
    this.bgmGain.gain.cancelScheduledValues(now);
    // Explicitly lock in the current volume before ramping to prevent jumps
    this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value, now);
    this.bgmGain.gain.linearRampToValueAtTime(0.001, now + 3.0); // 3-second fade

    window.setTimeout(() => {
      this.stopBgm();
      // Reset gain for next run
      if (this.bgmGain && this.ctx) {
        this.bgmGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.bgmGain.gain.value = 0.75;
      }
      this.isFadingOut = false;
    }, 3000);
  }

  playNarration(url: string): Promise<void> {
    return new Promise((resolve) => {
      this.init();
      if (!this.ctx || !this.bgmGain) {
        resolve();
        return;
      }

      if (!this.voElement) {
        this.voElement = new Audio();
        this.voElement.crossOrigin = "anonymous";
        const source = this.ctx.createMediaElementSource(this.voElement);
        source.connect(this.ctx.destination);
      }
      
      this.voElement.src = url;
      
      // Duck BGM
      const now = this.ctx.currentTime;
      this.bgmGain.gain.cancelScheduledValues(now);
      this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value, now);
      this.bgmGain.gain.linearRampToValueAtTime(0.45, now + 0.12); // 120ms attack
      
      this.voElement.onended = () => {
        if (!this.ctx || !this.bgmGain) {
          resolve();
          return;
        }
        const endNow = this.ctx.currentTime;
        this.bgmGain.gain.cancelScheduledValues(endNow);
        this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value, endNow);
        this.bgmGain.gain.linearRampToValueAtTime(0.75, endNow + 0.25); // 250ms release
        resolve();
      };

      this.voElement.onerror = () => {
        console.warn("VO play failed due to error");
        resolve();
      };

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      this.voElement.play().catch(e => {
        console.warn("VO play failed:", e);
        resolve();
      });
    });
  }

  async playNarrationText(text: string): Promise<void> {
    if (!text) return;
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error("TTS failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      await this.playNarration(url);
    } catch (e) {
      console.warn("TTS fetch error:", e);
    }
  }
}

export const audioManager = new AudioManager();

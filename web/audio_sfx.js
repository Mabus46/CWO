// CyberWorldOne — Procedural WebAudio SFX Engine (CWO-G02)
// Zero external dependencies. Respects mute toggle, user gesture unlock, and Reduced Veil.
(function () {
  class CwoSfxEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.volume = 0.45;
      this.reducedVeil = false;
    }

    ensure() {
      if (this.muted) return null;
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
        }
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      } catch (_) {
        return null;
      }
    }

    setMuted(m) { this.muted = !!m; }
    setVolume(v) { this.volume = Math.max(0, Math.min(1, Number(v) || 0)); }
    setReducedVeil(r) { this.reducedVeil = !!r; }

    tone(freq, dur = 0.12, type = "sine", gainScale = 0.25, slideTo = null) {
      const ctx = this.ensure();
      if (!ctx || this.muted || this.volume <= 0) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = this.reducedVeil && type === "sawtooth" ? "triangle" : type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);

        const peak = this.volume * gainScale * (this.reducedVeil ? 0.6 : 1.0);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      } catch (_) {}
    }

    click() {
      this.tone(540, 0.06, "triangle", 0.16, 420);
    }

    choice() {
      this.tone(392, 0.12, "triangle", 0.18, 494);
      setTimeout(() => this.tone(587.33, 0.16, "sine", 0.14), 55);
    }

    word() {
      this.tone(523.25, 0.14, "sine", 0.18, 659.25);
    }

    whisper() {
      if (this.reducedVeil) {
        this.tone(196, 0.22, "sine", 0.14, 165);
      } else {
        this.tone(146, 0.28, "sawtooth", 0.16, 98);
        setTimeout(() => this.tone(110, 0.22, "triangle", 0.12, 82), 90);
      }
    }

    clear() {
      [523.25, 659.25, 783.99].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.22, "sine", 0.18), i * 70);
      });
    }

    cwoRise() {
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.18, "triangle", 0.16), i * 60);
      });
    }

    crystal() {
      this.tone(880, 0.36, "sine", 0.2, 1318.5);
      setTimeout(() => this.tone(1046.5, 0.42, "sine", 0.13), 80);
    }

    finale() {
      [261.63, 329.63, 392.0, 523.25, 659.25].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.55, "triangle", 0.15), i * 95);
      });
    }
  }

  window.CWO_SFX = new CwoSfxEngine();
})();

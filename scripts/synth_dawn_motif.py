#!/usr/bin/env python3
"""
CyberWorldOne — 100% Original Procedural Ambient Prototype Cue (MUS_MOTIF_DAWN_PROTO)
82 BPM, D major, warm pad + felt-piano harmonic chord swells + gentle morning shimmer.
Strictly ZERO melodic quote of any copyrighted song — pure original sustained harmony.
"""
import math, pathlib, struct, wave

OUT = pathlib.Path(__file__).resolve().parents[1] / "11_Audio_VO_And_Music" / "music" / "mus_motif_dawn_ambient_proto.wav"
OUT.parent.mkdir(parents=True, exist_ok=True)

SR = 16000
BPM = 82.0
BAR_SEC = (60.0 / BPM) * 4.0  # ~2.9268 s per 4/4 bar

# Dmaj9 -> Bm11 -> Gmaj7 -> A6sus4 (2 cycles = 8 bars ≈ 23.4 s)
CHORDS_HZ = [
    [146.83, 220.00, 277.18, 329.63, 369.99],  # Dmaj9
    [123.47, 185.00, 220.00, 293.66, 329.63],  # Bm11
    [196.00, 246.94, 293.66, 369.99, 440.00],  # Gmaj9 (bright dawn lift)
    [110.00, 164.81, 220.00, 293.66, 369.99],  # A6sus4 (open horizon)
]
PROGRESSION = CHORDS_HZ + CHORDS_HZ
TOTAL_SEC = len(PROGRESSION) * BAR_SEC
N_SAMPLES = int(SR * TOTAL_SEC)

samples = [0.0] * N_SAMPLES

def add_pad_chord(start_s, dur_s, freqs, amp=0.11):
    i0 = int(start_s * SR)
    n = int(dur_s * SR)
    for k in range(n):
        idx = i0 + k
        if idx >= N_SAMPLES:
            break
        t = k / SR
        u = k / max(1, n - 1)
        # Smooth raised-cosine pad envelope
        env = math.sin(math.pi * u) ** 1.35
        val = 0.0
        for fi, f in enumerate(freqs):
            detune = 1.0 + (0.0022 if fi % 2 == 0 else -0.0018)
            val += math.sin(2.0 * math.pi * f * t)
            val += 0.35 * math.sin(2.0 * math.pi * (f * detune) * t)
            val += 0.14 * math.sin(2.0 * math.pi * (f * 2.0) * t) * math.exp(-t * 0.65)
        samples[idx] += (val / (len(freqs) * 1.45)) * env * amp

def add_felt_piano_note(start_s, freq, dur_s=2.6, amp=0.13):
    i0 = int(start_s * SR)
    n = int(dur_s * SR)
    for k in range(n):
        idx = i0 + k
        if idx >= N_SAMPLES:
            break
        t = k / SR
        attack = 1.0 - math.exp(-t * 55.0)
        decay = math.exp(-t * 1.15)
        env = attack * decay
        # Soft upright felt piano harmonic blend
        val = (
            math.sin(2.0 * math.pi * freq * t)
            + 0.28 * math.sin(2.0 * math.pi * (2.0 * freq) * t) * math.exp(-t * 1.9)
            + 0.07 * math.sin(2.0 * math.pi * (3.0 * freq) * t) * math.exp(-t * 3.4)
        )
        samples[idx] += val * env * amp

for bi, chord in enumerate(PROGRESSION):
    t0 = bi * BAR_SEC
    add_pad_chord(max(0.0, t0 - 0.15), BAR_SEC + 0.35, chord, amp=0.32)
    # Gentle broken arpeggio (pure original harmonic pulse, no recognizable song tune)
    beat = BAR_SEC / 4.0
    add_felt_piano_note(t0 + 0.02, chord[0], 2.8, 0.22)
    add_felt_piano_note(t0 + beat * 1.0, chord[2], 2.2, 0.15)
    add_felt_piano_note(t0 + beat * 2.0, chord[4], 2.4, 0.14)
    add_felt_piano_note(t0 + beat * 3.0, chord[1] * 2.0, 2.0, 0.10)

# Gentle 1.5-second master fade in / fade out
fade_in = int(SR * 1.2)
fade_out = int(SR * 2.0)
for k in range(min(fade_in, N_SAMPLES)):
    samples[k] *= k / fade_in
for k in range(min(fade_out, N_SAMPLES)):
    samples[N_SAMPLES - 1 - k] *= k / fade_out

# Simple soft 1-pole lowpass + normalize to -2 dBFS
lp = 0.0
alpha = 0.28
for i in range(N_SAMPLES):
    lp += alpha * (samples[i] - lp)
    samples[i] = lp

peak = max(abs(x) for x in samples) or 1.0
gain = 0.78 / peak
pcm = bytearray()
for x in samples:
    s = max(-32767, min(32767, int(x * gain * 32767.0)))
    pcm.extend(struct.pack("<h", s))

with wave.open(str(OUT), "wb") as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(bytes(pcm))

print(f"WROTE {OUT} | {TOTAL_SEC:.1f}s | {OUT.stat().st_size/1024:.1f} KB")

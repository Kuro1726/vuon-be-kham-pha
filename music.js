'use strict';

// Warm multi-part marimba, chord pluck, and bass synthesis; no external audio or API.
class GardenMusic {
    constructor() {
        this.enabled = true;
        this.volume = 0.8;
        try {
            const saved = localStorage.getItem('vuon-van:music-volume');
            if (saved !== null && Number.isFinite(Number(saved))) this.volume = Math.max(0, Math.min(1, Number(saved)));
        } catch { /* The game works without storage. */ }
        this.scene = 'garden';
        this.ducked = false;
        this.context = null;
        this.output = null;
        this.timer = null;
        this.notes = new Set();
        this.step = 0;
        // 64 eighth-note steps (A-B-A-C) over C - G - Am - F / F - C - G7 - C.
        this.melody = [
            // A: bright playful theme
            72, 0, 76, 79, 84, 0, 79, 76, 74, 0, 79, 74, 71, 74, 79, 0,
            76, 0, 72, 69, 72, 76, 79, 0, 77, 76, 74, 72, 74, 0, 0, 0,
            // B: gentle ascending variation
            77, 0, 81, 84, 81, 79, 77, 0, 76, 0, 79, 84, 79, 76, 72, 0,
            74, 76, 77, 81, 79, 76, 74, 0, 79, 76, 74, 71, 72, 0, 0, 0
        ];
        // Bass roots and chord triads every 8 eighth-notes (1 bar of 4/4).
        this.bars = [
            [48, [60, 64, 67]], [43, [59, 62, 67]], [45, [60, 64, 69]], [41, [60, 65, 69]],
            [41, [60, 65, 69]], [48, [60, 64, 67]], [43, [62, 65, 67]], [48, [60, 64, 67]]
        ];
        const unlock = () => {
            if (this.enabled && !document.hidden && this.context?.state !== 'running') void this.setEnabled(true);
        };
        for (const event of ['pointerdown', 'pointerup', 'keydown']) document.addEventListener(event, unlock, { capture: true, passive: true });
        document.addEventListener('visibilitychange', () => { this.sync(); if (!document.hidden) unlock(); });
    }

    async setEnabled(enabled) {
        this.enabled = enabled;
        if (enabled) {
            try {
                const Context = window.AudioContext || window.webkitAudioContext;
                if (!this.context || this.context.state === 'closed') {
                    this.context = new Context();
                    this.output = null;
                    this.context.onstatechange = () => { this.sync(); this.onStateChange?.(); };
                }
                if (!this.output) {
                    this.output = this.context.createGain();
                    this.output.gain.value = 0;
                    const filter = this.context.createBiquadFilter();
                    filter.type = 'lowpass';
                    filter.frequency.value = 2200;
                    this.filter = filter;
                    filter.connect(this.output);
                    this.output.connect(this.context.destination);
                }
                await this.context.resume();
            } catch (error) {
                if (error?.name !== 'NotAllowedError' || !this.context) this.enabled = false;
            }
        }
        this.sync();
        return this.enabled;
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        try { localStorage.setItem('vuon-van:music-volume', String(this.volume)); } catch { /* Optional preference. */ }
        this.sync();
    }

    setScene(scene) {
        this.scene = scene;
        this.sync();
    }

    setDucked(ducked) {
        this.ducked = ducked;
        this.sync();
    }

    sync() {
        if (!this.context || !this.output) return;
        const playing = this.enabled && this.context.state === 'running' && this.scene !== 'question' && !document.hidden;
        const now = this.context.currentTime;
        this.output.gain.cancelScheduledValues(now);
        this.output.gain.setTargetAtTime(playing ? this.volume * (this.ducked ? 0.22 : 1) : 0, now, 0.04);
        if (playing && this.timer === null) {
            this.nextNote = now + 0.05;
            this.schedule();
        } else if (!playing) {
            clearTimeout(this.timer);
            this.timer = null;
            for (const note of this.notes) {
                try { note.stop(); } catch { /* A note may already have ended. */ }
            }
            this.notes.clear();
        }
    }

    schedule() {
        const eighth = 60 / 104 / 2;
        while (this.nextNote < this.context.currentTime + 0.45) {
            const idx = this.step % this.melody.length;
            const barIdx = Math.floor(idx / 8);
            const pos = idx % 8;
            const [bass, chord] = this.bars[barIdx];
            const pitch = this.melody[idx];

            // Lead marimba voice with soft harmonic shimmer.
            if (pitch) {
                this.voice(pitch, this.nextNote, eighth * 2.2, 0.19, 'sine');
                this.voice(pitch + 12, this.nextNote, eighth * 1.1, 0.04, 'triangle');
            }
            // Gentle chord arpeggio on beats 1, 2, 3, 4 (even eighth-notes).
            if (pos % 2 === 0) {
                const arpPitch = chord[(pos / 2) % chord.length];
                this.voice(arpPitch, this.nextNote, eighth * 2.4, 0.055, 'sine');
            }
            // Warm bass pulse on beats 1 and 3.
            if (pos === 0 || pos === 4) {
                this.voice(bass, this.nextNote, eighth * 3.5, pos === 0 ? 0.12 : 0.08, 'triangle');
            }
            // Subtle woodblock tap on off-beats 2 and 6.
            if (pos === 2 || pos === 6) {
                this.voice(91, this.nextNote, 0.045, 0.018, 'sine');
            }

            this.nextNote += eighth;
            this.step++;
        }
        this.timer = setTimeout(() => this.schedule(), 180);
    }

    voice(pitch, time, duration, volume, type = 'sine') {
        const oscillator = this.context.createOscillator();
        const envelope = this.context.createGain();
        oscillator.type = type;
        oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
        envelope.gain.setValueAtTime(0, time);
        envelope.gain.linearRampToValueAtTime(volume, time + 0.015);
        envelope.gain.exponentialRampToValueAtTime(volume * 0.4, time + duration * 0.45);
        envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        oscillator.connect(envelope);
        envelope.connect(this.filter || this.output);
        this.notes.add(oscillator);
        oscillator.onended = () => {
            this.notes.delete(oscillator);
            oscillator.disconnect();
            envelope.disconnect();
        };
        oscillator.start(time);
        oscillator.stop(time + duration + 0.02);
    }
}

const gardenMusic = new GardenMusic();

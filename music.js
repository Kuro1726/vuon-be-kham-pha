'use strict';

// Original pentatonic music. Synthesized locally; no recording or API.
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
        this.timer = null;
        this.notes = new Set();
        this.step = 0;
        this.melody = [72, 0, 76, 79, 81, 79, 76, 0, 74, 0, 76, 79, 76, 74, 72, 0,
            69, 0, 72, 76, 79, 76, 72, 0, 67, 0, 69, 72, 74, 72, 0, 0];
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
                    this.output.connect(this.context.destination);
                }
                await this.context.resume();
            } catch (error) {
                // Some browsers reject rather than suspend autoplay; keep the request for the first gesture.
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
        const beat = 60 / 86;
        while (this.nextNote < this.context.currentTime + 0.4) {
            const pitch = this.melody[this.step % this.melody.length];
            if (pitch) this.note(pitch, this.nextNote, beat * 1.5, 0.24);
            if (this.step % 8 === 0) this.note(this.step % 16 === 0 ? 48 : 53, this.nextNote, beat * 3, 0.09);
            this.nextNote += beat;
            this.step++;
        }
        this.timer = setTimeout(() => this.schedule(), 200);
    }

    note(pitch, time, duration, volume) {
        const oscillator = this.context.createOscillator();
        const envelope = this.context.createGain();
        oscillator.type = 'triangle';
        oscillator.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
        envelope.gain.setValueAtTime(0, time);
        envelope.gain.linearRampToValueAtTime(volume, time + 0.025);
        envelope.gain.exponentialRampToValueAtTime(volume * 0.45, time + duration * 0.5);
        envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        oscillator.connect(envelope);
        envelope.connect(this.output);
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

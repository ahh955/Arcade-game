// WebAudio synth: every sound is generated, no audio files. A tiny
// pentatonic night-market loop (gamelan-ish plucks) plus one-shot SFX.
export function createAudio() {
  let ctx = null;
  let muted = false;
  let musicTimer = null;
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5 pentatonic

  function ensure() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, when = 0) {
    const c = ensure();
    if (!c || muted) return;
    const t = c.currentTime + when;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  return {
    unlock() { ensure(); },
    get muted() { return muted; },
    toggleMute() { muted = !muted; return muted; },
    shoot() { tone(880, 0.08, 'square', 0.05); },
    hit() { tone(220, 0.07, 'triangle', 0.08); },
    kill() { tone(523.25, 0.12, 'sawtooth', 0.07); tone(784, 0.14, 'sawtooth', 0.05, 0.05); },
    coin() { tone(1318.5, 0.1, 'sine', 0.08); tone(1760, 0.16, 'sine', 0.06, 0.06); },
    hurt() { tone(110, 0.25, 'sawtooth', 0.12); },
    stallLost() { tone(98, 0.5, 'sawtooth', 0.12); tone(65.4, 0.6, 'sawtooth', 0.1, 0.15); },
    waveClear() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.18, 'triangle', 0.08, i * 0.09)); },
    gameOver() { [392, 311, 233, 175].forEach((f, i) => tone(f, 0.3, 'triangle', 0.09, i * 0.16)); },
    win() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.25, 'triangle', 0.09, i * 0.11)); },
    startMusic() {
      if (musicTimer) return;
      let step = 0;
      const pattern = [0, 2, 4, 2, 5, 4, 2, 1];
      musicTimer = setInterval(() => {
        if (muted) return;
        const f = SCALE[pattern[step % pattern.length]];
        tone(f, 0.5, 'sine', 0.035);
        if (step % 4 === 2) tone(f / 2, 0.6, 'triangle', 0.03);
        step++;
      }, 420);
    },
  };
}

/* ==========================================================================
   EC-82 // Web Audio Synthesizer, Guitar Amp & Sim Engine Sound Module
   Zero dependencies — 100% pure browser Web Audio API
   ========================================================================== */

(function () {
  const state = {
    ctx: null,
    master: null,
    analyser: null,
    enabled: true,
    waveform: 'square',
    cutoff: 2600,
    drive: 35,
    guitarOverdrive: true,
    engineOsc1: null,
    engineOsc2: null,
    engineGain: null,
    engineFilter: null
  };

  function ensureContext() {
    if (!state.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      state.ctx = new AudioCtx();
      state.master = state.ctx.createGain();
      state.master.gain.value = 0.24;

      state.analyser = state.ctx.createAnalyser();
      state.analyser.fftSize = 1024;
      state.analyser.smoothingTimeConstant = 0.82;

      state.master.connect(state.analyser);
      state.analyser.connect(state.ctx.destination);
    }
    if (state.ctx.state === 'suspended') {
      state.ctx.resume().catch(() => {});
    }
    return state.ctx;
  }

  function makeDistortionCurve(amount) {
    const k = typeof amount === 'number' ? amount : 40;
    const samples = 44100;
    const curve = new Float32Array(samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  function playClick(pitch = 680) {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.025);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

    osc.connect(gain);
    gain.connect(state.master);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  function playNote(freq, duration = 0.36) {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const shaper = ctx.createWaveShaper();
    const env = ctx.createGain();

    osc.type = state.waveform;
    osc.frequency.setValueAtTime(freq, now);

    sub.type = 'triangle';
    sub.frequency.setValueAtTime(freq / 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(9000, state.cutoff * 1.4), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(220, state.cutoff * 0.45), now + duration);
    filter.Q.value = 3.2;

    shaper.curve = makeDistortionCurve(state.drive * 1.2);
    shaper.oversample = '2x';

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.45, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    const subGain = ctx.createGain();
    subGain.gain.value = 0.25;

    osc.connect(shaper);
    sub.connect(subGain);
    subGain.connect(shaper);
    shaper.connect(filter);
    filter.connect(env);
    env.connect(state.master);

    osc.start(now);
    sub.start(now);
    osc.stop(now + duration + 0.02);
    sub.stop(now + duration + 0.02);
  }

  function playPowerChord(rootFreq) {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const ratios = [1, 1.498, 2]; // Root, Fifth, Octave
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(state.guitarOverdrive ? 140 : 12);
    shaper.oversample = '4x';

    const cab = ctx.createBiquadFilter();
    cab.type = 'lowpass';
    cab.frequency.setValueAtTime(state.guitarOverdrive ? 2900 : 4200, now);
    cab.Q.value = 1.6;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.36, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

    shaper.connect(cab);
    cab.connect(env);
    env.connect(state.master);

    ratios.forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      osc.type = state.guitarOverdrive ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(rootFreq * ratio, now + idx * 0.012);
      osc.detune.setValueAtTime((idx - 1) * 4, now);
      osc.connect(shaper);
      osc.start(now + idx * 0.012);
      osc.stop(now + 0.75);
    });
  }

  function updateEngine(rpm, active) {
    if (!state.enabled || !active) {
      stopEngine();
      return;
    }
    const ctx = ensureContext();
    if (!ctx) return;

    if (!state.engineOsc1) {
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();

      o1.type = 'sawtooth';
      o2.type = 'square';
      flt.type = 'lowpass';
      flt.frequency.value = 520;
      g.gain.value = 0.08;

      o1.connect(flt);
      o2.connect(flt);
      flt.connect(g);
      g.connect(state.master);

      o1.start();
      o2.start();

      state.engineOsc1 = o1;
      state.engineOsc2 = o2;
      state.engineFilter = flt;
      state.engineGain = g;
    }

    const baseHz = 42 + (rpm / 8800) * 185;
    const now = ctx.currentTime;
    state.engineOsc1.frequency.setTargetAtTime(baseHz, now, 0.03);
    state.engineOsc2.frequency.setTargetAtTime(baseHz * 1.5, now, 0.03);
    state.engineFilter.frequency.setTargetAtTime(280 + (rpm / 8800) * 1400, now, 0.04);
  }

  function stopEngine() {
    if (state.engineOsc1) {
      try {
        state.engineOsc1.stop();
        state.engineOsc2.stop();
      } catch (_) {}
      state.engineOsc1 = null;
      state.engineOsc2 = null;
      state.engineFilter = null;
      state.engineGain = null;
    }
  }

  function playShiftPop() {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.07);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(g);
    g.connect(state.master);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 95, 190, 290, 420, 520];
    notes.forEach((n, i) => {
      setTimeout(() => playNote(n, 0.28), times[i]);
    });
  }

  function playGoalHorn() {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [116.54, 146.83, 174.61, 233.08]; // Deep stadium brass chord
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(85);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);
    filter.Q.value = 2.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.42, now + 0.04);
    env.gain.setValueAtTime(0.38, now + 0.62);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.92);

    shaper.connect(filter);
    filter.connect(env);
    env.connect(state.master);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 1.5) * 6, now);
      osc.connect(shaper);
      osc.start(now);
      osc.stop(now + 0.95);
    });
  }

  function playShutter() {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Short mechanical shutter curtain noise burst
    const len = Math.floor(ctx.sampleRate * 0.085);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = i < len * 0.35 ? 1 - i / (len * 0.35) : Math.max(0, 0.7 - (i - len * 0.45) / (len * 0.45));
      ch[i] = (Math.random() * 2 - 1) * Math.max(0, env);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, now);
    bp.Q.value = 1.4;

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.45, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    noise.connect(bp);
    bp.connect(ng);
    ng.connect(state.master);
    noise.start(now);

    // Metallic mirror-slap latch clicks (open + close)
    [0, 0.042].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(idx === 0 ? 1150 : 880, now + offset);
      osc.frequency.exponentialRampToValueAtTime(190, now + offset + 0.022);
      g.gain.setValueAtTime(0.28, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.025);
      osc.connect(g);
      g.connect(state.master);
      osc.start(now + offset);
      osc.stop(now + offset + 0.028);
    });
  }

  function playWoodTap(janka = 1010) {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const base = 240 + Math.min(340, (janka / 1500) * 260);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 0.42, now + 0.09);

    g.gain.setValueAtTime(0.38, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(g);
    g.connect(state.master);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  function playSizzle() {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.55;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const crackle = Math.random() > 0.94 ? 1.0 : 0.35;
      ch[i] = (Math.random() * 2 - 1) * crackle * Math.sin(t * Math.PI);
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(3400, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(hp);
    hp.connect(g);
    g.connect(state.master);
    src.start(now);
  }

  function playBoardBreak() {
    if (!state.enabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Sharp wooden snap noise + low thump impact
    const len = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.6);
      ch[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1650, now);
    bp.Q.value = 1.1;

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.55, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    noise.connect(bp);
    bp.connect(ng);
    ng.connect(state.master);
    noise.start(now);

    const thump = ctx.createOscillator();
    const tg = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(210, now);
    thump.frequency.exponentialRampToValueAtTime(52, now + 0.1);
    tg.gain.setValueAtTime(0.45, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    thump.connect(tg);
    tg.connect(state.master);
    thump.start(now);
    thump.stop(now + 0.12);
  }

  window.EC_AUDIO = {
    state,
    ensureContext,
    playClick,
    playNote,
    playPowerChord,
    updateEngine,
    stopEngine,
    playShiftPop,
    playFanfare,
    playGoalHorn,
    playShutter,
    playWoodTap,
    playSizzle,
    playBoardBreak,
    getAnalyser: () => state.analyser,
    setEnabled(val) {
      state.enabled = Boolean(val);
      if (!state.enabled) stopEngine();
    },
    setWaveform(w) { state.waveform = w; },
    setCutoff(v) { state.cutoff = v; },
    setDrive(v) { state.drive = v; },
    setGuitarOverdrive(v) { state.guitarOverdrive = Boolean(v); }
  };
})();

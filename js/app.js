/* ==========================================================================
   EC-82 // ERIC CHANG — Interactive Application Controller
   ========================================================================== */

(function () {
  const DATA = window.EC_DATA;
  const AUDIO = window.EC_AUDIO;

  let repos = DATA.repos.map((r) => ({ ...r }));
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'featured';
  let activeCareerId = DATA.career[0].id;
  let lessonIndex = 0;
  let guitarIndex = 0;
  let paletteIndex = 0;
  let paletteItems = [];

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     TOAST NOTIFICATIONS
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#ec-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3000);
  }

  /* ------------------------------------------------------------------------
     THEME & AUDIO MASTER SWITCHES
     ------------------------------------------------------------------------ */
  function initMasterControls() {
    const savedTheme = localStorage.getItem('ec82-theme') || 'dark';
    applyTheme(savedTheme, false);

    $('#btn-theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'cream' ? 'dark' : 'cream';
      applyTheme(next, true);
      AUDIO.playClick(next === 'cream' ? 820 : 560);
    });

    const audioBtn = $('#btn-audio-toggle');
    audioBtn.addEventListener('click', () => {
      const next = !AUDIO.state.enabled;
      AUDIO.setEnabled(next);
      audioBtn.setAttribute('aria-pressed', String(!next));
      $('#audio-led').className = next ? 'led led--mint' : 'led';
      $('#audio-label').textContent = next ? 'SFX ON' : 'SFX OFF';
      if (next) AUDIO.playClick(760);
      showToast(next ? 'Web Audio synth engine armed' : 'Audio muted');
    });
  }

  function applyTheme(mode, notify) {
    if (mode === 'cream') {
      document.documentElement.setAttribute('data-theme', 'cream');
      $('#theme-label').textContent = 'CREAM';
    } else {
      document.documentElement.removeAttribute('data-theme');
      $('#theme-label').textContent = 'DARK';
    }
    localStorage.setItem('ec82-theme', mode);
    if (notify) showToast(`Chassis switched to ${mode.toUpperCase()} studio mode`);
  }

  /* ------------------------------------------------------------------------
     HERO SYNTH DECK, KNOBS & LIVE OSCILLOSCOPE
     ------------------------------------------------------------------------ */
  const SYNTH_NOTES = [
    { note: 'C4', key: 'a', freq: 261.63 },
    { note: 'D4', key: 's', freq: 293.66 },
    { note: 'E4', key: 'd', freq: 329.63 },
    { note: 'F4', key: 'f', freq: 349.23 },
    { note: 'G4', key: 'g', freq: 392.0 },
    { note: 'A4', key: 'h', freq: 440.0 },
    { note: 'B4', key: 'j', freq: 493.88 },
    { note: 'C5', key: 'k', freq: 523.25 }
  ];

  function initSynthConsole() {
    const keyWrap = $('#synth-keys');
    keyWrap.innerHTML = SYNTH_NOTES.map(
      (n) => `
      <button type="button" class="synth-key" data-key="${n.key}" data-freq="${n.freq}" data-note="${n.note}" aria-label="Play note ${n.note}">
        <span class="synth-key-note">${n.note}</span>
        <span class="synth-key-bind">${n.key.toUpperCase()}</span>
      </button>
    `
    ).join('');

    keyWrap.querySelectorAll('.synth-key').forEach((btn) => {
      const trigger = () => {
        const freq = Number(btn.dataset.freq);
        AUDIO.playNote(freq, 0.42);
        $('#scope-note').textContent = `${btn.dataset.note} · ${Math.round(freq)}Hz`;
        btn.classList.add('is-down');
        setTimeout(() => btn.classList.remove('is-down'), 160);
      };
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        trigger();
      });
    });

    // Waveform switcher
    $$('.wave-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.wave-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        AUDIO.setWaveform(btn.dataset.wave);
        AUDIO.playClick(720);
        $('#scope-wave').textContent = btn.textContent.trim();
      });
    });

    // Rotary Knobs (Drag vertically or scroll wheel)
    bindKnob('#knob-cutoff', '#val-cutoff', {
      min: 400,
      max: 6800,
      value: 2600,
      step: 160,
      format: (v) => `${(v / 1000).toFixed(1)}kHz`,
      onChange: (v) => AUDIO.setCutoff(v)
    });

    bindKnob('#knob-drive', '#val-drive', {
      min: 0,
      max: 100,
      value: 35,
      step: 5,
      format: (v) => `${Math.round(v)}%`,
      onChange: (v) => AUDIO.setDrive(v)
    });

    // Demo riff button
    $('#btn-play-riff').addEventListener('click', () => {
      const riff = [
        [261.63, 0],
        [329.63, 130],
        [392.0, 260],
        [523.25, 390],
        [392.0, 520],
        [440.0, 650],
        [523.25, 790]
      ];
      riff.forEach(([freq, delay], idx) => {
        setTimeout(() => {
          AUDIO.playNote(freq, 0.28);
          const match = SYNTH_NOTES.find((n) => Math.abs(n.freq - freq) < 1);
          if (match) {
            $('#scope-note').textContent = `${match.note} · DEMO`;
            const keyEl = keyWrap.querySelector(`[data-key="${match.key}"]`);
            if (keyEl) {
              keyEl.classList.add('is-down');
              setTimeout(() => keyEl.classList.remove('is-down'), 120);
            }
          }
          if (idx === riff.length - 1) {
            setTimeout(() => {
              $('#scope-note').textContent = 'READY';
            }, 400);
          }
        }, delay);
      });
    });

    startOscilloscope();
  }

  function bindKnob(dialSel, valSel, opts) {
    const dial = $(dialSel);
    const valEl = $(valSel);
    let current = opts.value;

    const render = () => {
      const ratio = (current - opts.min) / (opts.max - opts.min);
      const deg = -135 + ratio * 270;
      dial.style.transform = `rotate(${deg}deg)`;
      valEl.textContent = opts.format(current);
      opts.onChange(current);
    };

    let dragging = false;
    let startY = 0;
    let startVal = current;

    dial.addEventListener('pointerdown', (e) => {
      dragging = true;
      startY = e.clientY;
      startVal = current;
      dial.setPointerCapture(e.pointerId);
    });

    dial.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = startY - e.clientY;
      const range = opts.max - opts.min;
      current = Math.min(opts.max, Math.max(opts.min, startVal + (dy / 110) * range));
      render();
    });

    dial.addEventListener('pointerup', () => {
      dragging = false;
    });

    dial.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const dir = e.deltaY < 0 ? 1 : -1;
        current = Math.min(opts.max, Math.max(opts.min, current + dir * opts.step));
        render();
      },
      { passive: false }
    );

    render();
  }

  function startOscilloscope() {
    const canvas = $('#synth-scope');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height)) {
        canvas.width = Math.max(1, Math.floor(rect.width));
        canvas.height = Math.max(1, Math.floor(rect.height));
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Center phosphor baseline
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      const analyser = AUDIO.getAnalyser();
      let hasSignal = false;
      let buf = null;

      if (analyser) {
        buf = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteTimeDomainData(buf);
        for (let i = 0; i < buf.length; i += 8) {
          if (Math.abs(buf[i] - 128) > 2) {
            hasSignal = true;
            break;
          }
        }
      }

      ctx.lineWidth = 2.2;
      ctx.strokeStyle = hasSignal ? '#f59e0b' : '#34d399';
      ctx.shadowColor = hasSignal ? 'rgba(245, 158, 11, 0.55)' : 'rgba(52, 211, 153, 0.45)';
      ctx.shadowBlur = 8;
      ctx.beginPath();

      if (hasSignal && buf) {
        const slice = w / buf.length;
        for (let i = 0; i < buf.length; i++) {
          const v = buf[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * slice, y);
        }
      } else {
        phase += 0.035;
        for (let x = 0; x <= w; x += 3) {
          const norm = x / w;
          const env = Math.sin(norm * Math.PI);
          const y = h / 2 + Math.sin(norm * Math.PI * 6 + phase) * 16 * env + Math.sin(norm * Math.PI * 13 - phase * 1.4) * 5 * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      ctx.shadowBlur = 0;
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     CAREER SIGNAL PATH & UNWRITTEN SYLLABUS
     ------------------------------------------------------------------------ */
  function initCareerSection() {
    const selector = $('#channel-selector');
    selector.innerHTML = DATA.career
      .map(
        (c) => `
      <button type="button" class="channel-btn ${c.id === activeCareerId ? 'is-active' : ''}" data-career="${c.id}">
        <span class="channel-top">
          <span>${c.ch}</span>
          <span class="led ${c.id === activeCareerId ? 'led--amber' : ''}"></span>
        </span>
        <span class="channel-org">${c.shortOrg}</span>
        <span class="channel-years">${c.period.split(' ')[0]}</span>
      </button>
    `
      )
      .join('');

    selector.addEventListener('click', (e) => {
      const btn = e.target.closest('.channel-btn');
      if (!btn) return;
      activeCareerId = btn.dataset.career;
      AUDIO.playClick(640);
      renderCareerStage();
      selector.querySelectorAll('.channel-btn').forEach((b) => {
        const isCurrent = b.dataset.career === activeCareerId;
        b.classList.toggle('is-active', isCurrent);
        const led = b.querySelector('.led');
        led.className = isCurrent ? 'led led--amber' : 'led';
      });
    });

    // Skills
    $('#linkedin-skills').innerHTML = DATA.skills.map((s) => `<span class="skill-tag">${s}</span>`).join('');

    // Unwritten Syllabus Deck
    const renderLesson = () => {
      const item = DATA.syllabusLessons[lessonIndex];
      $('#syllabus-num').textContent = `${item.num} (${lessonIndex + 1}/${DATA.syllabusLessons.length})`;
      $('#syllabus-body').textContent = item.text;
    };

    $('#btn-prev-lesson').addEventListener('click', () => {
      lessonIndex = (lessonIndex - 1 + DATA.syllabusLessons.length) % DATA.syllabusLessons.length;
      AUDIO.playClick(580);
      renderLesson();
    });

    $('#btn-next-lesson').addEventListener('click', () => {
      lessonIndex = (lessonIndex + 1) % DATA.syllabusLessons.length;
      AUDIO.playClick(700);
      renderLesson();
    });

    renderCareerStage();
    renderLesson();
  }

  function renderCareerStage() {
    const c = DATA.career.find((item) => item.id === activeCareerId) || DATA.career[0];
    $('#career-stage').innerHTML = `
      <div class="career-stage-head">
        <div>
          <h3 class="career-role">${c.role}</h3>
          <p class="career-company">${c.org}</p>
        </div>
        <span class="career-period-tag">${c.period}</span>
      </div>
      <blockquote class="career-quote">${c.quote}</blockquote>
      <div class="career-columns">
        <div>
          <h4 class="career-col-title">Key Accomplishments</h4>
          <ul class="career-list">
            ${c.accomplishments.map((a) => `<li>${a}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 class="career-col-title">Lessons Learned</h4>
          <ul class="career-list">
            ${c.lessons.map((l) => `<li>${l}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     LIVE GITHUB REPO CARTRIDGE BAY & ARCADE CRT MODAL
     ------------------------------------------------------------------------ */
  function initRepoBay() {
    $$('.filter-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        $$('.filter-key').forEach((b) => b.classList.toggle('is-active', b.dataset.cat === activeCategory));
        AUDIO.playClick(660);
        renderRepos();
      });
    });

    $('#repo-search').addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderRepos();
    });

    $('#btn-sort-repos').addEventListener('click', () => {
      const order = ['featured', 'stars', 'live'];
      const labels = { featured: 'SORT: FEATURED', stars: 'SORT: STARS', live: 'SORT: PLAYABLE FIRST' };
      sortBy = order[(order.indexOf(sortBy) + 1) % order.length];
      $('#btn-sort-repos').textContent = labels[sortBy];
      AUDIO.playClick(710);
      renderRepos();
    });

    renderRepos();
    $('#stat-live').textContent = String(repos.filter((r) => r.liveUrl || r.siteUrl).length);
    syncLiveGitHub();
  }

  async function syncLiveGitHub() {
    const syncText = $('#github-sync-text');
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/echang15'),
        fetch('https://api.github.com/users/echang15/repos?per_page=100&sort=updated')
      ]);

      if (!reposRes.ok) throw new Error('GitHub rate limit');
      const liveRepos = await reposRes.json();
      const liveUser = userRes.ok ? await userRes.json() : null;

      if (liveUser && typeof liveUser.public_repos === 'number') {
        $('#stat-repos').textContent = String(liveUser.public_repos);
      }

      const byName = new Map(liveRepos.map((r) => [r.name.toLowerCase(), r]));
      repos = repos.map((item) => {
        const match = byName.get(item.name.toLowerCase());
        if (!match) return item;
        return {
          ...item,
          stars: match.stargazers_count ?? item.stars,
          forks: match.forks_count ?? item.forks,
          language: match.language || item.language,
          updatedAt: match.pushed_at || match.updated_at,
          liveUrl: item.liveUrl || (match.has_pages ? `https://echang15.github.io/${match.name}/` : null)
        };
      });

      const liveCount = repos.filter((r) => r.liveUrl || r.siteUrl).length;
      if (liveCount > 0) $('#stat-live').textContent = String(liveCount);

      syncText.textContent = `LIVE SYNCED WITH GITHUB API · ${liveRepos.length} PUBLIC REPOS`;
      $('#github-sync-led').className = 'led led--mint';
      renderRepos();
    } catch (_) {
      syncText.textContent = 'CACHED TELEMETRY LOADED · GITHUB.COM/ECHANG15';
      $('#github-sync-led').className = 'led led--amber';
    }
  }

  function renderRepos() {
    const grid = $('#repo-grid');
    let list = repos.filter((r) => {
      if (activeCategory === 'games' && r.category !== 'games') return false;
      if (activeCategory === 'sim' && r.category !== 'sim') return false;
      if (activeCategory === 'talks' && r.category !== 'talks') return false;
      if (activeCategory === 'web' && r.category !== 'web') return false;
      if (activeCategory === 'live' && !r.liveUrl && !r.siteUrl) return false;
      if (searchQuery) {
        const hay = `${r.name} ${r.title} ${r.description} ${r.language}`.toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    if (sortBy === 'stars') {
      list.sort((a, b) => b.stars - a.stars || Number(b.featured) - Number(a.featured));
    } else if (sortBy === 'live') {
      list.sort((a, b) => Number(Boolean(b.liveUrl || b.siteUrl)) - Number(Boolean(a.liveUrl || a.siteUrl)) || b.stars - a.stars);
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured) || b.stars - a.stars);
    }

    $('#repo-count-label').textContent = `SHOWING ${list.length} CARTRIDGES`;

    if (!list.length) {
      grid.innerHTML = `<div class="module" style="grid-column:1/-1;text-align:center;color:var(--ink-muted);font-family:var(--font-mono);">NO CARTRIDGES MATCH "${searchQuery.toUpperCase()}"</div>`;
      return;
    }

    const catLabels = {
      games: 'ARCADE CART',
      sim: 'SIM / IOT',
      talks: 'TALK / STORY',
      web: 'WEB MODULE'
    };

    grid.innerHTML = list
      .map((r) => {
        const color = DATA.languageColors[r.language] || '#94a3b8';
        return `
        <article class="cartridge">
          <div>
            <div class="cartridge-grip">
              <span class="cartridge-cat">${catLabels[r.category] || 'MODULE'}</span>
              <span class="cartridge-badges">
                <span><span class="lang-dot" style="background:${color}"></span> ${r.language || 'Code'}</span>
                ${r.stars > 0 ? `<span>★ ${r.stars}</span>` : ''}
              </span>
            </div>
            <h3 class="cartridge-title">${r.title}</h3>
            <p class="cartridge-desc">${r.description}</p>
          </div>
          <div class="cartridge-actions">
            ${
              r.liveUrl
                ? `<button type="button" class="hw-btn hw-btn--sm hw-btn--primary btn-launch-live" data-title="${r.title}" data-url="${r.liveUrl}">▶ LAUNCH</button>`
                : r.siteUrl
                  ? `<a class="hw-btn hw-btn--sm hw-btn--primary" href="${r.siteUrl}" target="_blank" rel="noopener noreferrer">LIVE SITE ↗</a>`
                  : ''
            }
            <a class="hw-btn hw-btn--sm" href="${r.url}" target="_blank" rel="noopener noreferrer">CODE ↗</a>
          </div>
        </article>
      `;
      })
      .join('');

    grid.querySelectorAll('.btn-launch-live').forEach((btn) => {
      btn.addEventListener('click', () => {
        AUDIO.playClick(820);
        openArcadeModal(btn.dataset.title, btn.dataset.url);
      });
    });
  }

  function openArcadeModal(title, url) {
    $('#arcade-modal-title').textContent = `LIVE CARTRIDGE // ${title.toUpperCase()}`;
    $('#arcade-external-link').href = url;
    $('#arcade-iframe').src = url;
    $('#arcade-backdrop').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeArcadeModal() {
    $('#arcade-backdrop').classList.remove('is-open');
    $('#arcade-iframe').src = 'about:blank';
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     OFF THE CLOCK — 4 INTERACTIVE INTEREST RACK MODULES
     ------------------------------------------------------------------------ */
  function initShredRack() {
    const chipWrap = $('#guitar-chips');
    chipWrap.innerHTML = DATA.guitars
      .map(
        (g, i) => `
      <button type="button" class="guitar-chip ${i === 0 ? 'is-active' : ''}" data-idx="${i}">${g.short || g.name}</button>
    `
      )
      .join('');

    const renderGuitar = () => {
      const g = DATA.guitars[guitarIndex];
      $('#guitar-spec-name').textContent = g.name;
      $('#guitar-spec-note').textContent = g.spec;
      chipWrap.querySelectorAll('.guitar-chip').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.idx) === guitarIndex);
      });
    };

    chipWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.guitar-chip');
      if (!btn) return;
      guitarIndex = Number(btn.dataset.idx);
      AUDIO.playClick(690);
      renderGuitar();
    });

    // Power chord shred pads
    const chords = [
      { label: 'E5', sub: 'Open', freq: 82.41 },
      { label: 'G5', sub: '3rd', freq: 98.0 },
      { label: 'A5', sub: '5th', freq: 110.0 },
      { label: 'B5', sub: '7th', freq: 123.47 },
      { label: 'C5', sub: '8th', freq: 130.81 },
      { label: 'D5', sub: '10th', freq: 146.83 }
    ];

    const padWrap = $('#chord-pads');
    padWrap.innerHTML = chords
      .map(
        (c) => `
      <button type="button" class="chord-pad" data-freq="${c.freq}" data-label="${c.label}">
        ${c.label}<span>${c.sub}</span>
      </button>
    `
      )
      .join('');

    padWrap.querySelectorAll('.chord-pad').forEach((pad) => {
      pad.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        AUDIO.playPowerChord(Number(pad.dataset.freq));
        pad.classList.add('is-down');
        setTimeout(() => pad.classList.remove('is-down'), 170);
      });
    });

    const odBtn = $('#btn-overdrive-toggle');
    odBtn.addEventListener('click', () => {
      const next = !AUDIO.state.guitarOverdrive;
      AUDIO.setGuitarOverdrive(next);
      odBtn.textContent = next ? 'AMP: HIGH-GAIN OD' : 'AMP: CLEAN TUBE';
      odBtn.setAttribute('aria-pressed', String(!next));
      AUDIO.playClick(next ? 800 : 540);
    });

    renderGuitar();
  }

  function initRaceHub() {
    const lightsWrap = $('#shift-lights');
    lightsWrap.innerHTML = Array.from({ length: 12 }, (_, i) => `<span class="shift-led" data-i="${i}"></span>`).join('');
    const leds = Array.from(lightsWrap.querySelectorAll('.shift-led'));

    let rpm = 1400;
    let gear = 1;
    let throttling = false;
    let lastTick = performance.now();

    const gearRatios = [0, 3.6, 2.45, 1.82, 1.42, 1.15, 0.94];
    const throttleBtn = $('#btn-throttle');

    const startThrottle = () => {
      throttling = true;
      throttleBtn.classList.add('is-pressed');
    };
    const stopThrottle = () => {
      throttling = false;
      throttleBtn.classList.remove('is-pressed');
      AUDIO.stopEngine();
    };

    throttleBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      startThrottle();
    });
    window.addEventListener('pointerup', stopThrottle);
    window.addEventListener('pointercancel', stopThrottle);

    $('#btn-upshift').addEventListener('click', () => {
      if (gear < 6) {
        gear++;
        rpm = Math.max(2400, rpm * 0.66);
        AUDIO.playShiftPop();
      }
    });

    $('#btn-downshift').addEventListener('click', () => {
      if (gear > 1) {
        gear--;
        rpm = Math.min(8400, rpm * 1.32);
        AUDIO.playShiftPop();
      }
    });

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;

      if (throttling) {
        const accel = (6200 / gearRatios[gear]) * 1.45;
        rpm += accel * dt;
        if (rpm >= 8650) {
          rpm = 8500 + Math.sin(now * 0.09) * 160; // Rev limiter bounce
        }
        AUDIO.updateEngine(rpm, true);
      } else {
        rpm = Math.max(1250, rpm - 3800 * dt);
      }

      const mph = Math.max(0, Math.round((rpm / 8600) * (186 / gearRatios[gear]) * 0.94));
      $('#race-rpm').textContent = Math.round(rpm).toLocaleString();
      $('#race-mph').textContent = `${mph}`;
      $('#race-gear').textContent = String(gear);

      const litCount = Math.floor(((rpm - 2600) / (8400 - 2600)) * 12);
      leds.forEach((led, idx) => {
        led.className = 'shift-led';
        if (idx < litCount) {
          if (idx < 5) led.classList.add('on-green');
          else if (idx < 9) led.classList.add('on-amber');
          else led.classList.add('on-red');
        }
      });

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function initDadJokes() {
    let jokeIdx = 0;
    const jokeEl = $('#mirror-joke-text');
    const sourceEl = $('#mirror-joke-source');
    const clockEl = $('#mirror-clock');

    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    updateClock();
    setInterval(updateClock, 15000);

    async function fetchJoke() {
      AUDIO.playClick(740);
      jokeEl.classList.add('is-fading');
      try {
        const res = await fetch('https://icanhazdadjoke.com/', {
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error('offline');
        const data = await res.json();
        setTimeout(() => {
          jokeEl.textContent = data.joke;
          sourceEl.textContent = 'LIVE // ICANHAZDADJOKE.COM';
          jokeEl.classList.remove('is-fading');
        }, 200);
      } catch (_) {
        const fallback = DATA.fallbackDadJokes[jokeIdx % DATA.fallbackDadJokes.length];
        jokeIdx++;
        setTimeout(() => {
          jokeEl.textContent = fallback;
          sourceEl.textContent = 'CACHED // MMM-DAD-JOKES';
          jokeEl.classList.remove('is-fading');
        }, 200);
      }
    }

    $('#btn-new-joke').addEventListener('click', fetchJoke);
    // Load first fresh joke subtly
    jokeEl.textContent = DATA.fallbackDadJokes[0];
  }

  function initKegerator() {
    const wrap = $('#tap-list');
    wrap.innerHTML = DATA.taps
      .map(
        (t) => `
      <div class="tap-row" data-beer="${t.beer}" role="button" tabindex="0" aria-label="Pour ${t.beer}">
        <div class="tap-pour-fill"></div>
        <div class="tap-info">
          <div class="tap-name">TAP 0${t.num} · ${t.beer}</div>
          <div class="tap-brewery">${t.brewery}</div>
        </div>
        <span class="tap-abv">${t.abv} ABV</span>
      </div>
    `
      )
      .join('');

    wrap.querySelectorAll('.tap-row').forEach((row) => {
      const pour = () => {
        AUDIO.playClick(520);
        row.classList.remove('is-pouring');
        void row.offsetWidth;
        row.classList.add('is-pouring');
        showToast(`Pouring a cold ${row.dataset.beer} from Merritt Brew House!`);
        setTimeout(() => row.classList.remove('is-pouring'), 1200);
      };
      row.addEventListener('click', pour);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pour();
        }
      });
    });
  }

  function initSmartHomeLab() {
    const strip = $('#wled-strip');
    const presetsWrap = $('#wled-presets');
    const nodesWrap = $('#smarthome-nodes');
    if (!strip || !presetsWrap || !nodesWrap) return;

    const nodes = DATA.smartHomeNodes.map((n) => ({ ...n }));
    let activePreset = DATA.smartHomePresets[0];
    let step = 0;

    strip.innerHTML = Array.from({ length: 16 }, () => `<span class="wled-pixel"></span>`).join('');
    const pixels = Array.from(strip.querySelectorAll('.wled-pixel'));

    presetsWrap.innerHTML = DATA.smartHomePresets
      .map(
        (p, i) => `
      <button type="button" class="guitar-chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${p.name}</button>
    `
      )
      .join('');

    function renderNodes() {
      nodesWrap.innerHTML = nodes
        .map(
          (n) => `
        <button type="button" class="node-switch ${n.on ? 'is-on' : ''}" data-node="${n.id}" aria-pressed="${n.on}">
          <span>
            <span class="node-name">${n.name}</span>
            <span class="node-meta">${n.meta}</span>
          </span>
          <span class="led ${n.on ? 'led--mint' : ''}" aria-hidden="true"></span>
        </button>
      `
        )
        .join('');

      const onlineCount = nodes.filter((n) => n.on).length;
      const wledOn = nodes.find((n) => n.id === 'wled')?.on;
      $('#smarthome-status').textContent = `${onlineCount} / ${nodes.length} NODES ONLINE · ${wledOn ? `WLED ${activePreset.name}` : 'WLED STANDBY'}`;
    }

    presetsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      activePreset = DATA.smartHomePresets.find((p) => p.id === btn.dataset.preset) || activePreset;
      presetsWrap.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b.dataset.preset === activePreset.id));
      AUDIO.playClick(760);
      renderNodes();
    });

    nodesWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-node]');
      if (!btn) return;
      const target = nodes.find((n) => n.id === btn.dataset.node);
      if (!target) return;
      target.on = !target.on;
      AUDIO.playClick(target.on ? 720 : 480);
      renderNodes();
      showToast(`${target.name}: ${target.on ? 'ONLINE' : 'OFFLINE'}`);
    });

    renderNodes();

    setInterval(() => {
      const wledOn = nodes.find((n) => n.id === 'wled')?.on;
      step = (step + 1) % 16;
      pixels.forEach((px, idx) => {
        if (!wledOn) {
          px.style.background = 'rgba(255, 255, 255, 0.05)';
          px.style.boxShadow = 'none';
          return;
        }
        const color = activePreset.colors[(idx + step) % activePreset.colors.length];
        const wave = 0.45 + 0.55 * Math.abs(Math.sin((idx + step) * 0.45));
        px.style.background = color;
        px.style.opacity = String(wave.toFixed(2));
        px.style.boxShadow = `0 0 8px ${color}88`;
      });
    }, 150);
  }

  function initArenaModule() {
    let mode = 'hockey';
    let goals = 3;
    let boards = 10;
    let clutches = 5;
    let lampTimer = null;

    const renderMode = () => {
      $('#arena-mode-hockey').classList.toggle('is-active', mode === 'hockey');
      $('#arena-mode-karate').classList.toggle('is-active', mode === 'karate');
      $('#arena-mode-esports').classList.toggle('is-active', mode === 'esports');
      const repoLink = $('#arena-repo-link');

      if (mode === 'hockey') {
        $('#arena-badge').textContent = 'KNIGHTS HOCKEY';
        $('#arena-kicker').textContent = 'ON THE ICE // SERVERLESS AWS PORTAL';
        $('#arena-stat1-label').textContent = 'Knights Goals';
        $('#arena-stat1-val').textContent = String(goals).padStart(2, '0');
        $('#arena-stat2-label').textContent = 'Period';
        $('#arena-stat2-val').textContent = '3RD';
        $('#arena-stat3-label').textContent = 'Rink';
        $('#arena-stat3-val').textContent = 'ICE';
        $('#arena-note').textContent =
          'Lifelong ice hockey player & builder of the NHL-style Knights Hockey team portal (schedules, skater/goalie stats, and game-day rosters on AWS).';
        $('#btn-arena-trigger').textContent = 'SOUND GOAL HORN';
        repoLink.style.display = '';
        repoLink.textContent = 'DEKNIGHTSHOCKEY.COM ↗';
        repoLink.href = 'https://deknightshockey.com';
      } else if (mode === 'karate') {
        $('#arena-badge').textContent = 'BLACK BELT';
        $('#arena-kicker').textContent = 'KARATE // DISCIPLINE · KATA · SPARRING';
        $('#arena-stat1-label').textContent = 'Boards Broken';
        $('#arena-stat1-val').textContent = String(boards).padStart(2, '0');
        $('#arena-stat2-label').textContent = 'Belt Rank';
        $('#arena-stat2-val').textContent = 'BLK';
        $('#arena-stat3-label').textContent = 'Focus';
        $('#arena-stat3-val').textContent = 'DOJO';
        $('#arena-note').textContent =
          'Earned my Black Belt in Karate — years of kata, sparring, and showing up consistently to sharpen discipline and master the fundamentals.';
        $('#btn-arena-trigger').textContent = 'STRIKE BOARD (KIAI!)';
        repoLink.style.display = 'none';
      } else {
        $('#arena-badge').textContent = '$50/MO · UD ’04';
        $('#arena-kicker').textContent = 'FORMER SPONSORED VIDEO GAME PLAYER';
        $('#arena-stat1-label').textContent = 'Clutch Rounds';
        $('#arena-stat1-val').textContent = String(clutches).padStart(2, '0');
        $('#arena-stat2-label').textContent = 'Contract';
        $('#arena-stat2-val').textContent = '$50';
        $('#arena-stat3-label').textContent = 'CS2 Dash';
        $('#arena-stat3-val').textContent = '5v10';
        $('#arena-note').textContent =
          'Former sponsored competitive video game player in college (a glorious $50/month!) — now building 1080p CS2 stadium broadcast dashboards with WLED cues.';
        $('#btn-arena-trigger').textContent = 'TRIGGER CLUTCH ACE';
        repoLink.style.display = '';
        repoLink.textContent = 'CS2 STADIUM DASH ↗';
        repoLink.href = 'https://github.com/echang15/cs2-dash';
      }
    };

    $('#arena-mode-hockey').addEventListener('click', () => {
      mode = 'hockey';
      AUDIO.playClick(660);
      renderMode();
    });

    $('#arena-mode-karate').addEventListener('click', () => {
      mode = 'karate';
      AUDIO.playClick(700);
      renderMode();
    });

    $('#arena-mode-esports').addEventListener('click', () => {
      mode = 'esports';
      AUDIO.playClick(740);
      renderMode();
    });

    $('#btn-arena-trigger').addEventListener('click', () => {
      const lamp = $('#goal-lamp');
      const lampLed = $('#goal-lamp-led');
      const lampText = $('#goal-lamp-text');

      if (mode === 'hockey') {
        goals++;
        AUDIO.playGoalHorn();
        lampText.textContent = 'GOAL!!';
        showToast('🚨 KNIGHTS SCORE! Goal horn sounded!');
      } else if (mode === 'karate') {
        boards++;
        if (typeof AUDIO.playBoardBreak === 'function') AUDIO.playBoardBreak();
        else AUDIO.playClick(420);
        lampText.textContent = 'OSU!!';
        showToast('🥋 Clean strike! Black Belt board break.');
      } else {
        clutches++;
        AUDIO.playFanfare();
        lampText.textContent = 'ACE!!';
        showToast('🏆 1v4 CLUTCH! Sponsored gamer muscle memory still intact.');
      }

      renderMode();
      lamp.classList.add('is-flashing');
      lampLed.className = 'led led--vermilion';
      clearTimeout(lampTimer);
      lampTimer = setTimeout(() => {
        lamp.classList.remove('is-flashing');
        lampLed.className = 'led';
        lampText.textContent = 'STANDBY';
      }, 1300);
    });

    renderMode();
  }

  function initShutterDeck() {
    const chipsWrap = $('#photo-chips');
    const flashEl = $('#vf-flash');
    if (!chipsWrap || !DATA.photoFrames) return;

    let frameIdx = 0;
    let snaps = 50;

    chipsWrap.innerHTML = DATA.photoFrames
      .map(
        (f, i) => `
      <button type="button" class="guitar-chip ${i === 0 ? 'is-active' : ''}" data-frame="${i}">${f.short}</button>
    `
      )
      .join('');

    const renderFrame = () => {
      const f = DATA.photoFrames[frameIdx];
      $('#vf-frame-tag').textContent = `FRAME ${String(frameIdx + 1).padStart(2, '0')} / ${String(DATA.photoFrames.length).padStart(2, '0')}`;
      $('#vf-title').textContent = f.title;
      $('#vf-note').textContent = f.note;
      $('#vf-exposure').textContent = f.exposure;
      $('#shutter-count').textContent = `${snaps}+`;
      chipsWrap.querySelectorAll('[data-frame]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.frame) === frameIdx);
      });
    };

    const triggerFlash = () => {
      flashEl.classList.remove('is-flashing');
      void flashEl.offsetWidth;
      flashEl.classList.add('is-flashing');
      setTimeout(() => flashEl.classList.remove('is-flashing'), 70);
    };

    chipsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-frame]');
      if (!btn) return;
      frameIdx = Number(btn.dataset.frame);
      AUDIO.playClick(700);
      renderFrame();
    });

    $('#btn-snap-shutter').addEventListener('click', () => {
      if (typeof AUDIO.playShutter === 'function') AUDIO.playShutter();
      else AUDIO.playClick(920);
      triggerFlash();
      snaps++;
      frameIdx = (frameIdx + 1) % DATA.photoFrames.length;
      renderFrame();
      showToast(`📸 Captured: ${DATA.photoFrames[frameIdx].title}`);
    });

    renderFrame();
  }

  function initWoodshop() {
    const chipsWrap = $('#wood-chips');
    if (!chipsWrap || !DATA.woodSpecies) return;
    let idx = 0;

    chipsWrap.innerHTML = DATA.woodSpecies
      .map(
        (w, i) => `
      <button type="button" class="guitar-chip ${i === 0 ? 'is-active' : ''}" data-wood="${i}">${w.short}</button>
    `
      )
      .join('');

    const renderWood = () => {
      const w = DATA.woodSpecies[idx];
      $('#wood-swatch').style.background = w.swatch;
      $('#wood-name').textContent = w.name;
      $('#wood-grain').textContent = w.grain;
      $('#wood-joinery').textContent = w.joinery;
      $('#wood-janka').textContent = `${w.janka.toLocaleString()} lbf Janka`;
      chipsWrap.querySelectorAll('[data-wood]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.wood) === idx);
      });
    };

    chipsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wood]');
      if (!btn) return;
      idx = Number(btn.dataset.wood);
      if (typeof AUDIO.playWoodTap === 'function') AUDIO.playWoodTap(DATA.woodSpecies[idx].janka);
      renderWood();
    });

    $('#btn-wood-tap').addEventListener('click', () => {
      const w = DATA.woodSpecies[idx];
      if (typeof AUDIO.playWoodTap === 'function') AUDIO.playWoodTap(w.janka);
      showToast(`🪵 Solid ${w.name} (${w.janka.toLocaleString()} lbf Janka) — ready for the bench!`);
    });

    renderWood();
  }

  function initKitchen() {
    const chipsWrap = $('#cook-chips');
    if (!chipsWrap || !DATA.cookModes) return;
    let idx = 0;

    chipsWrap.innerHTML = DATA.cookModes
      .map(
        (c, i) => `
      <button type="button" class="guitar-chip ${i === 0 ? 'is-active' : ''}" data-cook="${i}">${c.short}</button>
    `
      )
      .join('');

    const renderCook = () => {
      const c = DATA.cookModes[idx];
      $('#cook-title').textContent = c.title;
      $('#cook-note').textContent = c.note;
      $('#cook-surface').textContent = c.surface;
      $('#cook-target').textContent = c.target;
      chipsWrap.querySelectorAll('[data-cook]').forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.cook) === idx);
      });
    };

    chipsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cook]');
      if (!btn) return;
      idx = Number(btn.dataset.cook);
      AUDIO.playClick(680);
      renderCook();
    });

    $('#btn-cook-sizzle').addEventListener('click', () => {
      const c = DATA.cookModes[idx];
      if (typeof AUDIO.playSizzle === 'function') AUDIO.playSizzle();
      showToast(`🔥 ${c.title} at ${c.surface} — dinner is underway!`);
    });

    renderCook();
  }

  /* ------------------------------------------------------------------------
     COMMAND PALETTE (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  function buildCommands() {
    const cmds = [
      { title: 'Open LinkedIn Profile', sub: 'linkedin.com/in/echang15', run: () => window.open(DATA.profile.linkedin, '_blank') },
      { title: 'Open GitHub Profile', sub: 'github.com/echang15', run: () => window.open(DATA.profile.github, '_blank') },
      { title: 'Launch Interactive Terminal', sub: 'eric@ec82:~$', run: () => openTerminal() },
      { title: 'Jump to Career Signal Path', sub: 'Barclays · JPMC · Top Line · UD', run: () => $('#career').scrollIntoView({ behavior: 'smooth' }) },
      { title: 'Jump to Cartridge Bay (Repos)', sub: 'Live GitHub Explorer', run: () => $('#repos').scrollIntoView({ behavior: 'smooth' }) },
      { title: 'Jump to Off The Clock Rack', sub: 'Smart Home · Hockey · Guitar · Wedding Photo · Sim', run: () => $('#playground').scrollIntoView({ behavior: 'smooth' }) },
      { title: 'Snap Wedding Shutter Frame', sub: '50+ Weddings · Colorado · Ice Rinks · Wineries · Zoos', run: () => { $('#btn-snap-shutter').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#btn-snap-shutter').click(); } },
      { title: 'Sound Ice Hockey Goal Horn', sub: 'Knights Hockey Arena Module', run: () => { $('#playground').scrollIntoView({ behavior: 'smooth' }); $('#arena-mode-hockey').click(); $('#btn-arena-trigger').click(); } },
      { title: 'Toggle Studio Chassis Theme', sub: 'Dark Studio / Dieter Rams Cream', run: () => $('#btn-theme-toggle').click() },
      { title: 'Pull Fresh Dad Joke', sub: 'Pi Smart Mirror · MMM-Dad-Jokes', run: () => { $('#playground').scrollIntoView({ behavior: 'smooth' }); $('#btn-new-joke').click(); } }
    ];

    repos
      .filter((r) => r.liveUrl || r.siteUrl)
      .forEach((r) => {
        if (r.liveUrl) {
          cmds.push({
            title: `▶ Launch ${r.title}`,
            sub: `Live GitHub Pages · ${r.name}`,
            run: () => openArcadeModal(r.title, r.liveUrl)
          });
        } else if (r.siteUrl) {
          cmds.push({
            title: `↗ Open ${r.title}`,
            sub: r.siteUrl.replace(/^https?:\/\//, ''),
            run: () => window.open(r.siteUrl, '_blank')
          });
        }
      });

    return cmds;
  }

  function initCommandPalette() {
    const backdrop = $('#palette-backdrop');
    const input = $('#palette-input');
    const listEl = $('#palette-list');

    function renderPalette() {
      const q = input.value.trim().toLowerCase();
      paletteItems = buildCommands().filter((c) => `${c.title} ${c.sub}`.toLowerCase().includes(q));
      paletteIndex = Math.min(paletteIndex, Math.max(0, paletteItems.length - 1));

      listEl.innerHTML = paletteItems
        .map(
          (item, i) => `
        <button type="button" class="palette-item ${i === paletteIndex ? 'is-selected' : ''}" data-i="${i}">
          <span class="palette-item-title">${item.title}</span>
          <span class="palette-item-sub">${item.sub}</span>
        </button>
      `
        )
        .join('');

      listEl.querySelectorAll('.palette-item').forEach((btn) => {
        btn.addEventListener('click', () => executePalette(Number(btn.dataset.i)));
      });
    }

    function executePalette(idx) {
      const item = paletteItems[idx];
      closePalette();
      if (item) {
        AUDIO.playClick(780);
        item.run();
      }
    }

    function openPalette() {
      backdrop.classList.add('is-open');
      input.value = '';
      paletteIndex = 0;
      renderPalette();
      setTimeout(() => input.focus(), 30);
    }

    function closePalette() {
      backdrop.classList.remove('is-open');
    }

    $('#btn-palette-open').addEventListener('click', () => {
      AUDIO.playClick(700);
      openPalette();
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener('input', () => {
      paletteIndex = 0;
      renderPalette();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        paletteIndex = (paletteIndex + 1) % Math.max(1, paletteItems.length);
        renderPalette();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        paletteIndex = (paletteIndex - 1 + Math.max(1, paletteItems.length)) % Math.max(1, paletteItems.length);
        renderPalette();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executePalette(paletteIndex);
      } else if (e.key === 'Escape') {
        closePalette();
      }
    });

    window.EC_OPEN_PALETTE = openPalette;
    window.EC_CLOSE_PALETTE = closePalette;
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE TERMINAL (eric@ec82:~$)
     ------------------------------------------------------------------------ */
  function openTerminal() {
    $('#terminal-backdrop').classList.add('is-open');
    setTimeout(() => $('#terminal-input').focus(), 40);
  }

  function closeTerminal() {
    $('#terminal-backdrop').classList.remove('is-open');
  }

  function initTerminal() {
    const out = $('#terminal-output');
    const input = $('#terminal-input');
    const backdrop = $('#terminal-backdrop');

    const print = (text, cls = '') => {
      const div = document.createElement('div');
      div.className = `term-line ${cls}`;
      div.textContent = text;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    };

    print('EC-82 WORKSTATION OS v2.6 // ERIC CHANG (echang15)', 'term-accent');
    print('Type "help" for available commands. Try "whoami", "hobbies", "snap", "horn", or "play mainframe".', 'term-muted');

    function handleCommand(raw) {
      const cmd = raw.trim();
      if (!cmd) return;
      print(`eric@ec82:~$ ${cmd}`, 'term-cmd');
      const [verb, ...rest] = cmd.toLowerCase().split(/\s+/);
      const arg = rest.join(' ');

      switch (verb) {
        case 'help':
          print('Commands: whoami | career | patents | hobbies | snap | horn | repos | play <game> | guitars | taps | lessons | joke | linkedin | theme | clear');
          break;
        case 'whoami':
          print(`${DATA.profile.name} (@${DATA.profile.handle}) — ${DATA.profile.headline}`);
          print(DATA.profile.origin, 'term-muted');
          break;
        case 'career':
          DATA.career.forEach((c) => print(`[${c.period}] ${c.org} — ${c.role}`));
          break;
        case 'patents':
          print('13 total patents during 17 years at JPMorganChase — named Prolific Inventor.', 'term-accent');
          break;
        case 'hobbies':
          print('Off The Clock — Hardware & Hobbies:');
          DATA.hobbies.forEach((h) => print(`  • ${h}`));
          break;
        case 'snap':
        case 'photo':
          AUDIO.playShutter();
          print('📸 CLICK! Retired pro wedding photographer — 50+ weddings from Colorado to ice rinks, wineries & zoos.', 'term-accent');
          break;
        case 'horn':
          AUDIO.playGoalHorn();
          print('🚨 HONNNNNNNNK!! Knights Hockey goal horn sounded!', 'term-accent');
          break;
        case 'repos':
          print(`Top featured builds (${repos.length} cataloged):`);
          repos.slice(0, 8).forEach((r) => print(`  • ${r.name.padEnd(22)} ${r.liveUrl ? '[LIVE]' : '[CODE]'}  ${r.title}`));
          break;
        case 'play': {
          const playable = repos.filter((r) => r.liveUrl);
          if (!arg) {
            print('Playable cartridges: ' + playable.map((r) => r.name).join(', '));
            break;
          }
          const hit = playable.find((r) => r.name.toLowerCase().includes(arg) || r.title.toLowerCase().includes(arg));
          if (hit) {
            print(`Booting cartridge: ${hit.title}...`, 'term-accent');
            closeTerminal();
            openArcadeModal(hit.title, hit.liveUrl);
          } else {
            print(`No live cartridge matching "${arg}". Try: mainframe, stump, cricket, guitars, ontap`, 'term-err');
          }
          break;
        }
        case 'guitars':
          print('Two decades of pointy headstocks and Floyd Roses:');
          DATA.guitars.forEach((g) => print(`  🎸 ${g.name} — ${g.spec}`));
          break;
        case 'taps':
          print('Merritt Brew House — Currently On Tap:');
          DATA.taps.forEach((t) => print(`  🍺 Tap ${t.num}: ${t.beer} (${t.brewery}) · ${t.abv}`));
          break;
        case 'lessons':
          DATA.syllabusLessons.forEach((l) => print(`${l.num}: ${l.text}`));
          break;
        case 'joke':
          print(DATA.fallbackDadJokes[Math.floor(Math.random() * DATA.fallbackDadJokes.length)], 'term-accent');
          break;
        case 'linkedin':
          print(`Opening ${DATA.profile.linkedin} ...`, 'term-accent');
          window.open(DATA.profile.linkedin, '_blank');
          break;
        case 'theme':
          $('#btn-theme-toggle').click();
          print('Toggled studio chassis theme.', 'term-accent');
          break;
        case 'clear':
          out.innerHTML = '';
          break;
        default:
          print(`Command not found: "${verb}". Type "help" to inspect EC-82 commands.`, 'term-err');
      }
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleCommand(input.value);
        input.value = '';
        AUDIO.playClick(700);
      } else if (e.key === 'Escape') {
        closeTerminal();
      }
    });

    $('#btn-open-terminal').addEventListener('click', () => {
      AUDIO.playClick(740);
      openTerminal();
    });
    $('#btn-close-terminal').addEventListener('click', closeTerminal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeTerminal();
    });
  }

  /* ------------------------------------------------------------------------
     GLOBAL SHORTCUTS, MODAL CLOSE & KONAMI CODE EASTER EGG
     ------------------------------------------------------------------------ */
  function initGlobalShortcuts() {
    $('#btn-close-arcade').addEventListener('click', closeArcadeModal);
    $('#arcade-backdrop').addEventListener('click', (e) => {
      if (e.target === $('#arcade-backdrop')) closeArcadeModal();
    });

    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let kPos = 0;

    window.addEventListener('keydown', (e) => {
      // Cmd/Ctrl + K for Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.EC_OPEN_PALETTE();
        return;
      }

      // Konami check
      if (e.key === konami[kPos] || e.key.toLowerCase() === konami[kPos]) {
        kPos++;
        if (kPos === konami.length) {
          kPos = 0;
          AUDIO.playFanfare();
          showToast('🏆 SPONSORED GAMER MODE UNLOCKED (+$50/MO · UD ’04)');
        }
      } else {
        kPos = 0;
      }

      if (e.key === 'Escape') {
        closeArcadeModal();
        closeTerminal();
        window.EC_CLOSE_PALETTE();
        return;
      }

      // Ignore single-key shortcuts while typing
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      // Backtick opens terminal
      if (e.key === '`') {
        e.preventDefault();
        openTerminal();
        return;
      }

      // Play hero synth keys A-K
      const lower = e.key.toLowerCase();
      const synthNote = SYNTH_NOTES.find((n) => n.key === lower);
      if (synthNote && !e.metaKey && !e.ctrlKey && !e.altKey) {
        AUDIO.playNote(synthNote.freq, 0.38);
        $('#scope-note').textContent = `${synthNote.note} · ${Math.round(synthNote.freq)}Hz`;
        const btn = document.querySelector(`.synth-key[data-key="${lower}"]`);
        if (btn) {
          btn.classList.add('is-down');
          setTimeout(() => btn.classList.remove('is-down'), 140);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initMasterControls();
    initSynthConsole();
    initCareerSection();
    initRepoBay();
    initSmartHomeLab();
    initArenaModule();
    initShredRack();
    initRaceHub();
    initDadJokes();
    initKegerator();
    initWoodshop();
    initKitchen();
    initShutterDeck();
    initCommandPalette();
    initTerminal();
    initGlobalShortcuts();
  });
})();

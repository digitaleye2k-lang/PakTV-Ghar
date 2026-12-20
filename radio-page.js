(() => {
'use strict';
if (document.body.dataset.mainPage !== 'radio') return;
const main = document.getElementById('mainContent');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let stations = [], current = null, audio = null, ctx = null, analyser = null, source = null, data = null;
let live = false;            // true when real audio analysis is available (CORS-enabled stream)
let raf = 0, mode = 'bars', t0 = performance.now(), flatFrames = 0;
const canvas = () => document.getElementById('viz');

function shell() {
  main.innerHTML =
    '<section class="radio-stage"><div class="radio-viz-wrap"><canvas id="viz" width="960" height="360" aria-label="Audio visualiser"></canvas>' +
    '<div class="radio-badge" id="radioBadge">Pick a station</div></div>' +
    '<div class="radio-controls"><div class="radio-now"><h2 id="radioName">Pakistani live radio</h2><p id="radioMeta" class="subtitle">Choose a station below to start listening.</p></div>' +
    '<div class="radio-buttons"><button type="button" class="action-button primary-action" id="radioPlay" disabled>▶ Play</button>' +
    '<label class="radio-vol">🔊 <input type="range" id="radioVol" min="0" max="1" step="0.05" value="0.8" aria-label="Volume"></label>' +
    '<span class="radio-modes" role="group" aria-label="Visualiser style">' +
    ['bars','wave','circle'].map(m => '<button type="button" class="yt-chip' + (m === mode ? ' active' : '') + '" data-viz="' + m + '">' + ({bars:'Bars',wave:'Wave',circle:'Circle'})[m] + '</button>').join('') +
    '</span></div><p class="radio-note" id="radioNote"></p></div></section>' +
    '<div class="media-grid yt-grid" id="stationGrid"></div>';
  document.getElementById('stationGrid').innerHTML = stations.map((s, i) =>
    '<article class="video-card radio-card" data-station="' + i + '" tabindex="0" role="button" aria-label="Play ' + esc(s.name) + '"><div class="radio-card-art" aria-hidden="true">📻</div>' +
    '<div class="video-meta"><h3>' + esc(s.name) + '</h3><div class="video-sub"><span>' + esc(s.city || 'Pakistan') + ' · ' + esc(s.genre || 'Radio') + '</span></div></div></article>').join('');
}

function setNote(t) { const n = document.getElementById('radioNote'); if (n) n.textContent = t || ''; }
function setBadge(t, cls) { const b = document.getElementById('radioBadge'); if (b) { b.textContent = t; b.className = 'radio-badge ' + (cls || ''); } }

function ensureAudio(cors) {
  if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); }
  audio = new Audio();
  audio.preload = 'none';
  if (cors) audio.crossOrigin = 'anonymous';
  audio.volume = Number(document.getElementById('radioVol')?.value || 0.8);
  audio.addEventListener('playing', () => { setBadge('● LIVE', 'on'); document.getElementById('radioPlay').textContent = '⏸ Pause'; });
  audio.addEventListener('pause', () => { setBadge('Paused', ''); document.getElementById('radioPlay').textContent = '▶ Play'; });
  audio.addEventListener('waiting', () => setBadge('Buffering…', ''));
  audio.addEventListener('error', onError);
  source = null; analyser = null; live = false;
}

let triedPlain = false, startTimer = 0;
function onError() {
  if (!current) return;
  if (!triedPlain) {            // CORS refused: retry as a plain stream (plays, but no real analysis)
    triedPlain = true; startStation(current, false); return;
  }
  setBadge('Stream unavailable', 'bad');
  setNote('This station isn’t answering right now (streams can go offline or be blocked in some regions). Try another station' + (current.homepage ? ' or visit its website.' : '.'));
}

function startStation(s, cors) {
  current = s;
  if (cors) triedPlain = false;
  document.getElementById('radioName').textContent = s.name;
  document.getElementById('radioMeta').textContent = (s.city || 'Pakistan') + ' · ' + (s.genre || 'Radio') + (s.codec ? ' · ' + s.codec : '') + (s.bitrate ? ' ' + s.bitrate + 'kbps' : '');
  document.getElementById('radioPlay').disabled = false;
  setNote(''); setBadge('Connecting…', '');
  ensureAudio(cors);
  audio.src = s.stream;
  if (cors) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      analyser = ctx.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.8;
      source = ctx.createMediaElementSource(audio);
      source.connect(analyser); analyser.connect(ctx.destination);
      data = new Uint8Array(analyser.frequencyBinCount);
      live = true;
    } catch { live = false; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  audio.play().catch(() => { /* error event handles failures; autoplay blocks show Play button */ });
  flatFrames = 0;
  clearTimeout(startTimer); const mine = audio;
  startTimer = setTimeout(() => { if (audio === mine && mine.paused === false && mine.readyState < 3) onError(); }, 12000);
  document.querySelectorAll('.radio-card').forEach(c => c.classList.toggle('active', stations[c.dataset.station] === s));
}

/* ---------- visualiser ---------- */
function levels(n) {
  const out = new Array(n).fill(0);
  const playing = audio && !audio.paused && !audio.ended && audio.readyState > 2;
  if (live && playing && analyser) {
    analyser.getByteFrequencyData(data);
    let sum = 0;
    for (let i = 0; i < n; i++) { const v = data[Math.floor(i * data.length * 0.75 / n)] / 255; out[i] = v; sum += v; }
    if (sum < 0.01) { if (++flatFrames > 180) live = false; } else flatFrames = 0;   // silent analysis → fall back
    return out;
  }
  const t = (performance.now() - t0) / 1000;
  for (let i = 0; i < n; i++) {
    const base = playing ? 0.55 : 0.08;
    const w = Math.sin(t * 2.1 + i * 0.45) * 0.5 + Math.sin(t * 3.7 + i * 0.21) * 0.3 + Math.sin(t * 1.3 + i * 0.9) * 0.2;
    out[i] = Math.max(0.03, base * (0.55 + 0.45 * w) * (1 - i / (n * 1.6)) + (playing ? 0.1 : 0));
  }
  return out;
}
function draw() {
  raf = requestAnimationFrame(draw);
  const c = canvas(); if (!c) return;
  const g = c.getContext('2d'), W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  const grad = g.createLinearGradient(0, H, 0, 0);
  grad.addColorStop(0, '#ff3d5a'); grad.addColorStop(0.55, '#ffb347'); grad.addColorStop(1, '#5be3a5');
  g.fillStyle = grad; g.strokeStyle = grad; g.lineWidth = 3; g.lineCap = 'round';
  if (mode === 'bars') {
    const n = 48, lv = levels(n), bw = W / n;
    for (let i = 0; i < n; i++) { const h = Math.max(4, lv[i] * H * 0.95); g.beginPath(); g.roundRect(i * bw + 3, H - h, bw - 6, h, 4); g.fill(); }
  } else if (mode === 'wave') {
    const n = 96, lv = levels(n); g.beginPath();
    for (let i = 0; i < n; i++) { const x = i / (n - 1) * W, y = H / 2 + (i % 2 ? -1 : 1) * lv[i] * H * 0.42; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
  } else {
    const n = 72, lv = levels(n), cx = W / 2, cy = H / 2, r = H * 0.22;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 - Math.PI / 2, l = lv[i] * H * 0.3 + 3;
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.lineTo(cx + Math.cos(a) * (r + l), cy + Math.sin(a) * (r + l)); g.stroke();
    }
  }
}

/* ---------- wiring ---------- */
async function init() {
  main.innerHTML = '<div class="notice-box">Loading stations…</div>';
  try {
    const r = await fetch('./data/radio.json?t=' + Date.now());
    const j = await r.json();
    const seen = new Set();
    stations = (j.stations || []).filter(s => /^https:\/\//.test(s.stream || '') && !seen.has(s.stream.split('?')[0]) && seen.add(s.stream.split('?')[0]));
  } catch { stations = []; }
  if (!stations.length) { main.innerHTML = '<div class="notice-box">Radio stations couldn’t be loaded right now. Please try again later.</div>'; return; }
  shell(); draw();
  main.addEventListener('click', e => {
    const card = e.target.closest('[data-station]');
    if (card) { startStation(stations[card.dataset.station], true); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const m = e.target.closest('[data-viz]');
    if (m) { mode = m.dataset.viz; document.querySelectorAll('[data-viz]').forEach(b => b.classList.toggle('active', b === m)); return; }
    if (e.target.closest('#radioPlay') && audio) { audio.paused ? audio.play().catch(() => {}) : audio.pause(); }
  });
  main.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-station]')) { e.preventDefault(); e.target.click(); } });
  main.addEventListener('input', e => { if (e.target.id === 'radioVol' && audio) audio.volume = Number(e.target.value); });
}
init();
})();

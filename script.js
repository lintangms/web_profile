/* ==========================================================================
   LINTANG MUHAMMAD SHIDDIQ — PORTFOLIO SCRIPT
   Silky Damped Momentum Scroll, Exact Calligraphic Canvas Signature Engine,
   LandoNorris-Inspired Hero Billboard, Horizontal Gallery Runway & Fan Arc
   ========================================================================== */

'use strict';

const SCROLL_STATE = {
  y: 0,
  targetY: 0,
  velocity: 0,
  activeWheelSmooth: false,
  heroIsOlive: false,
  certStageIsDark: false,
};

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScrollEngine();
  initAmbientCanvas();
  initCustomCursor();
  initSpotlightEffect();
  initThemeScrollTransitions();
  initHeroAnimations();
  initSignatureAnimation();
  initHorizontalGalleryRunway();
  initFanCardsSection();
  initKineticMarquee();
  initExperienceTimelineProgress();
  initAchievementFloatingPreview();
  initCertificatesShowcase();
  initMagneticButtons();
  initProjectFiltering();
  initProjectModal();
  initCommandPalette();
  initScrollReveal();
  initHeaderScroll();
  initLiveClock();
  initClipboardButtons();
  initMobileMenu();
  runHeroStatCounters();
});

/* ==========================================================================
   0. CALLIGRAPHIC SIGNATURE ENGINE (EXACT CENTRIPETAL CATMULL-ROM SPLINE)
   ========================================================================== */
const SIG_ANCHORS = {"partA":[[15.2,267.8],[40.0,240.0],[61.0,214.5],[90.0,173.5],[113.62,137.75],[127.0,102.88],[134.75,68.0],[135.44,39.77],[128.18,20.75],[118.5,15.2],[108.03,23.5],[94.62,47.88],[80.79,88.04],[68.88,135.25],[61.0,174.0],[57.0,214.0],[55.75,246.25],[64.62,260.62],[78.45,264.54],[96.92,257.92],[111.0,239.5],[114.2,214.0],[116.8,185.0],[119.5,173.5],[120.8,171.8],[121.8,174.5],[121.6,186.5],[119.5,213.0],[116.75,237.12],[126.62,243.13],[133.75,237.0],[140.0,211.75],[144.4,186.0],[144.8,176.2],[144.5,174.5],[144.1,176.5],[143.5,189.0],[139.0,212.75],[137.75,235.0],[145.75,243.25],[157.38,237.0],[162.79,216.42],[164.25,197.25],[164.4,188.5],[164.6,187.2],[164.8,189.0],[164.0,200.5],[161.5,225.25],[169.75,242.5],[177.82,238.12],[186.23,217.02],[186.25,197.38],[187.5,188.2],[187.6,186.4],[187.7,188.5],[186.25,199.0],[186.0,225.25],[194.75,234.94],[205.33,230.08],[213.5,215.75],[215.13,194.44],[214.5,182.8],[214.4,181.2],[214.2,183.0],[214.0,196.0],[213.25,217.5],[222.62,225.5],[234.33,213.88],[233.96,199.29],[221.62,184.75],[204.3,178.35],[174.0,176.25],[139.0,175.8],[102.0,174.8],[68.0,171.4],[44.5,167.2],[27.5,160.3]],"partB":[[27.5,160.3],[44.5,167.2],[68.0,170.8],[93.0,168.5],[115.5,159.38],[137.75,147.38],[154.03,133.82],[168.25,107.75],[175.25,74.25],[175.8,43.0],[175.6,33.8],[174.5,32.0],[172.8,34.5],[168.0,46.5],[159.82,82.82],[148.92,123.58],[140.5,160.0],[136.8,198.0],[135.2,240.0],[134.8,266.0],[134.4,274.0]]};

function buildSignatureSpline() {
  function evalCentripetal(pts, samplesPerSeg = 18) {
    const firstGhost = [2 * pts[0][0] - pts[1][0], 2 * pts[0][1] - pts[1][1]];
    const lastGhost  = [2 * pts[pts.length - 1][0] - pts[pts.length - 2][0], 2 * pts[pts.length - 1][1] - pts[pts.length - 2][1]];
    const ext = [firstGhost, ...pts, lastGhost];
    const out = [];

    for (let i = 1; i < ext.length - 2; i++) {
      const P0 = ext[i - 1], P1 = ext[i], P2 = ext[i + 1], P3 = ext[i + 2];
      const dist = (a, b) => Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 1e-4);
      const t0 = 0;
      const t1 = t0 + Math.sqrt(dist(P0, P1));
      const t2 = t1 + Math.sqrt(dist(P1, P2));
      const t3 = t2 + Math.sqrt(dist(P2, P3));

      const isLastSeg = i === ext.length - 3;
      const count = isLastSeg ? samplesPerSeg : samplesPerSeg - 1;
      for (let s = 0; s < count; s++) {
        const frac = s / (samplesPerSeg - 1);
        const t = t1 + (t2 - t1) * frac;

        const lerpPt = (a, b, ta, tb) => [
          ((tb - t) / (tb - ta)) * a[0] + ((t - ta) / (tb - ta)) * b[0],
          ((tb - t) / (tb - ta)) * a[1] + ((t - ta) / (tb - ta)) * b[1],
        ];

        const A1 = lerpPt(P0, P1, t0, t1);
        const A2 = lerpPt(P1, P2, t1, t2);
        const A3 = lerpPt(P2, P3, t2, t3);
        const B1 = lerpPt(A1, A2, t0, t2);
        const B2 = lerpPt(A2, A3, t1, t3);
        const C  = lerpPt(B1, B2, t1, t2);
        out.push(C);
      }
    }
    return out;
  }

  const curveA = evalCentripetal(SIG_ANCHORS.partA, 16);
  const curveB = evalCentripetal(SIG_ANCHORS.partB, 16);
  const raw = curveA.concat(curveB.slice(1));

  const rawArc = new Float64Array(raw.length);
  for (let i = 1; i < raw.length; i++) {
    rawArc[i] = rawArc[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
  }
  const totalArc = rawArc[raw.length - 1];

  const N = 1280;
  const x = new Float32Array(N);
  const y = new Float32Array(N);
  let rIdx = 0;
  for (let i = 0; i < N; i++) {
    const s = (i / (N - 1)) * totalArc;
    while (rIdx < raw.length - 2 && rawArc[rIdx + 1] < s) rIdx++;
    const segLen = Math.max(1e-6, rawArc[rIdx + 1] - rawArc[rIdx]);
    const f = Math.max(0, Math.min(1, (s - rawArc[rIdx]) / segLen));
    x[i] = raw[rIdx][0] + (raw[rIdx + 1][0] - raw[rIdx][0]) * f;
    y[i] = raw[rIdx][1] + (raw[rIdx + 1][1] - raw[rIdx][1]) * f;
  }

  const rawKappa = new Float32Array(N);
  const win = 5;
  for (let i = win; i < N - win; i++) {
    const v1x = x[i] - x[i - win], v1y = y[i] - y[i - win];
    const v2x = x[i + win] - x[i], v2y = y[i + win] - y[i];
    const n1 = Math.hypot(v1x, v1y), n2 = Math.hypot(v2x, v2y);
    if (n1 > 1e-3 && n2 > 1e-3) {
      const cosA = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (n1 * n2)));
      rawKappa[i] = Math.acos(cosA);
    }
  }

  let kSmooth = rawKappa;
  for (let pass = 0; pass < 3; pass++) {
    const next = new Float32Array(N);
    const rad = 6;
    for (let i = 0; i < N; i++) {
      let sum = 0, cnt = 0;
      for (let k = Math.max(0, i - rad); k <= Math.min(N - 1, i + rad); k++) {
        sum += kSmooth[k];
        cnt++;
      }
      next[i] = sum / cnt;
    }
    kSmooth = next;
  }

  const w = new Float32Array(N);
  const timeLUT = new Float32Array(N);
  let tAcc = 0;

  for (let i = 0; i < N; i++) {
    const norm = i / (N - 1);
    let spd = 1.0 / (1.0 + 1.45 * kSmooth[i]);
    const edgeIn  = 0.55 + 0.45 * Math.min(1, norm / 0.035);
    const edgeOut = 0.72 + 0.28 * Math.min(1, (1 - norm) / 0.035);
    spd *= edgeIn * edgeOut;

    if (i > 0) tAcc += 1.0 / Math.max(0.18, spd);
    timeLUT[i] = tAcc;

    let penW = 6.55 + 0.65 * Math.min(1, kSmooth[i] * 1.3);
    if (i < 18) penW *= 0.68 + 0.32 * (i / 17);
    if (i > N - 26) penW *= 0.6 + 0.4 * ((N - 1 - i) / 25);
    w[i] = penW;
  }

  for (let i = 0; i < N; i++) timeLUT[i] /= tAcc;

  return { x, y, w, timeLUT, count: N };
}

let cachedSpline = null;
function getSignatureSpline() {
  if (!cachedSpline) cachedSpline = buildSignatureSpline();
  return cachedSpline;
}

/**
 * Reusable Retina tapered ink renderer (identical engine to approved signature)
 */
function createSignatureCanvasRenderer(canvas, options = {}) {
  const {
    inkHex = '#ffffff',
    inkRgb = '255, 255, 255',
    strokeScale = 1.0,
  } = options;

  const spline = getSignatureSpline();
  const ctx = canvas.getContext('2d', { alpha: true });
  const VB = { x: 4, y: 4, w: 243, h: 288 };

  let cssW = 0, cssH = 0, dpr = 1;
  let lastRenderedHead = -1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    cssW = rect.width;
    cssH = rect.height;
    const bw = Math.round(cssW * dpr);
    const bh = Math.round(cssH * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    if (lastRenderedHead >= 0) drawAtHead(lastRenderedHead);
  }

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  function progressToHead(p) {
    if (p <= 0) return 0;
    if (p >= 1) return spline.count - 1;
    const lut = spline.timeLUT;
    let lo = 0, hi = spline.count - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (lut[mid] <= p) lo = mid;
      else hi = mid;
    }
    const span = Math.max(1e-6, lut[hi] - lut[lo]);
    return lo + (p - lut[lo]) / span;
  }

  function drawAtHead(headF) {
    lastRenderedHead = headF;
    if (!cssW || !cssH) resize();
    if (!cssW || !cssH) return;

    const scale = Math.min(cssW / VB.w, cssH / VB.h);
    const ox = (cssW - VB.w * scale) * 0.5 - VB.x * scale;
    const oy = (cssH - VB.h * scale) * 0.5 - VB.y * scale;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    if (headF <= 0.5) return;

    const { x, y, w, count } = spline;
    const maxIdx = Math.min(count - 1, Math.floor(headF));
    const headFrac = headF - maxIdx;
    const hx = maxIdx < count - 1 ? x[maxIdx] + (x[maxIdx + 1] - x[maxIdx]) * headFrac : x[count - 1];
    const hy = maxIdx < count - 1 ? y[maxIdx] + (y[maxIdx + 1] - y[maxIdx]) * headFrac : y[count - 1];

    const isWriting = headF < count - 2;
    const entryLen = 18;
    const headTaperLen = isWriting ? 18 : 24;
    const bodyStart = Math.min(entryLen, maxIdx);
    const bodyEnd = Math.max(bodyStart, maxIdx - headTaperLen);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Entry delicate taper
    if (bodyStart > 0) {
      for (let i = 0; i < bodyStart; i++) {
        ctx.beginPath();
        ctx.moveTo(ox + x[i] * scale, oy + y[i] * scale);
        ctx.lineTo(ox + x[i + 1] * scale, oy + y[i + 1] * scale);
        ctx.strokeStyle = inkHex;
        ctx.lineWidth = w[i] * strokeScale * scale;
        ctx.stroke();
      }
    }

    // 2. Main continuous silky vector quadratic body
    if (bodyEnd > bodyStart) {
      ctx.beginPath();
      ctx.moveTo(ox + x[bodyStart] * scale, oy + y[bodyStart] * scale);
      for (let i = bodyStart + 1; i < bodyEnd; i++) {
        const mx = 0.5 * (x[i] + x[i + 1]);
        const my = 0.5 * (y[i] + y[i + 1]);
        ctx.quadraticCurveTo(ox + x[i] * scale, oy + y[i] * scale, ox + mx * scale, oy + my * scale);
      }
      ctx.lineTo(ox + x[bodyEnd] * scale, oy + y[bodyEnd] * scale);
      ctx.strokeStyle = inkHex;
      ctx.lineWidth = 6.75 * strokeScale * scale;
      ctx.stroke();
    }

    // 3. Moving nib feather taper OR final descender tail taper
    if (maxIdx > bodyEnd) {
      const span = Math.max(1, maxIdx - bodyEnd);
      for (let i = bodyEnd; i <= maxIdx; i++) {
        const nx = i === maxIdx ? hx : x[i + 1];
        const ny = i === maxIdx ? hy : y[i + 1];
        const ratio = (i - bodyEnd) / span;
        if (isWriting) {
          const feather = 1.0 - Math.pow(ratio, 2.0) * 0.68;
          const alpha   = 1.0 - Math.pow(ratio, 3.2) * 0.35;
          ctx.beginPath();
          ctx.moveTo(ox + x[i] * scale, oy + y[i] * scale);
          ctx.lineTo(ox + nx * scale, oy + ny * scale);
          ctx.strokeStyle = `rgba(${inkRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 6.75 * strokeScale * feather * scale;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(ox + x[i] * scale, oy + y[i] * scale);
          ctx.lineTo(ox + nx * scale, oy + ny * scale);
          ctx.strokeStyle = inkHex;
          ctx.lineWidth = w[i] * strokeScale * scale;
          ctx.stroke();
        }
      }
    }

    // 4. Delicate soft nib glint while actively writing
    if (isWriting) {
      const cx = ox + hx * scale;
      const cy = oy + hy * scale;
      const rGlow = 9.5 * strokeScale * scale;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rGlow);
      grad.addColorStop(0, `rgba(${inkRgb}, 0.7)`);
      grad.addColorStop(0.35, `rgba(${inkRgb}, 0.24)`);
      grad.addColorStop(1, `rgba(${inkRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, rGlow, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function setProgress(p) {
    const clamped = Math.max(0, Math.min(1, p));
    drawAtHead(progressToHead(clamped));
  }

  return { setProgress, resize };
}

/* Gentle WebAudio Nib Sound (optional, silent fallback if blocked by browser policy) */
let penAudioCtx = null;
function playPenScratch(gainLevel = 0.04, freq = 1900) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!penAudioCtx) penAudioCtx = new AudioCtx();
    if (penAudioCtx.state !== 'running') return;

    const now = penAudioCtx.currentTime;
    const osc = penAudioCtx.createOscillator();
    const gain = penAudioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainLevel * 0.2, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(gain);
    gain.connect(penAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch (_) {}
}

/* ==========================================================================
   GALLERY MINI SIGNATURE (INLINE IN HORIZONTAL RUNWAY QUOTE)
   ========================================================================== */
function initSignatureAnimation() {
  // Hero scroll-driven signature runs directly via initHeroAnimations()
}

/* ==========================================================================
   SILKY LENIS-INSPIRED DAMPED MOMENTUM SCROLL ENGINE
   ========================================================================== */
/* Shared layout invalidation registry so scroll & rAF callbacks stay layout-read free */
const _layoutListeners = [];
let _layoutResizeScheduled = false;
function onLayoutMeasure(fn) {
  _layoutListeners.push(fn);
  fn();
}
function triggerLayoutMeasure() {
  if (_layoutResizeScheduled) return;
  _layoutResizeScheduled = true;
  requestAnimationFrame(() => {
    _layoutResizeScheduled = false;
    for (let i = 0; i < _layoutListeners.length; i += 1) {
      _layoutListeners[i]();
    }
  });
}
window.addEventListener('resize', triggerLayoutMeasure, { passive: true });
window.addEventListener('load', triggerLayoutMeasure, { passive: true });
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(triggerLayoutMeasure);
}
if (typeof ResizeObserver !== 'undefined' && document.body) {
  new ResizeObserver(triggerLayoutMeasure).observe(document.body);
}

function initSmoothScrollEngine() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  SCROLL_STATE.y = window.scrollY;
  SCROLL_STATE.targetY = window.scrollY;

  let prevY = window.scrollY;
  let rafRunning = false;
  let cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  onLayoutMeasure(() => {
    cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  });

  function stepScroll() {
    const diff = SCROLL_STATE.targetY - SCROLL_STATE.y;
    if (Math.abs(diff) < 0.3) {
      SCROLL_STATE.y = SCROLL_STATE.targetY;
      window.scrollTo(0, SCROLL_STATE.y);
      SCROLL_STATE.velocity *= 0.72;
      if (Math.abs(SCROLL_STATE.velocity) < 0.1) {
        SCROLL_STATE.velocity = 0;
        SCROLL_STATE.activeWheelSmooth = false;
        rafRunning = false;
        return;
      }
      requestAnimationFrame(stepScroll);
      return;
    }

    SCROLL_STATE.y += diff * 0.135;
    SCROLL_STATE.velocity = SCROLL_STATE.y - prevY;
    prevY = SCROLL_STATE.y;
    window.scrollTo(0, SCROLL_STATE.y);
    requestAnimationFrame(stepScroll);
  }

  if (!reduced && !isTouch) {
    window.addEventListener('wheel', (e) => {
      const modalOpen = document.getElementById('projectModal')?.classList.contains('is-open');
      const cmdOpen   = document.getElementById('cmdPalette')?.classList.contains('is-open');
      if (modalOpen || cmdOpen || e.ctrlKey) return;

      /* Only damp discrete notched mouse-wheel ticks; let high-frequency trackpads use native compositor scroll */
      const isDiscreteWheel = e.deltaMode !== 0 || (Math.abs(e.deltaY) >= 48 && Number.isInteger(e.deltaY));
      if (!isDiscreteWheel) {
        SCROLL_STATE.activeWheelSmooth = false;
        return;
      }

      e.preventDefault();
      if (!SCROLL_STATE.activeWheelSmooth) {
        SCROLL_STATE.y = window.scrollY;
        SCROLL_STATE.targetY = window.scrollY;
        prevY = window.scrollY;
      }
      SCROLL_STATE.activeWheelSmooth = true;
      SCROLL_STATE.targetY = Math.max(0, Math.min(cachedMaxScroll, SCROLL_STATE.targetY + e.deltaY * 0.94));

      if (!rafRunning) {
        rafRunning = true;
        requestAnimationFrame(stepScroll);
      }
    }, { passive: false });
  }

  window.addEventListener('scroll', () => {
    if (!SCROLL_STATE.activeWheelSmooth) {
      const nowY = window.scrollY;
      SCROLL_STATE.velocity = (nowY - SCROLL_STATE.y) * 0.75;
      SCROLL_STATE.y = nowY;
      SCROLL_STATE.targetY = nowY;
    }
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();

      const headerH = id === '#gallery' || id === '#hero' ? 0 : 72;
      const top = Math.max(0, Math.min(cachedMaxScroll, target.getBoundingClientRect().top + window.scrollY - headerH));

      if (!reduced && !isTouch) {
        SCROLL_STATE.y = window.scrollY;
        prevY = window.scrollY;
        SCROLL_STATE.activeWheelSmooth = true;
        SCROLL_STATE.targetY = top;
        if (!rafRunning) {
          rafRunning = true;
          requestAnimationFrame(stepScroll);
        }
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   HERO PINNED ZOOM-OUT + BILLBOARD MARQUEE + SCROLL-DRAWN SIGNATURE
   ========================================================================== */
/* Reusable zero-alloc Canvas 2D living topographic contour engine (Lando-style morphing loops) */
function createLivingTopoRenderer(canvas, opts = {}) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const contours = [
    // 1. Left swirling diagonal island (primary)
    {
      closed: true, group: 0, phase: 0.2, speed: 0.55, ampX: 0.024, ampY: 0.026, depth: 1.0,
      pts: [[-0.06, 0.58], [0.06, 0.50], [0.19, 0.55], [0.26, 0.68], [0.22, 0.85], [0.07, 0.96], [-0.08, 0.90]],
    },
    // 2. Left swirling inner nested loop (echo)
    {
      closed: true, group: 1, phase: 1.4, speed: 0.62, ampX: 0.018, ampY: 0.02, depth: 0.72,
      pts: [[-0.02, 0.64], [0.07, 0.59], [0.16, 0.63], [0.19, 0.74], [0.13, 0.85], [0.02, 0.88]],
    },
    // 3. Top-left peninsula lobe wrapping left of portrait (primary)
    {
      closed: false, group: 0, phase: 2.1, speed: 0.48, ampX: 0.025, ampY: 0.024, depth: 0.95,
      pts: [[0.08, -0.05], [0.11, 0.16], [0.13, 0.34], [0.22, 0.44], [0.32, 0.38], [0.35, 0.16], [0.33, -0.05]],
    },
    // 4. Center arching crown contour around portrait (echo)
    {
      closed: false, group: 1, phase: 3.3, speed: 0.52, ampX: 0.022, ampY: 0.025, depth: 0.85,
      pts: [[0.26, -0.06], [0.25, 0.18], [0.27, 0.42], [0.38, 0.57], [0.55, 0.58], [0.68, 0.47], [0.71, 0.22], [0.66, -0.06]],
    },
    // 5. Bottom-left sweeping edge contour (echo)
    {
      closed: false, group: 1, phase: 4.1, speed: 0.44, ampX: 0.019, ampY: 0.02, depth: 0.68,
      pts: [[-0.04, 0.78], [0.10, 0.80], [0.22, 0.89], [0.27, 1.05]],
    },
    // 6. Right-upper billowing organic island (primary)
    {
      closed: true, group: 0, phase: 0.9, speed: 0.58, ampX: 0.026, ampY: 0.024, depth: 1.05,
      pts: [[0.66, 0.14], [0.78, 0.02], [0.95, 0.05], [1.06, 0.22], [1.03, 0.44], [0.88, 0.52], [0.73, 0.46], [0.64, 0.31]],
    },
    // 7. Right-upper nested contour ring (echo)
    {
      closed: true, group: 1, phase: 2.6, speed: 0.65, ampX: 0.019, ampY: 0.019, depth: 0.78,
      pts: [[0.73, 0.19], [0.83, 0.11], [0.96, 0.14], [1.01, 0.28], [0.95, 0.41], [0.82, 0.43], [0.73, 0.34]],
    },
    // 8. Bottom-right undulating terrain island (primary)
    {
      closed: true, group: 0, phase: 1.8, speed: 0.5, ampX: 0.024, ampY: 0.026, depth: 0.98,
      pts: [[0.73, 0.68], [0.86, 0.56], [1.02, 0.60], [1.08, 0.78], [1.00, 0.96], [0.82, 1.02], [0.71, 0.91], [0.69, 0.78]],
    },
    // 9. Bottom-right inner contour loop (echo)
    {
      closed: true, group: 1, phase: 3.9, speed: 0.6, ampX: 0.017, ampY: 0.019, depth: 0.7,
      pts: [[0.78, 0.74], [0.87, 0.65], [0.97, 0.68], [1.01, 0.80], [0.95, 0.91], [0.83, 0.93], [0.77, 0.85]],
    },
    // 10. Low sweeping cross-horizon ridge (echo)
    {
      closed: false, group: 1, phase: 5.0, speed: 0.42, ampX: 0.018, ampY: 0.022, depth: 0.62,
      pts: [[-0.05, 0.50], [0.16, 0.47], [0.42, 0.64], [0.68, 0.56], [0.88, 0.61], [1.05, 0.54]],
    },
  ];

  // Pre-allocated coordinate buffers to eliminate GC pauses in rAF
  const bufX = new Float64Array(16);
  const bufY = new Float64Array(16);
  let w = 1;
  let h = 1;
  const maxDpr = opts.maxDpr || 1.5;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width || window.innerWidth));
    h = Math.max(1, Math.round(rect.height || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function appendSmoothContour(c, t, offX, offY, ptrNx, ptrNy, scrollShift) {
    const pts = c.pts;
    const len = pts.length;
    const parX = offX * c.depth;
    const parY = offY * c.depth - scrollShift * 36 * c.depth;

    for (let i = 0; i < len; i += 1) {
      const p = pts[i];
      const ang1 = t * c.speed + c.phase + i * 0.95;
      const ang2 = t * (c.speed * 0.63) + c.phase * 1.4 + i * 1.35;

      let nx = p[0] + Math.sin(ang1) * c.ampX + Math.cos(ang2) * (c.ampX * 0.45);
      let ny = p[1] + Math.cos(ang1 * 0.85) * c.ampY + Math.sin(ang2 * 0.8) * (c.ampY * 0.45);

      // Gentle magnetic pointer ripple when cursor moves near a contour vertex
      if (ptrNx !== null) {
        const dx = nx - ptrNx;
        const dy = ny - ptrNy;
        const d2 = dx * dx + dy * dy;
        if (d2 < 0.09 && d2 > 0.0001) {
          const push = (1 - Math.sqrt(d2) / 0.3) * 0.022;
          nx += dx * push * 3.2;
          ny += dy * push * 3.2;
        }
      }

      bufX[i] = nx * w + parX;
      bufY[i] = ny * h + parY;
    }

    if (c.closed) {
      const startX = (bufX[len - 1] + bufX[0]) * 0.5;
      const startY = (bufY[len - 1] + bufY[0]) * 0.5;
      ctx.moveTo(startX, startY);
      for (let i = 0; i < len; i += 1) {
        const next = (i + 1) % len;
        const midX = (bufX[i] + bufX[next]) * 0.5;
        const midY = (bufY[i] + bufY[next]) * 0.5;
        ctx.quadraticCurveTo(bufX[i], bufY[i], midX, midY);
      }
      ctx.closePath();
    } else {
      ctx.moveTo(bufX[0], bufY[0]);
      for (let i = 1; i < len - 1; i += 1) {
        const midX = (bufX[i] + bufX[i + 1]) * 0.5;
        const midY = (bufY[i] + bufY[i + 1]) * 0.5;
        ctx.quadraticCurveTo(bufX[i], bufY[i], midX, midY);
      }
      ctx.lineTo(bufX[len - 1], bufY[len - 1]);
    }
  }

  function render(t, oliveMix = 0, offX = 0, offY = 0, scrollShift = 0, ptrNx = null, ptrNy = null) {
    if (w <= 1 || h <= 1) resize();
    ctx.clearRect(0, 0, w, h);

    const m = Math.max(0, Math.min(1, oliveMix));

    // Blend smoothly: Light White crisp charcoal hairlines <-> Matte Black subtle white + cool navy echo
    const r0 = Math.round(14  + (255 - 14)  * m);
    const g0 = Math.round(21  + (255 - 21)  * m);
    const b0 = Math.round(36  + (255 - 36)  * m);
    const a0 = (0.135 + (0.085 - 0.135) * m).toFixed(3);

    const r1 = Math.round(14  + (100 - 14)  * m);
    const g1 = Math.round(21  + (146 - 21)  * m);
    const b1 = Math.round(36  + (235 - 36)  * m);
    const a1 = (0.082 + (0.145 - 0.082) * m).toFixed(3);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Batch 0: Primary sweeping contours
    ctx.beginPath();
    for (let i = 0; i < contours.length; i += 1) {
      if (contours[i].group === 0) appendSmoothContour(contours[i], t, offX, offY, ptrNx, ptrNy, scrollShift);
    }
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = `rgba(${r0}, ${g0}, ${b0}, ${a0})`;
    ctx.stroke();

    // Batch 1: Secondary nested contours & lime echoes
    ctx.beginPath();
    for (let i = 0; i < contours.length; i += 1) {
      if (contours[i].group === 1) appendSmoothContour(contours[i], t, offX, offY, ptrNx, ptrNy, scrollShift);
    }
    ctx.lineWidth = 1.05;
    ctx.strokeStyle = `rgba(${r1}, ${g1}, ${b1}, ${a1})`;
    ctx.stroke();
  }

  onLayoutMeasure(resize);
  return { render, resize };
}

function initHeroAnimations() {
  const hero        = document.getElementById('hero');
  const stage       = document.getElementById('heroStickyStage');
  const portalLayer    = document.getElementById('heroPortalLayer');
  const marqueeWrap    = document.getElementById('heroMarqueeParallax');
  const openMeta       = document.getElementById('heroOpeningMeta');
  const headerEl       = document.getElementById('header');
  const track1         = document.getElementById('heroMarqueeTrack1');
  const track2         = document.getElementById('heroMarqueeTrack2');
  const heroCenter     = document.getElementById('heroVisualParallax');
  const heroFrame      = document.getElementById('heroPhotoFrame');
  const sigCanvas      = document.getElementById('sigCanvas');
  const topoCanvas     = document.getElementById('heroTopoCanvas');
  const topoDarkCanvas = document.getElementById('heroTopoDarkCanvas');
  const reduced        = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!hero) return;

  let heroTop = 0;
  let heroScrollable = 1;
  let marqueeW1 = 1400;
  let marqueeW2 = 1400;
  let winW = window.innerWidth || 1280;
  let winH = window.innerHeight || 720;

  let mTopoX = 0, mTopoY = 0, cTopoX = 0, cTopoY = 0;
  let ptrNx = null, ptrNy = null;
  let x1 = 0, x2 = 0;
  let targetHeroP = 0, curHeroP = 0;
  let lastSigP = -1;
  let lastOlivePhase = null;
  let heroInView = true;
  let rafId = null;

  const topoRenderer     = topoCanvas ? createLivingTopoRenderer(topoCanvas) : null;
  const topoDarkRenderer = topoDarkCanvas ? createLivingTopoRenderer(topoDarkCanvas) : null;

  function measureHero() {
    const rect = hero.getBoundingClientRect();
    heroTop = rect.top + window.scrollY;
    heroScrollable = Math.max(1, hero.offsetHeight - window.innerHeight);
    marqueeW1 = track1?.firstElementChild ? track1.firstElementChild.offsetWidth : 1400;
    marqueeW2 = track2?.firstElementChild ? track2.firstElementChild.offsetWidth : 1400;
    winW = window.innerWidth || 1280;
    winH = window.innerHeight || 720;
    computeHeroProgress();
  }

  function computeHeroProgress() {
    targetHeroP = Math.max(0, Math.min(1, (window.scrollY - heroTop) / heroScrollable));
    ensureHeroRaf();
  }

  const sigRenderer = sigCanvas
    ? createSignatureCanvasRenderer(sigCanvas, {
        inkHex: '#ffffff',
        inkRgb: '255, 255, 255',
        strokeScale: 1.05,
      })
    : null;

  if (sigRenderer) {
    sigRenderer.setProgress(reduced ? 1 : 0);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroInView = entries[0]?.isIntersecting ?? true;
      if (heroInView) ensureHeroRaf();
    }, { rootMargin: '120px 0px' }).observe(hero);
  }

  if (!reduced && !window.matchMedia('(hover: none)').matches) {
    document.addEventListener('mousemove', (e) => {
      if (!heroInView) return;
      const nx = e.clientX / winW;
      const ny = e.clientY / winH;
      ptrNx = nx;
      ptrNy = ny;
      mTopoX = (nx - 0.5) * -28;
      mTopoY = (ny - 0.5) * -20;
      ensureHeroRaf();
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
      ptrNx = null;
      ptrNy = null;
    }, { passive: true });
  }

  onLayoutMeasure(measureHero);
  window.addEventListener('scroll', computeHeroProgress, { passive: true });

  window.triggerSignatureReplay = () => {
    window.scrollTo({ top: Math.round(heroScrollable * 0.8), behavior: 'smooth' });
  };

  function tickHero(now) {
    rafId = null;
    if (reduced) {
      if (topoRenderer) topoRenderer.render(0, 0, 0, 0, 0, null, null);
      return;
    }

    const heroSettled = Math.abs(targetHeroP - curHeroP) < 0.0004;
    const topoSettled = Math.abs(mTopoX - cTopoX) < 0.04 && Math.abs(mTopoY - cTopoY) < 0.04;

    if (!heroInView && heroSettled && topoSettled) {
      return;
    }

    if (heroInView && curHeroP > 0.10) {
      const vBoost = Math.max(-12, Math.min(12, SCROLL_STATE.velocity * 0.22));
      const speed  = 0.72 + Math.abs(vBoost) * 0.45;
      if (track1) {
        x1 -= speed;
        if (x1 <= -marqueeW1) x1 += marqueeW1;
        track1.style.transform = `translate3d(${x1.toFixed(2)}px, 0, 0)`;
      }
      if (track2) {
        x2 += speed * 0.85;
        if (x2 >= 0) x2 -= marqueeW2;
        track2.style.transform = `translate3d(${x2.toFixed(2)}px, 0, 0)`;
      }
    }

    curHeroP = heroSettled ? targetHeroP : curHeroP + (targetHeroP - curHeroP) * 0.14;

    // 1. Shrinking White Background -> Centered Landscape Frame (scroll 0.02 -> 0.56)
    const shrinkRaw = Math.max(0, Math.min(1, (curHeroP - 0.02) / 0.54));
    const easedShrink = 1 - Math.pow(1 - shrinkRaw, 2.35);
    const bgMix = Math.max(0, Math.min(1, (shrinkRaw - 0.35) / 0.65));

    if (portalLayer) {
      const cardH = Math.min(Math.round(Math.min(winW * 0.78, 480) / 1.48), Math.round(winH * 0.44));
      const cardW = Math.min(winW * 0.78, Math.round(cardH * 1.48));
      const headerH = winW <= 768 ? 64 : 76;
      const centerY = headerH + (winH - headerH - 76) * 0.5;
      const topTarget = Math.max(headerH + 16, centerY - cardH * 0.5);
      const bottomTarget = Math.max(82, winH - topTarget - cardH);
      const leftTarget = (winW - cardW) * 0.5;

      const tInset = topTarget * easedShrink;
      const bInset = bottomTarget * easedShrink;
      const xInset = leftTarget * easedShrink;
      const rad = 6 * easedShrink;

      portalLayer.style.clipPath = `inset(${tInset.toFixed(1)}px ${xInset.toFixed(1)}px ${bInset.toFixed(1)}px ${xInset.toFixed(1)}px round ${rad.toFixed(1)}px)`;

      // Morph card backdrop smoothly: Cool White #f8f9fc -> Neutral Charcoal-Slate #4e525c
      const rBg = Math.round(248 + (78 - 248) * bgMix);
      const gBg = Math.round(249 + (82 - 249) * bgMix);
      const bBg = Math.round(252 + (92 - 252) * bgMix);
      portalLayer.style.backgroundColor = `rgb(${rBg}, ${gBg}, ${bBg})`;
    }

    const isOlivePhase = shrinkRaw > 0.14;
    if (isOlivePhase !== lastOlivePhase) {
      lastOlivePhase = isOlivePhase;
      SCROLL_STATE.heroIsOlive = isOlivePhase;
      if (stage) stage.classList.toggle('is-olive', isOlivePhase);
      if (typeof window.__syncThemeHeader === 'function') window.__syncThemeHeader();
    }

    // 2. White opening meta badge fades out smoothly as white frame shrinks inward
    if (openMeta) {
      const metaFade = Math.max(0, Math.min(1, 1 - shrinkRaw / 0.42));
      openMeta.style.opacity = metaFade.toFixed(3);
      openMeta.style.transform = `translate3d(0, ${((1 - metaFade) * 18).toFixed(1)}px, 0)`;
    }

    // 3. Billboard marquee fades in right around the shrinking landscape card
    if (marqueeWrap) {
      const mFade = Math.max(0, Math.min(1, (shrinkRaw - 0.15) / 0.45));
      marqueeWrap.style.opacity = mFade.toFixed(3);
    }

    // 4. Portrait scales and gently aligns face + chest into landscape card
    if (heroCenter) {
      const shiftY = easedShrink * Math.min(62, winH * 0.085);
      const scale = 1 - easedShrink * 0.12;
      heroCenter.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }

    // 5. White calligraphic signature finishes in exact unison with frame lock (0.14 -> 0.56)
    if (sigRenderer) {
      const sigP = Math.max(0, Math.min(1, (curHeroP - 0.14) / 0.42));
      if (Math.abs(sigP - lastSigP) > 0.0008) {
        lastSigP = sigP;
        sigRenderer.setProgress(sigP);
      }
    }

    // 6. Living organic topographic canvases: light contours inside portal + dark contours outside
    cTopoX = topoSettled ? mTopoX : cTopoX + (mTopoX - cTopoX) * 0.08;
    cTopoY = topoSettled ? mTopoY : cTopoY + (mTopoY - cTopoY) * 0.08;
    if (heroInView && !document.hidden) {
      const tSec = (now || performance.now()) * 0.001;
      if (topoCanvas) topoCanvas.style.opacity = (1 - bgMix).toFixed(3);
      if (topoRenderer && bgMix < 0.96) {
        topoRenderer.render(tSec, 0, cTopoX, cTopoY, curHeroP, ptrNx, ptrNy);
      }
      if (topoDarkRenderer && easedShrink > 0.01) {
        topoDarkRenderer.render(tSec, 1, cTopoX, cTopoY, curHeroP, ptrNx, ptrNy);
      }
    }

    if (heroInView || !heroSettled || !topoSettled) {
      rafId = requestAnimationFrame(tickHero);
    }
  }

  function ensureHeroRaf() {
    if (!rafId) {
      rafId = requestAnimationFrame(tickHero);
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && heroInView) ensureHeroRaf();
  });
  ensureHeroRaf();

  // Subtle 3D tilt on center portrait frame
  if (heroFrame && !window.matchMedia('(hover: none)').matches) {
    let frameRect = null;
    heroFrame.addEventListener('mouseenter', () => {
      frameRect = heroFrame.getBoundingClientRect();
    }, { passive: true });
    heroFrame.addEventListener('mousemove', (e) => {
      if (!frameRect) frameRect = heroFrame.getBoundingClientRect();
      const nx = (e.clientX - frameRect.left) / frameRect.width - 0.5;
      const ny = (e.clientY - frameRect.top) / frameRect.height - 0.5;
      heroFrame.style.transform = `perspective(900px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg)`;
    }, { passive: true });
    heroFrame.addEventListener('mouseleave', () => {
      frameRect = null;
      heroFrame.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    }, { passive: true });
  }
}

/* ==========================================================================
   SCROLL-DRIVEN WHITE <-> MATTE BLACK SECTION TRANSITIONS + GLOBAL LIVING CONTOURS
   ========================================================================== */
function initThemeScrollTransitions() {
  const headerEl  = document.getElementById('header');
  const heroEl    = document.getElementById('hero');
  const aboutEl   = document.getElementById('about');
  const galleryEl = document.getElementById('gallery');
  const bgCanvas  = document.getElementById('bgLivingTopoCanvas');
  const reduced   = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bgRenderer = bgCanvas ? createLivingTopoRenderer(bgCanvas) : null;

  let heroScrollEnd = 1000;
  let galleryTop = 2200;
  let winH = window.innerHeight || 720;
  let winW = window.innerWidth || 1280;
  let targetMix = 0;
  let curMix = 0;
  let bgVisible = false;
  let lastHeaderLight = null;
  let lastCanvasLight = null;
  let mTopoX = 0, mTopoY = 0, cTopoX = 0, cTopoY = 0;
  let ptrNx = null, ptrNy = null;
  let rafId = null;

  function measureThemes() {
    winH = window.innerHeight || 720;
    winW = window.innerWidth || 1280;
    const y = window.scrollY;
    if (heroEl) {
      const hr = heroEl.getBoundingClientRect();
      heroScrollEnd = hr.top + y + Math.max(1, heroEl.offsetHeight - winH);
    }
    if (galleryEl) {
      galleryTop = galleryEl.getBoundingClientRect().top + y;
    }
    computeThemeMix();
  }

  function computeThemeMix() {
    const y = window.scrollY;
    bgVisible = y > heroScrollEnd * 0.72;

    // Transition 2: Long, silky-smooth Matte Black -> Studio White crossfade entering 02 Gallery
    const startY = galleryTop - winH * 0.78;
    const endY   = galleryTop + 40;
    const span   = Math.max(120, endY - startY);
    const w = Math.max(0, Math.min(1, (y - startY) / span));
    targetMix = w * w * (3 - 2 * w);

    syncHeaderState();
    ensureBgRaf();
  }

  function syncHeaderState() {
    const inHeroArea = window.scrollY < heroScrollEnd * 0.92;
    const shouldLight = inHeroArea
      ? !SCROLL_STATE.heroIsOlive
      : (curMix > 0.52 && !SCROLL_STATE.certStageIsDark);

    if (shouldLight !== lastHeaderLight) {
      lastHeaderLight = shouldLight;
      if (headerEl) headerEl.classList.toggle('is-light-hero', shouldLight);
    }
    const bodyLight = !inHeroArea && curMix > 0.52 && !SCROLL_STATE.certStageIsDark;
    if (bodyLight !== lastCanvasLight) {
      lastCanvasLight = bodyLight;
      document.body.classList.toggle('is-light-canvas', bodyLight);
    }
  }
  window.__syncThemeHeader = syncHeaderState;

  if (bgCanvas) {
    bgCanvas.style.opacity = '0';
  }

  if (bgRenderer && !reduced && !window.matchMedia('(hover: none)').matches) {
    document.addEventListener('mousemove', (e) => {
      if (!bgVisible) return;
      const nx = e.clientX / winW;
      const ny = e.clientY / winH;
      ptrNx = nx;
      ptrNy = ny;
      mTopoX = (nx - 0.5) * -22;
      mTopoY = (ny - 0.5) * -16;
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
      ptrNx = null;
      ptrNy = null;
    }, { passive: true });
  }

  function tickThemeBg(now) {
    rafId = null;

    const mixSettled = Math.abs(targetMix - curMix) < 0.0015;
    curMix = mixSettled ? targetMix : curMix + (targetMix - curMix) * 0.11;

    // Smoothly interpolate global page canvas: Matte Black #08080a -> Studio White #f8f9fc
    const r = Math.round(8  + (248 - 8)  * curMix);
    const g = Math.round(8  + (249 - 8)  * curMix);
    const b = Math.round(10 + (252 - 10) * curMix);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

    // Dissolve foreground ink seamlessly across the Black -> White boundary so text never clashes mid-fade
    if (aboutEl) {
      const aboutAlpha = Math.max(0.08, Math.min(1, 1 - curMix * 1.35));
      aboutEl.style.opacity = aboutAlpha.toFixed(3);
    }
    if (galleryEl) {
      const galAlpha = Math.max(0.08, Math.min(1, (curMix - 0.12) / 0.72));
      galleryEl.style.opacity = galAlpha.toFixed(3);
    }

    syncHeaderState();

    cTopoX += (mTopoX - cTopoX) * 0.08;
    cTopoY += (mTopoY - cTopoY) * 0.08;

    if (bgCanvas) {
      bgCanvas.style.opacity = bgVisible ? '1' : '0';
    }

    if (bgRenderer && bgVisible && !document.hidden) {
      const tSec = reduced ? 0 : (now || performance.now()) * 0.001;
      const scrollPhase = (window.scrollY * 0.00018) % 10;
      bgRenderer.render(tSec, 1 - curMix, cTopoX, cTopoY, scrollPhase, ptrNx, ptrNy);
    }

    if ((bgVisible && !reduced && !document.hidden) || !mixSettled) {
      rafId = requestAnimationFrame(tickThemeBg);
    }
  }

  function ensureBgRaf() {
    if (!rafId) {
      rafId = requestAnimationFrame(tickThemeBg);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && bgVisible) ensureBgRaf();
  });

  onLayoutMeasure(measureThemes);
  window.addEventListener('scroll', computeThemeMix, { passive: true });
}

/* ==========================================================================
   SCREENSHOT 2: STICKY HORIZONTAL SCROLL RUNWAY (SCROLL TURUN = KANAN -> KIRI)
   ========================================================================== */
function initHorizontalGalleryRunway() {
  const section  = document.getElementById('gallery');
  const track    = document.getElementById('galleryHorizontalTrack');
  const fill     = document.getElementById('galleryProgressFill');
  const hudIdx   = document.getElementById('galleryHudIndex');
  if (!section || !track) return;

  const cards = Array.from(track.querySelectorAll('.h-card'));
  const cardCount = cards.length;
  let secTop = 0;
  let secScrollable = 1;
  let maxShift = 0;
  let winW = window.innerWidth || 1280;
  let desktop = winW > 768;

  let curX = 0;
  let targetX = 0;
  let curProg = 0;
  let targetProg = 0;
  let lastHudStep = -1;
  let rafId = null;

  function measureRunway() {
    winW = window.innerWidth || 1280;
    desktop = winW > 768;
    const rect = section.getBoundingClientRect();
    secTop = rect.top + window.scrollY;
    secScrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    maxShift = Math.max(0, track.scrollWidth - winW);
    updateTargets();
  }

  function updateTargets() {
    if (!desktop) {
      if (track.style.transform) track.style.transform = '';
      return;
    }

    const p = Math.max(0, Math.min(1, (window.scrollY - secTop) / secScrollable));
    targetProg = p;
    targetX = p * maxShift;
    ensureRunwayRaf();
  }

  function animateRunway() {
    rafId = null;
    if (!desktop) return;

    const xSettled = Math.abs(targetX - curX) < 0.08;
    const pSettled = Math.abs(targetProg - curProg) < 0.0005;

    curX = xSettled ? targetX : curX + (targetX - curX) * 0.14;
    curProg = pSettled ? targetProg : curProg + (targetProg - curProg) * 0.14;

    track.style.transform = `translate3d(${(-curX).toFixed(2)}px, 0, 0)`;

    if (fill) {
      fill.style.transform = `scaleX(${curProg.toFixed(4)})`;
    }

    if (hudIdx && cardCount > 0) {
      const step = Math.min(cardCount, Math.max(1, Math.floor(curProg * (cardCount - 0.01)) + 1));
      if (step !== lastHudStep) {
        lastHudStep = step;
        hudIdx.textContent = String(step).padStart(2, '0');
      }
    }

    if (!xSettled || !pSettled) {
      rafId = requestAnimationFrame(animateRunway);
    }
  }

  function ensureRunwayRaf() {
    if (!rafId && desktop) {
      rafId = requestAnimationFrame(animateRunway);
    }
  }

  onLayoutMeasure(measureRunway);
  window.addEventListener('scroll', updateTargets, { passive: true });
  ensureRunwayRaf();
}

/* ==========================================================================
   07 // CERTIFICATES & MILESTONES SHOWCASE (CHARLES LECLERC Z-DEPTH + WIPE)
   ========================================================================== */
function initCertificatesShowcase() {
  const section = document.getElementById('certificates');
  const introEl = document.getElementById('certIntroCopy');
  const panelEl = document.getElementById('certBackdropPanel');
  const imgEl = panelEl ? panelEl.querySelector('.cert-backdrop-img') : null;
  const scrimEl = document.getElementById('certDarkScrim');
  const capEl = document.getElementById('certBottomCaption');
  const capStepEl = document.getElementById('certCapStep');
  const capTextEl = document.getElementById('certCapText');
  const capFillEl = document.getElementById('certCapFill');
  const curtainEl = document.getElementById('certExitCurtain');
  const cards = Array.from(document.querySelectorAll('#certDepthStage .cert-card'));
  if (!section || !panelEl || !cards.length) return;

  const cardCount = cards.length;
  const cardMeta = cards.map((el, i) => ({
    el,
    side: parseFloat(el.dataset.side || (i % 2 === 0 ? '-1' : '1')),
    caption: el.dataset.caption || '',
  }));

  const smoothstep = (e0, e1, v) => {
    const t = Math.max(0, Math.min(1, (v - e0) / Math.max(1e-5, e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  let secTop = 0;
  let secScrollable = 1;
  let desktop = (window.innerWidth || 1280) > 768;
  let curP = 0;
  let targetP = 0;
  let lastStep = -1;
  let lastDarkState = false;
  let rafId = null;

  function measureCertificates() {
    desktop = (window.innerWidth || 1280) > 768;
    const rect = section.getBoundingClientRect();
    secTop = rect.top + window.scrollY;
    secScrollable = Math.max(1, section.offsetHeight - (window.innerHeight || 720));
    updateTargets();
  }

  function updateTargets() {
    if (!desktop) {
      if (SCROLL_STATE.certStageIsDark) {
        SCROLL_STATE.certStageIsDark = false;
        if (typeof window.__syncThemeHeader === 'function') window.__syncThemeHeader();
      }
      return;
    }
    targetP = Math.max(0, Math.min(1, (window.scrollY - secTop) / secScrollable));
    ensureRaf();
  }

  function renderFrame() {
    rafId = null;
    if (!desktop) return;

    const settled = Math.abs(targetP - curP) < 0.00045;
    curP = settled ? targetP : curP + (targetP - curP) * 0.13;

    // 1. Main image enters smoothly from right edge, expands to fullscreen with black opacity
    const enterT = smoothstep(0.0, 0.24, curP);
    const introFade = 1 - smoothstep(0.02, 0.16, curP);
    if (introEl) {
      introEl.style.opacity = introFade.toFixed(3);
      introEl.style.transform = `translate3d(${(-(1 - introFade) * 7).toFixed(2)}vw, -50%, 0)`;
    }

    const insetY = 13 * (1 - enterT);
    const insetLeft = 62 * (1 - enterT);
    const radius = 12 * (1 - enterT);
    const slideX = 14 * (1 - enterT);
    panelEl.style.clipPath = `inset(${insetY.toFixed(2)}% 0% ${insetY.toFixed(2)}% ${insetLeft.toFixed(2)}% round ${radius.toFixed(1)}px)`;
    panelEl.style.transform = `translate3d(${slideX.toFixed(2)}%, 0, 0)`;

    if (imgEl) {
      const bgScale = 1.1 - enterT * 0.04 + curP * 0.03;
      imgEl.style.transform = `scale(${bgScale.toFixed(3)})`;
    }
    if (scrimEl) {
      const darkAlpha = 0.32 + enterT * 0.64;
      scrimEl.style.opacity = darkAlpha.toFixed(3);
    }

    // 2. Z-depth far-to-near alternating Left/Right certificate stack
    const startBase = 0.17;
    const stepDelta = 0.135;
    const spanDur = 0.28;

    let bestIdx = 0;
    let bestDist = 99;

    for (let i = 0; i < cardCount; i += 1) {
      const m = cardMeta[i];
      const uRaw = (curP - (startBase + i * stepDelta)) / spanDur;

      if (uRaw <= 0 || uRaw >= 1) {
        if (m.el.style.opacity !== '0') {
          m.el.style.opacity = '0';
          m.el.style.pointerEvents = 'none';
        }
        continue;
      }

      const distToPeak = Math.abs(uRaw - 0.56);
      if (distToPeak < bestDist) {
        bestDist = distToPeak;
        bestIdx = i;
      }

      const scale = 0.14 + Math.pow(uRaw, 0.96) * 1.28;
      const spread = 3.2 + 16.5 * smoothstep(0.08, 0.72, uRaw);
      const xVw = m.side * spread;
      const yVh = (1 - smoothstep(0.0, 0.55, uRaw)) * 2.5 - Math.max(0, uRaw - 0.6) * 6;

      let alpha = 1;
      if (uRaw < 0.24) {
        alpha = smoothstep(0.03, 0.24, uRaw) * 0.78;
      } else if (uRaw < 0.48) {
        alpha = 0.78 + 0.22 * smoothstep(0.24, 0.48, uRaw);
      } else if (uRaw > 0.76) {
        alpha = 1 - smoothstep(0.76, 0.99, uRaw);
      }

      const blurPx = uRaw < 0.34 ? (0.34 - uRaw) * 5.2 : 0;

      m.el.style.opacity = alpha.toFixed(3);
      m.el.style.pointerEvents = alpha > 0.65 ? 'auto' : 'none';
      m.el.style.zIndex = String(20 + Math.round(uRaw * 50));
      m.el.style.transform = `translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, 0) scale(${scale.toFixed(3)})`;
      m.el.style.filter = blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
    }

    // 3. Screenshot 3: Right-to-left exit wipe into Contact
    const curtainT = smoothstep(0.79, 0.97, curP);
    if (curtainEl) {
      const curtainX = (1 - curtainT) * 102;
      curtainEl.style.transform = `translate3d(${curtainX.toFixed(2)}%, 0, 0)`;
    }

    // Bottom caption visibility & sync
    if (capEl) {
      const capIn = smoothstep(0.17, 0.26, curP);
      const capOut = 1 - smoothstep(0.84, 0.94, curP);
      const capAlpha = capIn * capOut;
      capEl.style.opacity = capAlpha.toFixed(3);
      capEl.style.transform = `translate3d(-50%, ${((1 - capAlpha) * 12).toFixed(1)}px, 0)`;
    }

    if (capFillEl) {
      const seqProg = Math.max(0, Math.min(1, (curP - 0.17) / 0.68));
      capFillEl.style.transform = `scaleX(${seqProg.toFixed(4)})`;
    }

    if (bestIdx !== lastStep) {
      lastStep = bestIdx;
      if (capStepEl) capStepEl.textContent = `${String(bestIdx + 1).padStart(2, '0')} / ${String(cardCount).padStart(2, '0')}`;
      if (capTextEl) capTextEl.textContent = cardMeta[bestIdx].caption;
    }

    // Coordinate transparent light navbar while fullscreen dark backdrop fills viewport
    const darkActive = curP > 0.01 && curP < 0.992 && enterT > 0.58 && curtainT < 0.45;
    if (darkActive !== lastDarkState) {
      lastDarkState = darkActive;
      SCROLL_STATE.certStageIsDark = darkActive;
      if (typeof window.__syncThemeHeader === 'function') window.__syncThemeHeader();
    }

    if (!settled) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function ensureRaf() {
    if (!rafId && desktop) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  onLayoutMeasure(measureCertificates);
  window.addEventListener('scroll', updateTargets, { passive: true });
  ensureRaf();
}

/* ==========================================================================
   SCREENSHOT 3: FAN CARDS BLOOM ON SCROLL + SMOOTH MOUSE PARALLAX
   ========================================================================== */
function initFanCardsSection() {
  const wrap = document.getElementById('fanCardsWrap');
  if (!wrap) return;

  const cards = Array.from(wrap.querySelectorAll('.fan-card'));
  const cardMeta = cards.map((card, i) => ({
    el: card,
    baseRot: parseFloat(card.dataset.baseRot || '0'),
    baseY:   parseFloat(card.dataset.baseY   || '0'),
    baseX:   parseFloat(card.dataset.baseX   || '0'),
    depthOffset: (i - 3) * 14,
  }));

  let wrapTop = 0;
  let winH = window.innerHeight || 720;
  let widthScale = 1;
  let wrapRect = null;

  let curBloom = 0;
  let targetBloom = 0;
  let mouseX = 0;
  let curMouseX = 0;
  let fanInView = false;
  let rafId = null;

  function measureFan() {
    const r = wrap.getBoundingClientRect();
    wrapTop = r.top + window.scrollY;
    winH = window.innerHeight || 720;
    widthScale = Math.min(1, Math.max(0.42, ((window.innerWidth || 1280) - 40) / 1180));
    wrapRect = null;
    computeBloom();
  }

  function computeBloom() {
    const rTop = wrapTop - window.scrollY;
    const start = winH * 0.92;
    const end   = winH * 0.34;
    const next = Math.max(0, Math.min(1, (start - rTop) / (start - end)));
    if (Math.abs(next - targetBloom) > 0.0005) {
      targetBloom = next;
      ensureFanRaf();
    }
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      fanInView = entries[0]?.isIntersecting ?? false;
      if (fanInView) {
        computeBloom();
        ensureFanRaf();
      }
    }, { rootMargin: '160px 0px' }).observe(wrap);
  }

  wrap.addEventListener('mouseenter', () => {
    wrapRect = wrap.getBoundingClientRect();
  }, { passive: true });
  wrap.addEventListener('mousemove', (e) => {
    if (!wrapRect) wrapRect = wrap.getBoundingClientRect();
    mouseX = ((e.clientX - wrapRect.left) / wrapRect.width) - 0.5;
    ensureFanRaf();
  }, { passive: true });
  wrap.addEventListener('mouseleave', () => {
    wrapRect = null;
    mouseX = 0;
    ensureFanRaf();
  }, { passive: true });

  function tickFan() {
    rafId = null;
    const bloomSettled = Math.abs(targetBloom - curBloom) < 0.0005;
    const mouseSettled = Math.abs(mouseX - curMouseX) < 0.0005;

    curBloom  = bloomSettled ? targetBloom : curBloom + (targetBloom - curBloom) * 0.13;
    curMouseX = mouseSettled ? mouseX      : curMouseX + (mouseX - curMouseX) * 0.1;

    const easedBloom = 1 - Math.pow(1 - curBloom, 3);
    const scale = 0.88 + 0.12 * easedBloom;
    const baseLift = (1 - easedBloom) * 40;

    for (let i = 0; i < cardMeta.length; i += 1) {
      const m = cardMeta[i];
      const x = m.baseX * widthScale * easedBloom + curMouseX * m.depthOffset;
      const y = m.baseY * easedBloom + baseLift;
      const rot = m.baseRot * easedBloom + curMouseX * 4;
      m.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }

    if (!bloomSettled || !mouseSettled) {
      rafId = requestAnimationFrame(tickFan);
    }
  }

  function ensureFanRaf() {
    if (!rafId) {
      rafId = requestAnimationFrame(tickFan);
    }
  }

  onLayoutMeasure(measureFan);
  window.addEventListener('scroll', computeBloom, { passive: true });
  ensureFanRaf();
}

/* ==========================================================================
   KINETIC EDITORIAL MARQUEE DIVIDER (VELOCITY REACTIVE)
   ========================================================================== */
function initKineticMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let loopW = 1200;
  let offset = 0;
  let smoothSkew = 0;
  let inView = false;
  let rafId = null;

  onLayoutMeasure(() => {
    const first = track.firstElementChild;
    loopW = first ? Math.max(200, first.offsetWidth) : 1200;
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? false;
      if (inView && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }, { rootMargin: '120px 0px' }).observe(track.parentElement || track);
  } else {
    inView = true;
  }

  function tick() {
    rafId = null;
    if (!inView) return;

    const velBoost = Math.max(-14, Math.min(14, SCROLL_STATE.velocity * 0.25));

    offset -= 0.72 + Math.abs(velBoost) * 0.55;
    if (offset <= -loopW) offset += loopW;

    const targetSkew = Math.max(-5, Math.min(5, -velBoost * 0.4));
    smoothSkew += (targetSkew - smoothSkew) * 0.12;

    if (!SCROLL_STATE.activeWheelSmooth) {
      SCROLL_STATE.velocity *= 0.9;
    }

    track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0) skewX(${smoothSkew.toFixed(2)}deg)`;
    rafId = requestAnimationFrame(tick);
  }

  if (inView) rafId = requestAnimationFrame(tick);
}

/* ==========================================================================
   HERO STAT COUNTERS (ODOMETER)
   ========================================================================== */
function runHeroStatCounters() {
  document.querySelectorAll('.hero-stat-num[data-count]').forEach((el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (Number.isNaN(target)) return;

    const dur = 1200;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    }
    requestAnimationFrame(tick);
  });
}

/* ==========================================================================
   EXPERIENCE TIMELINE PROGRESS LINE & NODE ILLUMINATION
   ========================================================================== */
function initExperienceTimelineProgress() {
  const timeline = document.getElementById('experienceTimeline');
  const line = document.getElementById('timelineProgressLine');
  const items = Array.from(document.querySelectorAll('.exp-item'));
  const strip = document.getElementById('expYearDigitStrip');
  const stepEl = document.getElementById('expYearStep');
  const barFillEl = document.getElementById('expYearBarFill');
  const captionEl = document.getElementById('expYearCaption');
  const tickBtns = Array.from(document.querySelectorAll('#expYearTicks .year-tick'));
  if (!timeline || !line || !items.length) return;

  const YEARS = ['2022', '2023', '2024', '2025', '2026'];
  const CAPTIONS = {
    '2022': 'Early teaching factory web and creative builds.',
    '2023': 'UI/UX Design internship at Telkomsigma JeSiCa.',
    '2024': 'Junior Fullstack & client delivery at Harvest Digital.',
    '2025': 'Part-time clinic operations & university enrollment.',
    '2026': 'Campus engineering teams, research & freelance builds.',
  };

  let tlTop = 0;
  let tlSpan = 1;
  let triggerY = window.innerHeight * 0.58;
  let itemTops = items.map(() => 0);
  let lastProgress = -1;
  const reachedState = items.map(() => null);
  let curDigitPos = 0;
  let targetDigitPos = 0;
  let lastActiveYear = '';
  let rafId = null;

  function measureTimeline() {
    const y = window.scrollY;
    const rect = timeline.getBoundingClientRect();
    tlTop = rect.top + y;
    tlSpan = Math.max(1, rect.height - 28);
    triggerY = (window.innerHeight || 720) * 0.56;
    itemTops = items.map((item) => item.getBoundingClientRect().top + y);
    updateTimeline();
  }

  function animateDigit() {
    rafId = null;
    const diff = targetDigitPos - curDigitPos;
    const settled = Math.abs(diff) < 0.002;
    curDigitPos = settled ? targetDigitPos : curDigitPos + diff * 0.16;
    if (strip) {
      strip.style.transform = `translate3d(0, ${(-curDigitPos * 0.94).toFixed(4)}em, 0)`;
    }
    if (!settled) {
      rafId = requestAnimationFrame(animateDigit);
    }
  }

  function updateTimeline() {
    const y = window.scrollY;
    const rectTop = tlTop - y;
    const progress = Math.max(0, Math.min(1, (triggerY - rectTop) / tlSpan));
    if (Math.abs(progress - lastProgress) > 0.0008) {
      lastProgress = progress;
      line.style.transform = `scaleY(${progress.toFixed(4)})`;
    }

    let activeYearIdx = 0;
    for (let i = 0; i < items.length; i += 1) {
      const reached = (itemTops[i] - y) <= triggerY;
      if (reached !== reachedState[i]) {
        reachedState[i] = reached;
        items[i].classList.toggle('is-reached', reached);
      }
      if (reached) {
        const yStr = items[i].dataset.year || '2022';
        const idx = YEARS.indexOf(yStr);
        if (idx >= 0) activeYearIdx = idx;
      }
    }

    targetDigitPos = activeYearIdx;
    if (!rafId && Math.abs(targetDigitPos - curDigitPos) >= 0.002) {
      rafId = requestAnimationFrame(animateDigit);
    }

    const activeYear = YEARS[activeYearIdx];
    if (activeYear !== lastActiveYear) {
      lastActiveYear = activeYear;
      if (stepEl) stepEl.textContent = `${String(activeYearIdx + 1).padStart(2, '0')} / 0${YEARS.length}`;
      if (barFillEl) barFillEl.style.transform = `scaleX(${((activeYearIdx + 1) / YEARS.length).toFixed(3)})`;
      if (captionEl) captionEl.textContent = CAPTIONS[activeYear] || '';
      tickBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tick === activeYear);
      });
    }
  }

  tickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const yr = btn.dataset.tick;
      const firstMatch = items.find((it) => it.dataset.year === yr);
      if (firstMatch) {
        const top = Math.max(0, firstMatch.getBoundingClientRect().top + window.scrollY - 140);
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  onLayoutMeasure(measureTimeline);
  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateTimeline);
  }, { passive: true });
}

/* ==========================================================================
   SPRING-LAGGED ACHIEVEMENT FLOATING PREVIEW CARD
   ========================================================================== */
function initAchievementFloatingPreview() {
  const list   = document.getElementById('achievementsList');
  const card   = document.getElementById('achFloatingPreview');
  const rankEl = document.getElementById('achPrevRank');
  const scopeEl= document.getElementById('achPrevScope');
  const titleEl= document.getElementById('achPrevTitle');
  const descEl = document.getElementById('achPrevDesc');

  if (!list || !card || window.matchMedia('(hover: none)').matches) return;

  let mouseX = -300, mouseY = -300;
  let cardX  = -300, cardY  = -300;
  let rot = 0, active = false, rafId = null;

  function animatePreview() {
    const targetX = Math.min(window.innerWidth - 330, mouseX + 26);
    const targetY = Math.max(84, Math.min(window.innerHeight - 190, mouseY - 70));

    const dx = targetX - cardX;
    const dy = targetY - cardY;
    cardX += dx * 0.16;
    cardY += dy * 0.16;

    const targetRot = Math.max(-6, Math.min(6, dx * 0.08));
    rot += (targetRot - rot) * 0.15;

    card.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;

    if (active || Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      rafId = requestAnimationFrame(animatePreview);
    } else {
      rafId = null;
    }
  }

  list.querySelectorAll('.achievement-row').forEach((row) => {
    row.addEventListener('mouseenter', (e) => {
      if (rankEl)  rankEl.textContent  = row.dataset.achRank   || '';
      if (scopeEl) scopeEl.textContent = row.dataset.achScope  || '';
      if (titleEl) titleEl.textContent = row.dataset.achTitle  || '';
      if (descEl)  descEl.textContent  = row.dataset.achDetail || '';

      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        cardX = Math.min(window.innerWidth - 330, mouseX + 26);
        cardY = Math.max(84, Math.min(window.innerHeight - 190, mouseY - 70));
      }
      active = true;
      card.classList.add('visible');
      if (!rafId) rafId = requestAnimationFrame(animatePreview);
    });

    row.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
  });

  list.addEventListener('mouseleave', () => {
    active = false;
    card.classList.remove('visible');
  });
}

/* ==========================================================================
   MAGNETIC BUTTONS
   ========================================================================== */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    let rect = null;
    btn.addEventListener('mouseenter', () => {
      rect = btn.getBoundingClientRect();
    }, { passive: true });
    btn.addEventListener('mousemove', (e) => {
      if (!rect) rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.24;
      const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.26;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
    btn.addEventListener('mouseleave', () => {
      rect = null;
      btn.style.transform = 'translate3d(0, 0, 0)';
    }, { passive: true });
  });
}

/* ==========================================================================
   AMBIENT CANVAS (SUBTLE OLIVE/LIME DUST)
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');

  let W = (canvas.width = window.innerWidth);
  let H = (canvas.height = window.innerHeight);

  const particles = Array.from({ length: 20 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.32,
    vy: (Math.random() - 0.5) * 0.32,
    r: Math.random() * 1.4 + 0.5,
    a: Math.random() * 0.28 + 0.08,
  }));

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }, { passive: true });

  let lastDraw = 0;
  let rafId = null;

  function render(now) {
    rafId = null;
    if (document.hidden) return;
    if (now - lastDraw >= 32) {
      lastDraw = now;
      ctx.clearRect(0, 0, W, H);
      const speedBoost = 1 + Math.min(Math.abs(SCROLL_STATE.velocity) * 0.03, 1.8);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx * speedBoost;
        p.y += p.vy * speedBoost;
        if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(92, 138, 236, ${p.a})`;
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(render);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(render);
    }
  });

  rafId = requestAnimationFrame(render);
}

/* ==========================================================================
   CUSTOM CURSOR (GPU translate3d)
   ========================================================================== */
function initCustomCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || window.matchMedia('(hover: none)').matches) return;

  let mx = -100, my = -100, rx = -100, ry = -100;
  let visible = false;
  let rafId = null;

  function ensureCursorRaf() {
    if (!rafId) rafId = requestAnimationFrame(raf);
  }

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      visible = true;
      rx = mx;
      ry = my;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
    ensureCursorRaf();
  }, { passive: true });

  function raf() {
    rafId = null;
    const dx = mx - rx;
    const dy = my - ry;
    const settled = Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15;
    rx = settled ? mx : rx + dx * 0.18;
    ry = settled ? my : ry + dy * 0.18;
    dot.style.transform  = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    if (!settled) {
      rafId = requestAnimationFrame(raf);
    }
  }

  document.querySelectorAll('a, button, .fan-card, .h-card, .project-card').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-hovered'), { passive: true });
    el.addEventListener('mouseleave', () => ring.classList.remove('is-hovered'), { passive: true });
  });
}

/* ==========================================================================
   SPOTLIGHT CARD HOVER GLOW
   ========================================================================== */
function initSpotlightEffect() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    let rect = null;
    card.addEventListener('mouseenter', () => {
      rect = card.getBoundingClientRect();
    }, { passive: true });
    card.addEventListener('mousemove', (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    }, { passive: true });
    card.addEventListener('mouseleave', () => { rect = null; }, { passive: true });
  });
}

/* ==========================================================================
   HEADER SCROLL TELEMETRY & ACTIVE SECTION RAIL
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('header');
  const bar = document.getElementById('scrollProgressBar');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const sections = Array.from(document.querySelectorAll('section[id]'));

  let totalScroll = 1;
  let probeOffset = (window.innerHeight || 720) * 0.35;
  let sectionOffsets = sections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
  let lastScrolled = null;
  let lastActive = '';
  let ticking = false;

  function measureHeader() {
    totalScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    probeOffset = (window.innerHeight || 720) * 0.35;
    sectionOffsets = sections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
    update();
  }

  function update() {
    ticking = false;
    const y = window.scrollY;

    if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / totalScroll)).toFixed(4)})`;

    const isScrolled = y > 40;
    if (isScrolled !== lastScrolled) {
      lastScrolled = isScrolled;
      if (header) header.classList.toggle('is-scrolled', isScrolled);
    }

    let active = 'hero';
    const probe = y + probeOffset;
    for (let i = 0; i < sectionOffsets.length; i += 1) {
      if (probe >= sectionOffsets[i].top) active = sectionOffsets[i].id;
    }

    if (active !== lastActive) {
      lastActive = active;
      const hash = `#${active}`;
      for (let i = 0; i < navItems.length; i += 1) {
        navItems[i].classList.toggle('active', navItems[i].getAttribute('href') === hash);
      }
      for (let i = 0; i < railDots.length; i += 1) {
        railDots[i].classList.toggle('active', railDots[i].dataset.sec === active);
      }
    }
  }

  onLayoutMeasure(measureHeader);
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

/* ==========================================================================
   SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

  els.forEach((el) => obs.observe(el));
}

/* ==========================================================================
   PROJECT FILTERING & DETAIL MODAL
   ========================================================================== */
function initProjectFiltering() {
  const filters = document.getElementById('projectFilters');
  const grid = document.getElementById('projectsGrid');
  if (!filters || !grid) return;

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    filters.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    grid.classList.toggle('is-filtered', filter !== 'all');
    grid.querySelectorAll('.project-card').forEach((card, idx) => {
      const cats = (card.dataset.category || '').split(' ');
      const show = filter === 'all' || cats.includes(filter);
      if (!show) {
        card.classList.add('is-filtering-out');
        setTimeout(() => { card.style.display = 'none'; }, 260);
      } else {
        card.style.display = '';
        requestAnimationFrame(() => {
          setTimeout(() => card.classList.remove('is-filtering-out'), idx * 35);
        });
      }
    });
  });
}

const PROJECT_DATA = {
  monara: {
    title: 'MONARA — Infrastructure Monitoring Dashboard',
    meta: 'Telkomsigma JeSiCa • UI/UX Designer • Nov 2023 – Apr 2024',
    desc: 'Designed the infrastructure monitoring dashboard UI for Telkom Indonesia during peak holiday periods so server and network statuses stay clear at a glance.',
    highlights: ['Monitoring Dashboard', 'Telkom Indonesia', 'Visual Hierarchy'],
    stack: ['Figma', 'UI/UX Design']
  },
  sibp: {
    title: 'SIBP — Agricultural Aid Information System',
    meta: 'Harvest Digital Indonesia • Junior Fullstack Dev • 2024–2025',
    desc: 'Agricultural aid distribution platform. Contributed to UI/UX design and web development so recipient and distribution data remain organized.',
    highlights: ['Agricultural Data', 'Role Permissions'],
    stack: ['Node.js', 'MySQL', 'Figma']
  },
  kawalz: {
    title: 'KAWAL.Z — Community Safety & Reporting App',
    meta: 'Raion HackJam 2026 • Winner of Best Implementation',
    desc: 'Best Implementation winning app at Raion HackJam. Combines straightforward resident incident reporting with interactive location mapping.',
    highlights: ['HackJam Winner', 'Quick Reporting'],
    stack: ['React', 'Node.js', 'UI/UX']
  },
  situti: {
    title: 'SITUTI — Horticulture Commodity System',
    meta: 'Harvest Digital Indonesia • 2024–2025',
    desc: 'Collaborated directly with clients and stakeholders to map system workflows for horticulture commodity reporting.',
    highlights: ['Client Discovery', 'System Flow'],
    stack: ['UI/UX', 'Web System']
  },
  'harvest-system': {
    title: 'Internal Attendance & Company Recap Portal',
    meta: 'Harvest Digital Indonesia • 2024–2025',
    desc: 'Internal web portal for daily staff attendance, employee records, and straightforward financial summaries.',
    highlights: ['Staff Attendance', 'Employee Records'],
    stack: ['Express.js', 'MySQL']
  },
  'sge-filkom': {
    title: 'SGE Web & SIMAPRES FILKOM UB',
    meta: 'FILKOM Universitas Brawijaya • Frontend Developer • 2026',
    desc: 'Built responsive frontend views for the SGE FILKOM website and the student achievement tracking portal (SIMAPRES).',
    highlights: ['Campus Portal', 'Responsive UI'],
    stack: ['Next.js', 'Tailwind CSS']
  },
  'iot-aquaculture': {
    title: 'IoT Catfish Pond Research Proposal',
    meta: 'Forum Research Group (FRG-UB) • AI Researcher Assistant • 2026',
    desc: 'Assisted in preparing the research concept and proposal applying IoT sensors and AI to aquaculture pond water monitoring.',
    highlights: ['Research Proposal', 'IoT Monitoring'],
    stack: ['IoT', 'Research']
  },
  digest: {
    title: 'DIGEST & System Utilization Report',
    meta: 'Telkomsigma JeSiCa • UI/UX Designer • 2023–2024',
    desc: 'Designed the Digital Guestbook flow for schools alongside a clearer system utilization reporting UI.',
    highlights: ['Digital Guestbook', 'Utilization Report'],
    stack: ['Figma', 'UI/UX']
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const dismiss = document.getElementById('modalDismissBtn');
  if (!modal) return;

  function open(id) {
    const data = PROJECT_DATA[id];
    if (!data) return;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalMeta').textContent  = data.meta;
    document.getElementById('modalDesc').textContent  = data.desc;
    document.getElementById('modalHighlights').innerHTML = data.highlights
      .map((h) => `<span class="highlight-chip">${h}</span>`).join('');
    document.getElementById('modalStack').innerHTML = data.stack
      .map((s) => `<span class="skill-pill">${s}</span>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => open(btn.dataset.openModal));
  });
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (dismiss)  dismiss.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ==========================================================================
   COMMAND PALETTE, CLIPBOARD, CLOCK, MOBILE MENU & TOAST
   ========================================================================== */
function initCommandPalette() {
  const backdrop = document.getElementById('cmdPalette');
  const openBtn  = document.getElementById('openCmdBtn');
  const input    = document.getElementById('cmdInput');
  if (!backdrop) return;

  function open()  { backdrop.classList.add('is-open'); backdrop.setAttribute('aria-hidden', 'false'); if (input) { input.value = ''; filterCmd(''); input.focus(); } }
  function close() { backdrop.classList.remove('is-open'); backdrop.setAttribute('aria-hidden', 'true'); }

  function filterCmd(q) {
    const query = q.trim().toLowerCase();
    backdrop.querySelectorAll('.cmd-item').forEach((item) => {
      const txt = item.textContent.toLowerCase();
      item.style.display = !query || txt.includes(query) ? '' : 'none';
    });
  }

  if (input) input.addEventListener('input', () => filterCmd(input.value));
  if (openBtn) openBtn.addEventListener('click', open);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.classList.contains('is-open') ? close() : open();
    }
    if (e.key === 'Escape') close();
  });

  backdrop.querySelectorAll('.cmd-item').forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.dataset.action;
      if (action === 'goto') {
        const tgt = document.querySelector(item.dataset.target);
        if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (action === 'draw-signature') {
        if (typeof window.triggerSignatureReplay === 'function') window.triggerSignatureReplay();
      } else if (action === 'copy-email') {
        navigator.clipboard.writeText('lintangmuhammadshiddiq@gmail.com').then(() => showToast('Email copied!'));
      } else if (action === 'link') {
        window.open(item.dataset.url, '_blank', 'noopener,noreferrer');
      }
      close();
    });
  });
}

function initClipboardButtons() {
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.dataset.email || 'lintangmuhammadshiddiq@gmail.com';
      navigator.clipboard.writeText(email).then(() => showToast('Email copied to clipboard!'));
    });
  });
}

function showToast(msg) {
  const toast = document.getElementById('toastNotice');
  const msgEl = document.getElementById('toastMsg');
  if (!toast) return;
  if (msgEl) msgEl.textContent = msg;
  toast.classList.add('is-visible');
  setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function initLiveClock() {
  const el = document.getElementById('liveClock');
  if (!el) return;
  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    el.textContent = `Malang • ${h}:${m}:${s} WIB`;
  }
  tick();
  setInterval(tick, 1000);
}

function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('.nav-item').forEach((a) => {
    a.addEventListener('click', () => menu.classList.remove('is-open'));
  });
}

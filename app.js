(() => {
  "use strict";
  const G = window.GIFT;
  const { pages, TEX, P, T } = window.SCRAP;
  const $ = s => document.querySelector(s);
  const pad = n => String(n).padStart(2, "0");

  // =========================================================
  //  SOUND (tiny soft chime, no files needed)
  // =========================================================
  let actx = null;
  function chime(freq) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime;
      [1, 2.01, 3.02].forEach((m, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "sine"; o.frequency.value = freq * m;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.12 / (i + 1), t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6 / (i + 1));
        o.connect(g).connect(actx.destination);
        o.start(t); o.stop(t + 1.8);
      });
    } catch (e) { /* audio not available */ }
  }

  // =========================================================
  //  INTRO — chandelier
  // =========================================================
  const CANDLES = [
    { x: 78, y: 478, h: 58 },
    { x: 172, y: 338, h: 70 },
    { x: 300, y: 470, h: 84 },
    { x: 428, y: 338, h: 70 },
    { x: 522, y: 478, h: 58 },
  ];
  const STEM_BOTTOM = { x: 300, y: 610 };

  function beadsAlong(x1, y1, x2, y2, sag, step = 11) {
    const cx = (x1 + x2) / 2, cy = Math.max(y1, y2) + sag;
    const len = Math.hypot(x2 - x1, y2 - y1) + sag;
    const n = Math.max(4, Math.round(len / step));
    let out = "";
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      const x = u * u * x1 + 2 * u * t * cx + t * t * x2;
      const y = u * u * y1 + 2 * u * t * cy + t * t * y2;
      const big = i % 2 === 0;
      out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${big ? 4.6 : 3}" ry="${big ? 5.4 : 3.4}" fill="url(#gBead)"/>`;
    }
    // pendant at the lowest point
    const mx = 0.25 * x1 + 0.5 * cx + 0.25 * x2, my = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
    out += drop(mx, my + 4, 0.9);
    return out;
  }
  const drop = (x, y, s = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">
      <ellipse cx="0" cy="0" rx="3" ry="3.4" fill="url(#gBead)"/>
      <path d="M0 4 C-8 14 -8 24 0 30 C8 24 8 14 0 4Z" fill="url(#gDrop)" stroke="rgba(255,220,230,.35)" stroke-width=".8"/>
    </g>`;

  function chandelierSVG() {
    const arm = (d) => `<path d="${d}" fill="none" stroke="#3f4a2e" stroke-width="11" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="url(#gBronze)" stroke-width="7.5" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#c7cc9a" stroke-width="1.6" stroke-linecap="round" opacity=".55" transform="translate(-1.2 -1.6)"/>`;
    const curl = (x, y, s, flip) => `<path d="M0 0 C10 -4 18 4 14 12 C10 18 2 14 5 8" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" fill="none" stroke="url(#gBronze)" stroke-width="4" stroke-linecap="round"/>`;

    const arms = [
      arm(`M300 560 C240 620 120 612 90 548 C80 528 78 510 78 ${CANDLES[0].y + 8}`),
      arm(`M300 560 C360 620 480 612 510 548 C520 528 522 510 522 ${CANDLES[4].y + 8}`),
      arm(`M300 540 C240 540 190 488 178 430 C172 400 172 380 172 ${CANDLES[1].y + 8}`),
      arm(`M300 540 C360 540 410 488 422 430 C428 400 428 380 428 ${CANDLES[3].y + 8}`),
      curl(150, 560, 1.4, false), curl(450, 560, 1.4, true),
      curl(200, 470, 1.1, false), curl(400, 470, 1.1, true),
    ].join("");

    const chain = Array.from({ length: 13 }, (_, i) => {
      const y = 6 + i * 10;
      return i % 2 ? `<ellipse cx="300" cy="${y}" rx="3.4" ry="5" fill="url(#gBead)"/>` : `<ellipse cx="300" cy="${y}" rx="5.4" ry="6" fill="url(#gBead)"/>`;
    }).join("");

    const stem = `
      <path d="M268 132 Q300 118 332 132 Q326 160 300 166 Q274 160 268 132Z" fill="url(#gBronze)" stroke="#3f4a2e" stroke-width="1.5"/>
      <rect x="294" y="160" width="12" height="400" fill="url(#gBronzeV)"/>
      <ellipse cx="300" cy="210" rx="13" ry="9" fill="url(#gBronze)" stroke="#3f4a2e"/>
      <path d="M280 260 Q300 236 320 260 Q330 300 312 330 L288 330 Q270 300 280 260Z" fill="url(#gBronze)" stroke="#3f4a2e" stroke-width="1.2"/>
      <path d="M286 268 Q292 290 290 318" stroke="#d5d8a8" stroke-width="2" fill="none" opacity=".5"/>
      <ellipse cx="300" cy="380" rx="11" ry="8" fill="url(#gBronze)" stroke="#3f4a2e"/>
      <path d="M262 540 Q300 520 338 540 Q340 572 300 586 Q260 572 262 540Z" fill="url(#gBronze)" stroke="#3f4a2e" stroke-width="1.4"/>
      <path d="M286 586 Q300 600 314 586 L308 610 L292 610Z" fill="url(#gBronze)" stroke="#3f4a2e"/>
      ${drop(STEM_BOTTOM.x, STEM_BOTTOM.y + 4, 1.6)}`;

    const garlands = [
      beadsAlong(CANDLES[0].x + 4, CANDLES[0].y + 22, STEM_BOTTOM.x - 6, STEM_BOTTOM.y - 4, 70),
      beadsAlong(CANDLES[4].x - 4, CANDLES[4].y + 22, STEM_BOTTOM.x + 6, STEM_BOTTOM.y - 4, 70),
      beadsAlong(CANDLES[1].x, CANDLES[1].y + 22, CANDLES[0].x + 4, CANDLES[0].y + 18, 60),
      beadsAlong(CANDLES[3].x, CANDLES[3].y + 22, CANDLES[4].x - 4, CANDLES[4].y + 18, 60),
      beadsAlong(CANDLES[1].x + 4, CANDLES[1].y + 24, CANDLES[2].x - 10, CANDLES[2].y + 26, 46),
      beadsAlong(CANDLES[3].x - 4, CANDLES[3].y + 24, CANDLES[2].x + 10, CANDLES[2].y + 26, 46),
      beadsAlong(CANDLES[0].x - 6, CANDLES[0].y + 24, CANDLES[0].x - 4, CANDLES[0].y + 120, 6),
      beadsAlong(CANDLES[4].x + 6, CANDLES[4].y + 24, CANDLES[4].x + 4, CANDLES[4].y + 120, 6),
    ].join("");

    const candles = CANDLES.map((c, i) => {
      const top = c.y - c.h;
      return `
      <g class="candle" data-i="${i}">
        <g class="lit-group">
          <circle cx="${c.x}" cy="${top - 18}" r="120" fill="url(#gGlowBig)" class="glow"/>
        </g>
        <path d="M${c.x - 22} ${c.y + 2} Q${c.x} ${c.y + 34} ${c.x + 22} ${c.y + 2}Z" fill="url(#gBronze)" stroke="#3f4a2e" stroke-width="1.2"/>
        <ellipse cx="${c.x}" cy="${c.y + 2}" rx="30" ry="8" fill="url(#gBronze)" stroke="#3f4a2e" stroke-width="1.2"/>
        <path d="M${c.x - 30} ${c.y + 2} q6 -7 12 0 q6 -7 12 0 q6 -7 12 0 q6 -7 12 0 q6 -7 12 0" fill="none" stroke="#a7ad7c" stroke-width="1.6" opacity=".8"/>
        <rect x="${c.x - 11}" y="${top}" width="22" height="${c.h}" rx="2" fill="url(#gWax)"/>
        <ellipse cx="${c.x}" cy="${top}" rx="11" ry="3" fill="#fbf4e4"/>
        <path d="M${c.x + 5} ${top + 1} q2 10 0 16 q-2 4 -3 0 q0 -8 0 -15Z" fill="#f6eedb"/>
        <line x1="${c.x}" y1="${top}" x2="${c.x}" y2="${top - 6}" stroke="#2b2118" stroke-width="1.6"/>
        <g class="lit-group">
          <circle cx="${c.x}" cy="${top - 16}" r="34" fill="url(#gGlowSmall)" class="glow"/>
          <path class="flame" d="M${c.x} ${top - 2} C${c.x - 8} ${top - 8} ${c.x - 9} ${top - 20} ${c.x} ${top - 40} C${c.x + 9} ${top - 20} ${c.x + 8} ${top - 8} ${c.x} ${top - 2}Z" fill="url(#gFlame)"/>
          <path class="flame-inner" d="M${c.x} ${top - 3} C${c.x - 4} ${top - 6} ${c.x - 4} ${top - 13} ${c.x} ${top - 22} C${c.x + 4} ${top - 13} ${c.x + 4} ${top - 6} ${c.x} ${top - 3}Z" fill="#fffdf2"/>
          <ellipse cx="${c.x}" cy="${top - 4}" rx="2.6" ry="3.4" fill="#7fb6ff" opacity=".55"/>
        </g>
        <g class="dancer-wrap" filter="url(#fGlow)" transform="translate(${c.x} ${top - 36})">
          <g class="dancer"><use href="#s-ballerina" x="-38" y="-132" width="76" height="132"/></g>
        </g>
        <rect class="candle-hit" x="${c.x - 40}" y="${top - 140}" width="80" height="${c.h + 180}" fill="transparent"/>
      </g>`;
    }).join("");

    const sparkles = Array.from({ length: 18 }, (_, i) => {
      const x = 30 + ((i * 137) % 540), y = 60 + ((i * 251) % 720), s = 4 + (i % 3) * 2;
      return `<path class="twinkle" style="animation-delay:${(i * 0.37) % 2.6}s" d="M${x} ${y - s} Q${x + s * .15} ${y - s * .15} ${x + s} ${y} Q${x + s * .15} ${y + s * .15} ${x} ${y + s} Q${x - s * .15} ${y + s * .15} ${x - s} ${y} Q${x - s * .15} ${y - s * .15} ${x} ${y - s}Z" fill="#fff6e0"/>`;
    }).join("");

    return `<svg class="chand" viewBox="0 0 600 820" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8e9868"/><stop offset=".5" stop-color="#5f6b45"/><stop offset="1" stop-color="#3e4a2d"/></linearGradient>
        <linearGradient id="gBronzeV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3e4a2d"/><stop offset=".45" stop-color="#9aa476"/><stop offset="1" stop-color="#3e4a2d"/></linearGradient>
        <radialGradient id="gBead" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f3d3da"/><stop offset=".45" stop-color="#b98290"/><stop offset="1" stop-color="#6e4450"/></radialGradient>
        <linearGradient id="gDrop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4d0d9" stop-opacity=".95"/><stop offset=".5" stop-color="#b47b8b" stop-opacity=".9"/><stop offset="1" stop-color="#6a3c49" stop-opacity=".95"/></linearGradient>
        <linearGradient id="gWax" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cfb6"/><stop offset=".4" stop-color="#f6efdc"/><stop offset="1" stop-color="#c9bea2"/></linearGradient>
        <radialGradient id="gFlame" cx=".5" cy=".85" r=".9"><stop offset="0" stop-color="#fff9e0"/><stop offset=".35" stop-color="#ffd46b"/><stop offset=".75" stop-color="#ff9a2e"/><stop offset="1" stop-color="#e2561a" stop-opacity=".6"/></radialGradient>
        <radialGradient id="gGlowSmall"><stop offset="0" stop-color="#fff1c4" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc66e" stop-opacity=".35"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
        <radialGradient id="gGlowBig"><stop offset="0" stop-color="#ffd98f" stop-opacity=".42"/><stop offset=".6" stop-color="#ffb060" stop-opacity=".1"/><stop offset="1" stop-color="#ff9f40" stop-opacity="0"/></radialGradient>
        <filter id="fGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      ${chain}
      ${garlands}
      ${stem}
      ${arms}
      ${candles}
      ${sparkles}
    </svg>`;
  }

  const intro = $("#intro"), hint = $("#intro-hint");
  $("#chandelier-wrap").innerHTML = chandelierSVG();
  let litCount = 0, allLit = false;
  const NOTES = [523.25, 659.25, 783.99, 880, 1046.5];
  document.querySelectorAll(".candle").forEach(g => {
    g.addEventListener("click", e => {
      e.stopPropagation();
      if (g.classList.contains("lit")) { if (allLit) openBook(); return; }
      g.classList.add("lit");
      chime(NOTES[litCount % NOTES.length]);
      litCount++;
      intro.style.setProperty("--warm", (litCount / CANDLES.length) * 0.22);
      if (litCount === CANDLES.length) {
        allLit = true;
        setTimeout(() => { hint.textContent = "Tap to open"; hint.classList.add("open"); }, 900);
      } else {
        hint.textContent = `${CANDLES.length - litCount} more`;
      }
    });
  });
  intro.addEventListener("click", () => { if (allLit) openBook(); });

  function openBook() {
    if (intro.classList.contains("gone")) return;
    chime(1318.5);
    intro.classList.add("gone");
    const sc = $("#scene");
    sc.setAttribute("aria-hidden", "false");
    sc.classList.add("show");
    setTimeout(() => window.__showRotateHint && window.__showRotateHint(), 2600);
  }

  // =========================================================
  //  SCENE DECOR
  // =========================================================
  (function decor() {
    // bunting
    const flags = Array.from({ length: 4 }, (_, i) => {
      const x = 20 + i * 52, y = 14 + i * 9;
      return `<path d="M${x} ${y} L${x + 44} ${y + 4} L${x + 20} ${y + 62}Z" fill="${i % 2 ? "#f2b8c8" : "#eaa0b6"}" stroke="#d98aa2" stroke-width="1"/>
        <circle cx="${x + 21}" cy="${y + 22}" r="3" fill="#fff3f6" opacity=".8"/>`;
    }).join("");
    $("#bunting").innerHTML = `<svg viewBox="0 0 240 110"><path d="M6 8 Q120 40 236 40" stroke="#c98a9c" stroke-width="2" fill="none"/>${flags}</svg>`;
    // lilies corner
    $("#lilies").innerHTML = `
      <svg viewBox="0 0 100 100" style="left:-6%;bottom:2%;width:60%;transform:rotate(-20deg)"><use href="#s-leaf"/></svg>
      <svg viewBox="0 0 60 120" style="left:22%;bottom:30%;width:16%;transform:rotate(-8deg)"><use href="#s-bud"/></svg>
      <svg viewBox="0 0 60 120" style="left:40%;bottom:26%;width:13%;transform:rotate(14deg)"><use href="#s-bud"/></svg>
      <svg viewBox="0 0 100 100" style="left:-4%;bottom:6%;width:56%;transform:rotate(-12deg)"><use href="#s-lily"/></svg>
      <svg viewBox="0 0 100 100" style="left:34%;bottom:-6%;width:46%;transform:rotate(25deg)"><use href="#s-lily"/></svg>`;
  })();

  // =========================================================
  //  BOOK
  // =========================================================
  const book = $("#book"), sideL = $("#sideL"), sideR = $("#sideR");
  const N = pages.length;              // 14 pages
  const MAXS = Math.ceil(N / 2);       // spreads 0..7
  let s = 0, busy = false;

  const idx = sp => ({ L: sp > 0 && 2 * sp - 1 < N ? 2 * sp - 1 : -1, R: 2 * sp < N ? 2 * sp : -1 });

  function renderPage(i, mode, as) {
    const p = pages[i];
    const bg = p.bg ? `background-image:url(${TEX(p.bg)})` : "";
    return `<div class="pw ${p.cls || ""} ${as || ""}" style="position:absolute;inset:0"><div class="pc" style="${bg}">${p.html(mode)}</div></div>`;
  }
  function setSide(el, i, as) {
    el.classList.toggle("has", i >= 0);
    el.dataset.page = i;
    el.querySelector(".page").innerHTML = i >= 0 ? renderPage(i, "book", as) : "";
  }
  function shift(sp) {
    book.classList.toggle("closed", sp === 0);
    book.classList.toggle("closedback", sp === MAXS);
    book.style.transform = sp === 0 ? "translateX(calc(var(--pw) * -0.5))" : sp === MAXS ? "translateX(calc(var(--pw) * 0.5))" : "translateX(0)";
  }
  function labelFor(sp) {
    const { L, R } = idx(sp);
    if (sp === 0) return "Cover";
    if (R < 0) return "Back";
    return `${2 * sp} · ${2 * sp + 1}`;
  }
  function updateUI() {
    $("#pagelabel").textContent = labelFor(s);
    $("#prev").disabled = s === 0;
    $("#next").disabled = s === MAXS;
  }
  function drawSpread() {
    const { L, R } = idx(s);
    setSide(sideL, L, "as-left");
    setSide(sideR, R, "as-right");
    shift(s);
    updateUI();
  }

  function goTo(ns) {
    if (busy || ns === s || ns < 0 || ns > MAXS) return;
    busy = true;
    const d = ns > s ? 1 : -1;
    const cur = idx(s), nxt = idx(ns);
    const front = d > 0 ? cur.R : cur.L;
    const back = d > 0 ? nxt.L : nxt.R;
    const leaf = document.createElement("div");
    leaf.className = "leaf " + (d > 0 ? "fwd" : "bwd");
    leaf.innerHTML =
      `<div class="face a">${front >= 0 ? renderPage(front, "book", d > 0 ? "as-right" : "as-left") : ""}</div>` +
      `<div class="face b">${back >= 0 ? renderPage(back, "book", d > 0 ? "as-left" : "as-right") : ""}</div>`;
    leaf.style.transform = "translateZ(1px) rotateY(0deg)";
    book.appendChild(leaf);
    if (d > 0) setSide(sideR, nxt.R, "as-right"); else setSide(sideL, nxt.L, "as-left");
    void leaf.offsetWidth;
    const dur = 1050;
    leaf.style.transition = `transform ${dur}ms cubic-bezier(.45,.05,.25,1)`;
    leaf.style.transform = `translateZ(1px) rotateY(${d > 0 ? -180 : 180}deg)`;
    const fa = leaf.querySelector(".face.a"), fb = leaf.querySelector(".face.b");
    fa.animate([{ "--shade": 0 }, { "--shade": 0.25 }], { duration: dur / 2, fill: "forwards" });
    fb.style.setProperty("--shade", 0.25);
    setTimeout(() => fb.animate([{ "--shade": 0.25 }, { "--shade": 0 }], { duration: dur / 2, fill: "forwards" }), dur / 2);
    shift(ns);
    s = ns;
    updateUI();
    setTimeout(() => {
      if (d > 0) setSide(sideL, nxt.L, "as-left"); else setSide(sideR, nxt.R, "as-right");
      leaf.remove();
      busy = false;
    }, dur + 20);
  }

  $("#prev").addEventListener("click", () => goTo(s - 1));
  $("#next").addEventListener("click", () => goTo(s + 1));
  $("#btn-more").addEventListener("click", () => goTo(6));
  document.addEventListener("keydown", e => {
    if (!$("#zoom").hidden || !$("#card").hidden) { if (e.key === "Escape") closeTop(); return; }
    if (e.key === "ArrowRight") goTo(s + 1);
    if (e.key === "ArrowLeft") goTo(s - 1);
  });

  // =========================================================
  //  DRAG TO ROTATE (3D) / SWIPE TO FLIP (Flat)
  // =========================================================
  const stage = $("#stage"), wrap = $("#bookwrap");
  const ROT0 = { x: 26, y: 0, z: -1.2 };
  let rx = ROT0.x, ry = ROT0.y, vx = 0, vy = 0, raf = 0;
  const is3d = () => document.body.classList.contains("mode3d");
  function applyRot(animate) {
    wrap.style.transition = animate ? "transform .8s cubic-bezier(.3,.1,.2,1)" : "none";
    wrap.style.transform = is3d() ? `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${ROT0.z}deg)` : "none";
  }
  const clampR = () => { rx = Math.max(-10, Math.min(65, rx)); ry = Math.max(-60, Math.min(60, ry)); };

  let down = false, dragging = false, moved = false, sx = 0, sy = 0, lx = 0, ly = 0, lt = 0, srx = 0, sry = 0;
  stage.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    down = true; dragging = false; moved = false;
    sx = lx = e.clientX; sy = ly = e.clientY; lt = performance.now();
    srx = rx; sry = ry; vx = vy = 0;
    cancelAnimationFrame(raf);
  });
  stage.addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!dragging && Math.hypot(dx, dy) > 7) {
      dragging = moved = true;
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      stage.classList.add("grabbing");
      hideRotateHint();
    }
    if (dragging && is3d()) {
      ry = sry + dx * 0.25;
      rx = srx - dy * 0.22;
      clampR();
      const now = performance.now(), dt = Math.max(1, now - lt);
      vy = ((e.clientX - lx) * 0.25) / dt * 8;
      vx = (-(e.clientY - ly) * 0.22) / dt * 8;
      lx = e.clientX; ly = e.clientY; lt = now;
      applyRot(false);
    }
  });
  const endDrag = e => {
    if (!down) return;
    down = false;
    stage.classList.remove("grabbing");
    if (!dragging) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!is3d()) {
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(s + (dx < 0 ? 1 : -1));
      return;
    }
    // inertia
    const step = () => {
      vx *= 0.88; vy *= 0.88;
      rx += vx; ry += vy; clampR();
      applyRot(false);
      if (Math.abs(vx) + Math.abs(vy) > 0.05) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  // double click / double tap = reset angle
  let lastTap = 0, lastDbl = 0;
  stage.addEventListener("pointerup", () => {
    const now = Date.now();
    if (!moved && now - lastTap < 300) {
      lastDbl = now;
      if (is3d()) { rx = ROT0.x; ry = ROT0.y; applyRot(true); }
    }
    lastTap = now;
  });
  [sideL, sideR].forEach(el => el.addEventListener("click", () => {
    if (moved) { moved = false; return; }
    if (busy || !el.classList.contains("has")) return;
    clearTimeout(el._t);
    el._t = setTimeout(() => { if (Date.now() - lastDbl > 400) openZoom(+el.dataset.page); }, 300);
  }));

  const rhint = $("#rotate-hint");
  let rhintShown = false;
  function showRotateHint() {
    if (rhintShown || !is3d()) return;
    rhintShown = true;
    rhint.classList.add("show");
    setTimeout(hideRotateHint, 4200);
  }
  function hideRotateHint() { rhint.classList.remove("show"); }

  // view toggle
  document.querySelectorAll("#viewtoggle button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll("#viewtoggle button").forEach(x => x.classList.toggle("on", x === b));
    document.body.classList.toggle("mode3d", b.dataset.mode === "3d");
    if (b.dataset.mode === "3d") { rx = ROT0.x; ry = ROT0.y; }
    applyRot(true);
  }));
  applyRot(false);
  window.__showRotateHint = showRotateHint;

  // =========================================================
  //  OVERLAYS
  // =========================================================
  function show(el) { el.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("show"))); }
  function hide(el, after) { el.classList.remove("show"); setTimeout(() => { el.hidden = true; after && after(); }, 350); }
  function closeTop() {
    if (!$("#card").hidden) return hide($("#card"));
    if (!$("#help").hidden) return hide($("#help"));
    if (!$("#zoom").hidden) return hide($("#zoom"), () => {
      if (spCtrl) { try { spCtrl.destroy(); } catch (_) {} spCtrl = null; }
      $("#zoom .zoom-page").innerHTML = ""; if (map) { map.remove(); map = null; }
    });
  }
  document.querySelectorAll(".overlay").forEach(o => o.addEventListener("click", e => {
    if (e.target === o || e.target.hasAttribute("data-close")) closeTop();
  }));
  [$("#help-book"), $("#help-intro")].forEach(b => b.addEventListener("click", e => { e.stopPropagation(); show($("#help")); }));

  // ---------- zoom ----------
  let map = null;
  function openZoom(i) {
    const zp = $("#zoom .zoom-page");
    const p = pages[i];
    zp.innerHTML = renderPage(i, "zoom", "");
    show($("#zoom"));

    zp.querySelectorAll("[data-p]").forEach(el => el.addEventListener("click", e => {
      e.stopPropagation();
      openCard(+el.dataset.p);
    }));
    const vn = zp.querySelector(".vn");
    if (vn) setupVoice(vn);
    const yt = zp.querySelector(".yt");
    if (yt) yt.addEventListener("click", () => {
      if (yt.querySelector("iframe")) return;
      yt.innerHTML = `<iframe src="https://www.youtube.com/embed/${G.youtube.id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    });
    const spe = zp.querySelector(".sp-embed");
    if (spe) initSpotify(spe);
    const bqs = zp.querySelector(".bq-scroll.scroll"), bqh = zp.querySelector(".bq-scrollhint");
    if (bqs && bqh) bqs.addEventListener("scroll", () => bqh.classList.toggle("hide", bqs.scrollTop > 20));
    const host = zp.querySelector(".leaflet-host");
    if (host) setTimeout(() => initMap(host, zp), 420);
  }

  // ---------- Spotify embed (official iFrame API) ----------
  let spApi = null, spCtrl = null;
  function loadSpotifyAPI() {
    if (spApi) return spApi;
    spApi = new Promise(res => {
      const t = setTimeout(() => res(null), 8000);
      window.onSpotifyIframeApiReady = api => { clearTimeout(t); res(api); };
      const sc = document.createElement("script");
      sc.src = "https://open.spotify.com/embed/iframe-api/v1";
      sc.async = true;
      sc.onerror = () => { clearTimeout(t); res(null); };
      document.body.appendChild(sc);
    });
    return spApi;
  }
  async function initSpotify(el) {
    const S = G.song;
    const api = await loadSpotifyAPI();
    if (!el.isConnected) return;
    if (!api) {
      el.outerHTML = `<iframe src="https://open.spotify.com/embed/track/${S.spotifyId}?utm_source=generator" width="100%" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
      return;
    }
    api.createController(el, { uri: `spotify:track:${S.spotifyId}`, width: "100%", height: 152 }, ctrl => {
      spCtrl = ctrl;
      let jumped = false;
      ctrl.addListener("playback_update", e => {
        const d = e.data || {};
        // full track (logged in): jump straight to the chorus the first time it starts
        if (!jumped && !d.isPaused && d.duration > 60000 && d.position < S.startSeconds * 1000 - 1500) {
          jumped = true;
          ctrl.seek(S.startSeconds);
        }
      });
    });
  }

  function setupVoice(vn) {
    const bars = [...vn.querySelectorAll(".vn-wave i")], time = vn.querySelector(".vn-time");
    let timer = null, t = 0;
    const TOTAL = 30;
    const tick = () => {
      t += 0.1;
      if (t >= TOTAL) { stop(); t = 0; }
      const k = Math.floor((t / TOTAL) * bars.length);
      bars.forEach((b, i) => b.classList.toggle("on", i <= k && t > 0));
      const left = Math.ceil(TOTAL - t);
      time.textContent = `0:${pad(left)}`;
    };
    const stop = () => { clearInterval(timer); timer = null; vn.classList.remove("playing"); };
    vn.addEventListener("click", e => {
      e.stopPropagation();
      if (timer) return stop();
      vn.classList.add("playing");
      timer = setInterval(tick, 100);
    });
  }

  function initMap(host, zp) {
    const hint = zp.querySelector(".mc-hint");
    if (!window.L) { host.innerHTML = window.SCRAP.miniMap(); hint && hint.classList.add("hide"); return; }
    map = L.map(host, { zoomControl: false, scrollWheelZoom: false, attributionControl: true });
    // light grey basemap (no API key needed), with OpenStreetMap as a backup
    const base = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 16, attribution: "Tiles © Esri — Esri, HERE, Garmin, © OpenStreetMap contributors",
    }).addTo(map);
    const labels = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 16, pane: "overlayPane",
    }).addTo(map);
    let fails = 0, switched = false;
    base.on("tileerror", () => {
      if (switched || ++fails < 4) return;
      switched = true;
      map.removeLayer(base); map.removeLayer(labels);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18, attribution: "© OpenStreetMap contributors",
      }).addTo(map);
    });
    const pts = [];
    G.places.forEach(pl => {
      const icon = L.divIcon({ className: "", html: `<div class="pin"><img src="${T(pl.photo)}" alt=""></div>`, iconSize: [34, 34], iconAnchor: [17, 40] });
      L.marker([pl.lat, pl.lng], { icon }).addTo(map).on("click", () => openCard(pl.photo, pl));
      pts.push([pl.lat, pl.lng]);
    });
    map.fitBounds(pts, { padding: [24, 24] });
    zp.querySelector('[data-act="zoomin"]').addEventListener("click", e => { e.stopPropagation(); map.zoomIn(); });
    zp.querySelector('[data-act="zoomout"]').addEventListener("click", e => { e.stopPropagation(); map.zoomOut(); });
    const hideHint = () => hint && hint.classList.add("hide");
    setTimeout(hideHint, 2200);
    map.on("movestart zoomstart", hideHint);
  }

  // ---------- photo card ----------
  function openCard(n, place) {
    place = place || G.places.find(p => p.photo === n);
    const c = $("#card");
    c.querySelector("img").src = P(n);
    c.querySelector("img").style.objectPosition = `50% ${window.SCRAP.focus(n)}%`;
    c.querySelector(".pc-label").textContent = place ? place.city.toUpperCase() : `NO. ${pad(n)}`;
    c.querySelector(".pc-title").textContent = G.caption;
    c.querySelector(".pc-sub").textContent = place ? place.name : `for ${G.to}`;
    show(c);
  }

  // ---------- hearts ----------
  $("#btn-heart").addEventListener("click", e => {
    const r = e.currentTarget.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      h.setAttribute("viewBox", "0 0 100 100");
      h.innerHTML = `<use href="#s-heart"/>`;
      h.style.left = r.left + r.width / 2 - 11 + (Math.random() * 40 - 20) + "px";
      h.style.top = r.top - 10 + "px";
      h.style.setProperty("--dx", Math.random() * 160 - 60 + "px");
      h.style.setProperty("--rot", Math.random() * 60 - 30 + "deg");
      h.style.animationDelay = i * 0.06 + "s";
      h.style.fill = ["#ef6f98", "#f7a1bb", "#d9416f", "#fbc6d5"][i % 4];
      $("#hearts").appendChild(h);
      setTimeout(() => h.remove(), 3200);
    }
  });

  // ---------- download: keepsake letter card ----------
  $("#btn-download").addEventListener("click", async () => {
    try {
      const W = 1200, H = 1700;
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const c = cv.getContext("2d");
      const load = src => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
      const [bg, photo] = await Promise.all([load(TEX("marble-pink")), load(P(18))]);
      c.drawImage(bg, 0, 0, W, H);
      c.fillStyle = "#fffdf9"; c.shadowColor = "rgba(0,0,0,.2)"; c.shadowBlur = 30;
      c.fillRect(90, 90, W - 180, H - 180); c.shadowBlur = 0;
      // photo oval
      c.save(); c.beginPath(); c.ellipse(W / 2, 400, 200, 250, 0, 0, Math.PI * 2); c.clip();
      const sc = Math.max(400 / photo.width, 500 / photo.height);
      c.drawImage(photo, W / 2 - photo.width * sc / 2, 400 - photo.height * sc / 2, photo.width * sc, photo.height * sc);
      c.restore();
      c.strokeStyle = "#f2b7c8"; c.lineWidth = 14; c.beginPath(); c.ellipse(W / 2, 400, 207, 257, 0, 0, Math.PI * 2); c.stroke();
      c.fillStyle = "#2e2622"; c.textAlign = "center";
      c.font = "500 54px 'Cormorant Garamond', Georgia, serif";
      c.fillText(G.letter.title, W / 2, 740);
      c.font = "30px 'Cormorant Garamond', Georgia, serif";
      c.fillStyle = "#8b7d74"; c.fillText(`from ${G.from} · for ${G.to}`, W / 2, 790);
      c.textAlign = "left"; c.fillStyle = "#2e2622"; c.font = "31px 'Cormorant Garamond', Georgia, serif";
      let y = 870; const x0 = 170, maxW = W - 340, lh = 44;
      const para = (txt, style) => {
        c.font = (style || "") + " 31px 'Cormorant Garamond', Georgia, serif";
        const words = txt.split(" "); let line = "";
        words.forEach(w => { const t = line ? line + " " + w : w; if (c.measureText(t).width > maxW) { c.fillText(line, x0, y); y += lh; line = w; } else line = t; });
        if (line) { c.fillText(line, x0, y); y += lh; }
        y += 18;
      };
      para(G.letter.greeting, "600");
      G.letter.paragraphs.forEach(p => para(p));
      para(G.letter.signoff, "italic");
      const a = document.createElement("a");
      a.download = `untuk-${G.to.toLowerCase()}.png`;
      a.href = cv.toDataURL("image/png");
      a.click();
    } catch (err) {
      alert("Download butuh dibuka lewat Live Server (bukan klik dua kali file-nya).");
    }
  });

  // =========================================================
  //  LAYOUT
  // =========================================================
  function layout() {
    const vw = innerWidth, vh = innerHeight;
    const avW = vw * (vw < 700 ? 0.94 : 0.86);
    const avH = vh * (vw < 700 ? 0.5 : 0.66);
    const ph = Math.min(avH, avW / 2 / 0.72);
    const pw = ph * 0.72;
    document.documentElement.style.setProperty("--pw", pw + "px");
    document.documentElement.style.setProperty("--ph", ph + "px");
    const zh = Math.min(vh * 0.86, (vw * 0.92) / 0.72);
    document.documentElement.style.setProperty("--zh", zh + "px");
    document.documentElement.style.setProperty("--zw", zh * 0.72 + "px");
  }
  addEventListener("resize", () => { layout(); map && map.invalidateSize(); });
  layout();
  drawSpread();

  // test hooks
  window.__gift = { goTo: n => { s = n; drawSpread(); }, openZoom, openCard, openBook, lightAll: () => document.querySelectorAll(".candle").forEach(g => g.dispatchEvent(new Event("click"))) };
})();

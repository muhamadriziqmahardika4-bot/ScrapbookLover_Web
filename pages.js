/* Page layouts. Coordinates are % of the page; sizes scale with the page (cqw). */
(() => {
  const G = window.GIFT;
  const pad = n => String(n).padStart(2, "0");
  const P = n => `assets/photos/p${pad(n)}.jpg`;
  const T = n => `assets/photos/t${pad(n)}.jpg`;
  const TEX = name => `assets/textures/${name}.jpg`;

  // vertical focus point (%) for each photo so faces don't get cut
  const FOCUS = { 1: 4, 2: 28, 3: 52, 4: 36, 5: 42, 6: 42, 7: 40, 8: 50, 9: 42, 10: 50,
                  11: 40, 12: 42, 13: 42, 14: 42, 15: 38, 16: 38, 17: 45, 18: 38, 19: 45, 20: 45 };
  const focus = n => FOCUS[n] ?? 35;

  // photo with frame
  function ph(n, x, y, w, o = {}) {
    const f = o.f || "polaroid", ar = o.ar || 0.8, r = o.r || 0;
    return `<figure class="ph f-${f}" data-p="${n}" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:${ar};transform:rotate(${r}deg);${o.z ? `z-index:${o.z};` : ""}">
      <div class="fr"><img src="${P(n)}" style="object-position:50% ${focus(n)}%" alt="" loading="lazy" draggable="false"></div></figure>`;
  }
  function stk(name, x, y, w, r = 0, o = {}) {
    const ar = o.ar || 1;
    return `<svg class="stk${o.cls ? " " + o.cls : ""}" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:${ar};transform:rotate(${r}deg)${o.flip ? " scaleX(-1)" : ""};${o.z ? `z-index:${o.z};` : ""}"><use href="#s-${name}"/></svg>`;
  }
  const box = (cls, x, y, w, h, r = 0, inner = "", style = "") =>
    `<div class="${cls}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;transform:rotate(${r}deg);${style}">${inner}</div>`;

  // ---------- special blocks ----------
  function film(ns, x, y, w, h, r) {
    return `<div class="film" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;transform:rotate(${r}deg)">
      ${ns.map(n => `<div class="film-cell ph-inline" data-p="${n}"><img src="${P(n)}" style="object-position:50% ${focus(n)}%" alt="" loading="lazy" draggable="false"></div>`).join("")}
    </div>`;
  }

  function voiceNote() {
    const bars = Array.from({ length: 26 }, (_, i) => {
      const h = 25 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 3) * 8;
      return `<i style="height:${Math.min(95, h).toFixed(0)}%"></i>`;
    }).join("");
    return `<div class="vn" data-act="voice">
      <button class="vn-play" aria-label="play"><span class="tri"></span></button>
      <div class="vn-txt"><b>A note just for you</b><em>tap to listen</em></div>
      <div class="vn-wave">${bars}</div>
      <span class="vn-time">0:30</span>
    </div>`;
  }

  function ytCard(mode) {
    const id = G.youtube.id;
    return `<div class="yt" data-act="yt">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" draggable="false" onerror="this.style.display='none'">
      <div class="yt-shade"></div>
      <div class="yt-title">${G.youtube.artist} – ${G.youtube.title}</div>
      <div class="yt-btn"><span></span></div>
    </div>`;
  }

  // rough Sumatra outline (lng, lat)
  const SUMATRA = [[95.2, 5.6], [95.9, 5.6], [96.9, 5.25], [97.6, 5.1], [98.3, 4.2], [98.7, 3.8], [99.5, 3.3], [100.3, 2.6], [100.9, 2.1], [101.5, 1.7], [102.2, 1.4], [103.0, 1.0], [103.7, 0.3], [103.8, -0.6], [104.4, -1.1], [104.6, -1.8], [105.2, -2.2], [105.8, -2.8], [106.0, -3.3], [105.8, -4.2], [105.9, -5.0], [105.8, -5.8], [105.2, -5.8], [104.6, -5.9], [104.3, -5.5], [103.6, -4.9], [102.9, -4.3], [102.3, -3.9], [101.5, -3.0], [101.0, -2.4], [100.5, -1.3], [100.2, -0.7], [99.7, 0.0], [99.2, 0.6], [98.9, 1.3], [98.6, 1.8], [97.9, 2.3], [97.3, 3.0], [96.8, 3.7], [96.0, 4.3], [95.5, 4.9]];
  const BANGKA = [[105.1, -1.6], [105.9, -1.5], [106.8, -2.6], [106.6, -3.1], [105.8, -2.3], [105.2, -2.1]];
  function miniMap() {
    const X = lng => ((lng - 94.5) / 12.5) * 300, Y = lat => ((6.5 - lat) / 13) * 220;
    const poly = pts => pts.map(([a, b]) => `${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(" ");
    const pins = G.places.map(p => `<g transform="translate(${X(p.lng).toFixed(1)} ${Y(p.lat).toFixed(1)})">
        <rect x="-11" y="-24" width="22" height="22" rx="4" fill="#fff"/>
        <image href="${T(p.photo)}" x="-9" y="-22" width="18" height="18" preserveAspectRatio="xMidYMid slice" clip-path="inset(0 round 3px)"/>
        <path d="M-3 -2 L0 3 L3 -2Z" fill="#fff"/></g>`).join("");
    return `<svg class="minimap" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
      <rect width="300" height="220" fill="#d8dde0"/>
      <polygon points="${poly(SUMATRA)}" fill="#f1efe9" stroke="#c4c0b6" stroke-width="1"/>
      <polygon points="${poly(BANGKA)}" fill="#f1efe9" stroke="#c4c0b6" stroke-width="1"/>
      <text x="${X(100.4)}" y="${Y(-0.2)}" font-size="8" fill="#8a8578" font-family="sans-serif">Sumatra</text>
      ${pins}
    </svg>`;
  }
  function mapCard(mode) {
    return `<div class="mapcard">
      <div class="mc-head"><div><small>MEMORY MAP</small><b>Memory map</b></div>
        <div class="mc-btns"><button data-act="zoomout">−</button><button data-act="zoomin">+</button></div></div>
      <div class="mc-body">${mode === "zoom" ? `<div class="leaflet-host"></div><div class="mc-hint">Use two fingers to move the map</div>` : miniMap()}</div>
    </div>`;
  }
  function songCard(mode) {
    const S = G.song;
    if (mode === "zoom") return `<div class="sp-live"><div class="sp-embed"></div></div>`;
    return `<div class="sp" data-act="song">
      <div class="sp-row">
        <div class="sp-art"><svg viewBox="0 0 40 40"><defs><linearGradient id="gArt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b6cff"/><stop offset="1" stop-color="#1b2a7a"/></linearGradient></defs><rect width="40" height="40" fill="url(#gArt)"/><circle cx="14" cy="22" r="14" fill="#4f7dff"/><path d="M24 12 v12.5 a3.2 3.2 0 1 1 -2 -3 V14.5 l8 -2 v9 a3.2 3.2 0 1 1 -2 -3 V10Z" fill="#fff" opacity=".9"/></svg></div>
        <div class="sp-txt"><b>${S.title}</b><span>${S.artist}</span><em>Preview</em></div>
        <div class="sp-ctl"><span class="sp-logo"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#fff"/><path d="M6 9.5 Q12.5 7.6 18.4 10.4 M6.6 12.9 Q12 11.4 16.9 13.6 M7.3 16 Q11.6 15 15.6 16.6" stroke="#111" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg></span>
          <div class="sp-btns"><span class="sp-plus">⊕</span><span>···</span><span class="sp-play">▶</span></div></div>
      </div>
      <div class="sp-tap">Tap to load player</div>
    </div>`;
  }

  function letter(mode) {
    const L = G.letter;
    return `<div class="letter ${mode === "zoom" ? "scroll" : ""}">
      <h3>${L.title}</h3>
      <div class="fromfor"><span><small>FROM</small> ${G.from}</span><span><small>FOR</small> ${G.to}</span></div>
      <p class="greet">${L.greeting}</p>
      ${L.paragraphs.map(p => `<p>${p}</p>`).join("")}
      <p class="sign">${L.signoff}</p>
    </div>`;
  }

  // ---------- pages ----------
  const pages = [
    // 0 COVER
    {
      bg: "marble-pink", label: "Cover", cls: "cover",
      html: () => `
        <div class="dots-strip right"></div>
        ${stk("rose", -2, 2, 20, -10)}
        ${stk("fairy", 40, 0.5, 15, 12, { ar: 100 / 120 })}
        ${stk("swirl", 14, 9, 66, 0, { ar: 200 / 60 })}
        <div class="cover-title">${G.coverTitle}</div>
        ${ph(18, 22, 28, 50, { f: "oval", ar: 0.8 })}
        ${stk("lily", -4, 30, 30, -25)}
        ${stk("lily", 64, 24, 26, 30)}
        ${stk("lily", 60, 48, 18, 10)}
        ${stk("bud", 3, 50, 10, -15, { ar: 0.5 })}
        ${stk("fairy", 0, 62, 32, -6, { ar: 100 / 120 })}
        ${ph(7, 56, 70, 27, { f: "pinklace", ar: 0.95, r: 4 })}
        ${stk("butterfly", 64, 86, 14, 15)}
        ${stk("sparkle", 30, 24, 5)}${stk("sparkle", 74, 18, 4)}${stk("sparkle", 46, 86, 4)}`,
    },
    // 1 Today Dump (left)
    {
      bg: "marble-green", label: "2 · 3",
      html: () => `
        ${stk("bow", 1, 6, 13)}${stk("bow", 1, 30, 13)}${stk("bow", 1, 54, 13)}${stk("bow", 1, 78, 13)}
        ${stk("fairy", 18, -1, 13, -10, { ar: 100 / 120 })}
        <div class="pg-title" style="left:24%;top:7%">Today Dump<sup>photos</sup></div>
        ${box("paper", 22, 21, 56, 66, -1, `<div class="barcode"></div><div class="clip"></div>`)}
        ${ph(1, 28, 27, 44, { f: "polaroid", ar: 1.05, r: -2 })}
        ${ph(2, 29, 56, 44, { f: "polaroid", ar: 1.3, r: 1.5 })}
        <div class="tag" style="left:32%;top:86%">✿ CHERISH</div>
        ${stk("lily", 12, 70, 26, 15)}
        ${stk("daisy", 66, 84, 13)}
        ${stk("sparkle", 82, 12, 5)}${stk("sparkle", 86, 44, 4)}`,
    },
    // 2 Today Dump (right)
    {
      bg: "marble-green", label: "2 · 3",
      html: () => `
        ${ph(3, 18, 3, 50, { f: "scallop", ar: 1.5 })}
        ${stk("sunflower", 2, 27, 28)}
        ${stk("butterfly", 76, 3, 18, 20)}
        ${ph(4, 52, 24, 42, { f: "stamp", ar: 1.3, r: 6 })}
        ${ph(5, 26, 46, 42, { f: "stamp", ar: 1.3, r: -7 })}
        ${ph(6, 50, 70, 44, { f: "stamp", ar: 1.3, r: 4 })}
        ${stk("moon", 10, 70, 18, -20)}
        ${stk("daisy", 80, 52, 12)}
        ${stk("sparkle", 14, 60, 5)}${stk("sparkle", 46, 92, 4)}`,
    },
    // 3 spread B left
    {
      bg: "marble-green", label: "4 · 5",
      html: () => `
        ${box("stripes", 6, 7, 34, 22, -5)}
        ${stk("sunflower", -2, 2, 24)}
        ${ph(11, 42, 5, 30, { f: "round", ar: 1 })}
        ${stk("bow", 72, 4, 16, 10)}
        ${film([8, 9, 10], 10, 32, 34, 62, -3)}
        ${ph(12, 52, 40, 40, { f: "polaroid", ar: 0.78, r: 5 })}
        ${stk("lily", 58, 78, 26, -12)}
        ${stk("butterfly", 40, 30, 13, -15)}
        ${stk("sparkle", 88, 30, 5)}`,
    },
    // 4 spread B right
    {
      bg: "marble-green", label: "4 · 5",
      html: () => `
        ${ph(13, 10, 6, 38, { f: "lace", ar: 0.8, r: -3 })}
        ${ph(14, 54, 4, 36, { f: "lace", ar: 0.8, r: 4 })}
        ${ph(15, 26, 50, 40, { f: "lace", ar: 0.82, r: 2 })}
        ${ph(16, 70, 70, 26, { f: "polaroid", ar: 0.9, r: -6 })}
        ${stk("lily", 66, 42, 30, 20)}
        ${stk("lily", -4, 56, 26, -10)}
        ${stk("butterfly", 46, 38, 14, -10)}
        ${stk("butterfly", 6, 88, 12, 20)}
        ${stk("rose", 40, 86, 14)}
        ${stk("sparkle", 48, 2, 5)}`,
    },
    // 5 spread C left
    {
      bg: "marble-green", label: "6 · 7",
      html: () => `
        ${stk("bow", 40, 1, 16)}
        ${ph(17, 6, 8, 36, { f: "pinkframe", ar: 0.85, r: -3 })}
        ${ph(19, 54, 9, 36, { f: "pinkframe", ar: 0.85, r: 3 })}
        ${ph(20, 8, 50, 38, { f: "pinkframe", ar: 0.85, r: 2 })}
        ${ph(5, 54, 52, 36, { f: "pinkframe", ar: 0.85, r: -2 })}
        ${stk("butterfly", 40, 42, 16, 10)}
        ${stk("lily", 64, 82, 24, 10)}
        ${stk("daisy", 2, 88, 12)}
        ${stk("leaf", 30, 86, 20, 0)}
        ${stk("sparkle", 92, 46, 5)}`,
    },
    // 6 spread C right
    {
      bg: "marble-green", label: "6 · 7",
      html: () => `
        ${stk("fairy", 0, 4, 28, -10, { ar: 100 / 120 })}
        ${ph(12, 30, 16, 54, { f: "ornate", ar: 0.78 })}
        ${stk("lily", 68, 4, 30, 20)}
        ${stk("rose", 74, 60, 18, 0)}
        ${ph(3, 4, 56, 30, { f: "pinkframe", ar: 0.8, r: -5 })}
        ${ph(9, 64, 70, 30, { f: "polaroid", ar: 0.85, r: 6 })}
        ${stk("butterfly", 44, 4, 12, 10)}
        ${stk("daisy", 38, 86, 14)}
        ${stk("sparkle", 26, 12, 5)}`,
    },
    // 7 spread D left (pink)
    {
      bg: "marble-pink", label: "8 · 9",
      html: () => `
        <div class="greenstrip"></div>
        ${stk("butterfly", 1, 8, 13, -10)}${stk("butterfly", 1, 70, 13, 10)}
        ${ph(1, 20, 5, 32, { f: "pinkframe", ar: 0.82, r: -2 })}
        ${ph(6, 21, 37, 32, { f: "pinkframe", ar: 0.82, r: 2 })}
        ${ph(11, 20, 69, 32, { f: "pinkframe", ar: 0.82, r: -1 })}
        ${ph(13, 60, 10, 32, { f: "pinkframe", ar: 0.82, r: 3 })}
        ${ph(19, 60, 46, 32, { f: "pinkframe", ar: 0.82, r: -3 })}
        ${stk("lily", 54, 76, 30, 15)}
        ${stk("sunflower", 46, 30, 16)}`,
    },
    // 8 spread D right (pink)
    {
      bg: "marble-pink", label: "8 · 9",
      html: () => `
        ${ph(2, 8, 5, 36, { f: "stamp", ar: 0.82, r: -3 })}
        ${ph(8, 54, 8, 36, { f: "stamp", ar: 0.82, r: 4 })}
        ${ph(14, 10, 44, 36, { f: "stamp", ar: 0.82, r: 3 })}
        ${ph(17, 56, 47, 34, { f: "stamp", ar: 0.82, r: -4 })}
        ${stk("sunflower", 38, 34, 22)}
        ${ph(20, 30, 74, 30, { f: "stamp", ar: 1.1, r: 2 })}
        ${stk("lily", 68, 76, 30, 20)}
        ${stk("lily", -6, 78, 26, -20)}
        ${stk("butterfly", 82, 2, 14, 20)}`,
    },
    // 9 a little magic (lemon)
    {
      bg: "marble-lemon", label: "10 · 11",
      html: () => `
        ${box("magicframe", 10, 8, 80, 70, 0, `<div class="magic-title">a little magic</div>`)}
        ${ph(18, 18, 22, 30, { f: "polaroid", ar: 0.85, r: -4 })}
        ${ph(16, 52, 20, 30, { f: "polaroid", ar: 0.85, r: 5 })}
        ${ph(10, 22, 50, 54, { f: "polaroid", ar: 1.35, r: 1 })}
        ${stk("mushroom", 4, 74, 22)}
        ${stk("cupcake", 76, 36, 16)}
        ${stk("butterfly", 50, 78, 20, -12)}
        ${stk("butterfly", 74, 4, 12, 15)}
        ${stk("fairy", -2, 40, 18, -6, { ar: 100 / 120 })}
        ${stk("leaf", 70, 72, 24, 10)}
        ${stk("rose", 2, 2, 16)}`,
    },
    // 10 letter
    {
      bg: "marble-cream", label: "10 · 11", cls: "letterpage",
      html: mode => `
        <div class="pinkedge"></div>
        ${letter(mode)}
        ${stk("bouquet", 74, 78, 16, 8, { ar: 200 / 300 })}`,
    },
    // 11 Little pieces of us
    {
      bg: "marble-pink", label: "12 · 13", cls: "pieces",
      html: mode => `
        <div class="pieces-inner">
          <h2>Little pieces of us</h2>
          ${voiceNote()}
          ${ytCard(mode)}
          ${mapCard(mode)}
        </div>
        ${stk("leaf", 74, 86, 22, -10)}
        ${stk("sparkle", 6, 4, 4)}${stk("sparkle", 90, 50, 4)}`,
    },
    // 12 one more thing
    {
      bg: "marble-cream", label: "12 · 13", cls: "onemore",
      html: () => `
        ${stk("leaf", -4, 2, 30, 20)}
        ${ph(7, 14, 12, 40, { f: "polaroid", ar: 0.82, r: -5 })}
        ${ph(15, 48, 30, 40, { f: "polaroid", ar: 0.82, r: 6 })}
        ${stk("lily", 6, 56, 26, -15)}
        ${stk("butterfly", 70, 8, 14, 15)}
        <div class="onemore-txt">one more thing,<br>turn the page ✿</div>
        ${stk("bud", 80, 66, 10, 12, { ar: 0.5 })}
        ${stk("sparkle", 40, 6, 4)}${stk("sparkle", 88, 46, 4)}`,
    },
    // 13 bouquet panel (dark, scrollable like the video)
    {
      bg: null, label: "14 · 15", cls: "bqpanel",
      html: mode => `
        <div class="bq-scroll ${mode === "zoom" ? "scroll" : ""}">
          <div class="bq-col">
            <div class="bq-hero">
              <div class="bq-title">${G.to}'s bouquet<small>FROM ${G.from.toUpperCase()}</small></div>
              <img class="bq" src="assets/bouquet.png" alt="bouquet" draggable="false">
              <div class="bq-hearts">${Array.from({ length: 7 }, (_, i) => `<svg style="left:${20 + i * 10}%;animation-delay:${(i * 0.9) % 6}s"><use href="#s-heart"/></svg>`).join("")}</div>
            </div>
            ${songCard(mode)}
            ${mapCard(mode)}
            ${voiceNote()}
            <div class="bq-end">with love, ${G.from} ♡</div>
          </div>
        </div>
        ${mode === "zoom" ? `<div class="bq-scrollhint">scroll ↓</div>` : ""}`,
    },
    // 14 blank inside back cover
    { bg: "paper", label: "14 · 15", cls: "blankpage", html: () => `` },
    // 15 back cover
    {
      bg: "marble-pink", label: "Back", cls: "backcover",
      html: () => `
        <div class="dots-strip left"></div>
        ${stk("swirl", 22, 40, 60, 0, { ar: 200 / 60 })}
        <div class="back-txt">for ${G.to}, always.<small>— ${G.from}</small></div>
        ${stk("lily", 30, 64, 20, -10)}${stk("lily", 50, 66, 18, 20)}
        ${stk("butterfly", 64, 20, 12, 10)}`,
    },
  ];

  window.SCRAP = { pages, TEX, P, T, miniMap, focus };
})();

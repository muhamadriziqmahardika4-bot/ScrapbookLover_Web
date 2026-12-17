/* Hand-drawn SVG stickers used across the scrapbook */
(() => {
  const petals = (n, d, fill, stroke, rot0 = 0, extra = "") =>
    Array.from({ length: n }, (_, k) =>
      `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width=".7" transform="rotate(${rot0 + (360 / n) * k})" ${extra}/>`).join("");

  const lily = `
  <symbol id="s-lily" viewBox="0 0 100 100">
    <defs>
      <radialGradient id="gLilyA" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="46">
        <stop offset="0" stop-color="#c83466"/><stop offset=".45" stop-color="#ee8db0"/><stop offset="1" stop-color="#fff0f5"/>
      </radialGradient>
      <radialGradient id="gLilyB" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="44">
        <stop offset="0" stop-color="#b52b5c"/><stop offset=".5" stop-color="#f4a3c0"/><stop offset="1" stop-color="#fde7ef"/>
      </radialGradient>
    </defs>
    <g transform="translate(50 50)">
      ${petals(3, "M0 0 C12 -12 13 -33 0 -47 C-13 -33 -12 -12 0 0Z", "url(#gLilyB)", "#e07a9e", 30)}
      ${petals(3, "M0 0 C10 -13 11 -34 0 -48 C-11 -34 -10 -13 0 0Z", "url(#gLilyA)", "#d96a92", 0)}
      ${Array.from({ length: 6 }, (_, k) => `<g transform="rotate(${k * 60})"><path d="M0 -3 L0 -36" stroke="#b02a5a" stroke-width="1" opacity=".55"/><circle cx="2.5" cy="-13" r="1.1" fill="#9c1f4a"/><circle cx="-2" cy="-18" r=".9" fill="#9c1f4a"/><circle cx="1.8" cy="-23" r=".8" fill="#9c1f4a"/></g>`).join("")}
      ${Array.from({ length: 6 }, (_, k) => `<g transform="rotate(${k * 60 + 15})"><path d="M0 0 Q2 -12 0 -22" stroke="#9fae5a" stroke-width="1.1" fill="none"/><ellipse cx="0" cy="-23" rx="1.6" ry="3.2" fill="#a84a22"/></g>`).join("")}
      <circle r="3" fill="#d7e39a"/>
    </g>
  </symbol>`;

  const lilyBud = `
  <symbol id="s-bud" viewBox="0 0 60 120">
    <path d="M30 118 Q28 80 30 52" stroke="#6f9a4e" stroke-width="3" fill="none"/>
    <path d="M30 70 Q14 62 8 44 Q22 48 30 64" fill="#86b25c"/>
    <path d="M30 54 C18 40 20 14 30 2 C40 14 42 40 30 54Z" fill="#f0a3bd" stroke="#d6799a" stroke-width=".8"/>
    <path d="M30 52 C26 36 27 18 30 6" stroke="#fff3f7" stroke-width="1.4" fill="none" opacity=".8"/>
  </symbol>`;

  const sunflower = `
  <symbol id="s-sunflower" viewBox="0 0 100 100">
    <g transform="translate(50 50)">
      ${petals(18, "M0 -14 C6 -24 5 -40 0 -46 C-5 -40 -6 -24 0 -14Z", "#f6c840", "#dea21b", 10)}
      ${petals(18, "M0 -14 C5 -22 4 -36 0 -42 C-4 -36 -5 -22 0 -14Z", "#ffd95a", "#e8b030", 0)}
      <circle r="17" fill="#6b3f1d"/>
      <circle r="13" fill="#7d4c23"/>
      ${Array.from({ length: 40 }, (_, i) => { const a = i * 2.39996, r = Math.sqrt(i) * 2.2; return `<circle cx="${(Math.cos(a) * r).toFixed(2)}" cy="${(Math.sin(a) * r).toFixed(2)}" r=".9" fill="#3d2410"/>`; }).join("")}
    </g>
  </symbol>`;

  const daisy = `
  <symbol id="s-daisy" viewBox="0 0 100 100">
    <g transform="translate(50 50)">
      ${petals(14, "M0 -8 C7 -18 6 -38 0 -44 C-6 -38 -7 -18 0 -8Z", "#fffdf7", "#e3d9c6", 0)}
      <circle r="10" fill="#f4c542"/><circle r="6" fill="#e9a92b" opacity=".6"/>
    </g>
  </symbol>`;

  const rose = `
  <symbol id="s-rose" viewBox="0 0 100 100">
    <path d="M50 60 Q20 70 10 92 Q34 88 48 66Z" fill="#7aa55a"/>
    <path d="M54 60 Q84 66 94 88 Q70 86 56 66Z" fill="#6c974f"/>
    <circle cx="50" cy="48" r="32" fill="#f29bb5"/>
    <path d="M22 50 Q30 22 54 20 Q78 24 80 48 Q74 70 50 78 Q28 72 22 50Z" fill="#f6b3c7"/>
    <path d="M32 48 Q38 30 54 30 Q70 34 70 50 Q64 64 50 66 Q36 62 32 48Z" fill="#f08cab"/>
    <path d="M40 48 Q44 38 54 38 Q62 42 62 50 Q58 58 50 58 Q42 56 40 48Z" fill="#e36d94"/>
    <path d="M46 48 Q50 42 55 45 Q57 51 51 53" stroke="#b9426a" stroke-width="1.6" fill="none"/>
    <path d="M30 40 Q40 26 56 26" stroke="#fde3eb" stroke-width="1.5" fill="none" opacity=".8"/>
  </symbol>`;

  const butterfly = `
  <symbol id="s-butterfly" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="gBfly" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f7c1d6"/><stop offset=".6" stop-color="#e9a6dc"/><stop offset="1" stop-color="#c7a6ee"/>
      </linearGradient>
    </defs>
    <g id="bwing">
      <path d="M50 48 C34 14 6 14 8 36 C10 52 32 56 50 52Z" fill="url(#gBfly)" stroke="#b87aa8" stroke-width="1"/>
      <path d="M50 54 C36 60 18 78 28 88 C38 94 47 74 50 58Z" fill="url(#gBfly)" stroke="#b87aa8" stroke-width="1"/>
      <circle cx="22" cy="32" r="3.2" fill="#fff" opacity=".85"/><circle cx="30" cy="42" r="2" fill="#fff" opacity=".8"/>
      <circle cx="34" cy="76" r="2.2" fill="#fff" opacity=".8"/>
      <path d="M48 47 C38 30 22 24 14 30" stroke="#a46a96" stroke-width=".8" fill="none" opacity=".6"/>
    </g>
    <use href="#bwing" transform="translate(100 0) scale(-1 1)"/>
    <ellipse cx="50" cy="54" rx="2.6" ry="16" fill="#6e4a5c"/>
    <path d="M49 40 Q44 28 38 24 M51 40 Q56 28 62 24" stroke="#6e4a5c" stroke-width="1.2" fill="none"/>
  </symbol>`;

  const bow = `
  <symbol id="s-bow" viewBox="0 0 100 100">
    <path d="M47 50 L32 90 L40 84 L44 94 L52 54Z" fill="#f2a2bb" stroke="#d57594" stroke-width="1"/>
    <path d="M53 50 L68 90 L60 84 L56 94 L48 54Z" fill="#f2a2bb" stroke="#d57594" stroke-width="1"/>
    <path d="M50 50 C34 26 8 28 12 48 C16 68 38 62 50 50Z" fill="#f7b6c9" stroke="#d57594" stroke-width="1.2"/>
    <path d="M50 50 C66 26 92 28 88 48 C84 68 62 62 50 50Z" fill="#f7b6c9" stroke="#d57594" stroke-width="1.2"/>
    <path d="M44 48 C32 38 20 40 20 47" stroke="#fde4ec" stroke-width="2" fill="none"/>
    <ellipse cx="50" cy="50" rx="8" ry="9" fill="#ee93ae" stroke="#d57594" stroke-width="1.2"/>
  </symbol>`;

  const moon = `
  <symbol id="s-moon" viewBox="0 0 100 100">
    <path d="M62 10 A40 40 0 1 0 62 90 A32 32 0 1 1 62 10Z" fill="#f8f0d4" stroke="#e5d6a6" stroke-width="1.5"/>
    <circle cx="36" cy="40" r="3" fill="#ebdcae"/><circle cx="30" cy="62" r="2.2" fill="#ebdcae"/>
  </symbol>`;

  const sparkle = `
  <symbol id="s-sparkle" viewBox="0 0 100 100">
    <path d="M50 4 Q55 45 96 50 Q55 55 50 96 Q45 55 4 50 Q45 45 50 4Z" fill="#fffaf0"/>
  </symbol>`;

  const mushroom = `
  <symbol id="s-mushroom" viewBox="0 0 100 100">
    <path d="M38 52 Q34 84 40 92 L60 92 Q66 84 62 52Z" fill="#fbf2e3" stroke="#e1d0b4" stroke-width="1"/>
    <path d="M8 56 Q14 10 50 8 Q86 10 92 56 Q50 66 8 56Z" fill="#ee7f9c" stroke="#cf5c7c" stroke-width="1.2"/>
    <circle cx="30" cy="34" r="6" fill="#fff6f8"/><circle cx="54" cy="22" r="5" fill="#fff6f8"/><circle cx="72" cy="40" r="6.5" fill="#fff6f8"/><circle cx="46" cy="44" r="4" fill="#fff6f8"/><circle cx="18" cy="50" r="3" fill="#fff6f8"/>
    <path d="M14 92 Q50 84 86 92" stroke="#86b25c" stroke-width="5" fill="none" stroke-linecap="round"/>
  </symbol>`;

  const cupcake = `
  <symbol id="s-cupcake" viewBox="0 0 100 100">
    <path d="M24 56 L32 94 L68 94 L76 56Z" fill="#f6d9a8" stroke="#d8b47a" stroke-width="1"/>
    ${[30, 38, 46, 54, 62, 70].map(x => `<path d="M${x} 56 L${x + 2 - (x - 50) * 0.12} 94" stroke="#e5c28a" stroke-width="1.4"/>`).join("")}
    <path d="M20 58 Q16 44 30 42 Q30 28 46 30 Q52 18 64 28 Q80 28 76 42 Q86 48 80 58Z" fill="#f8c3d4" stroke="#e297b2" stroke-width="1.2"/>
    <circle cx="52" cy="18" r="7" fill="#e2405c"/><path d="M52 11 Q56 4 62 4" stroke="#6f9a4e" stroke-width="1.6" fill="none"/>
    <circle cx="36" cy="46" r="1.5" fill="#fff"/><circle cx="58" cy="40" r="1.5" fill="#9ed0f0"/><circle cx="68" cy="50" r="1.5" fill="#ffe27a"/><circle cx="46" cy="52" r="1.5" fill="#b6e39a"/>
  </symbol>`;

  const fairy = `
  <symbol id="s-fairy" viewBox="0 0 100 120">
    <defs>
      <linearGradient id="gWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9f6ff" stop-opacity=".95"/><stop offset="1" stop-color="#f7c6e2" stop-opacity=".75"/></linearGradient>
      <linearGradient id="gDress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a9c3"/><stop offset="1" stop-color="#ec7fa4"/></linearGradient>
    </defs>
    <path d="M50 46 C30 10 4 14 10 36 C14 50 36 52 50 50Z" fill="url(#gWing)" stroke="#d6a7cf" stroke-width="1"/>
    <path d="M50 46 C70 10 96 14 90 36 C86 50 64 52 50 50Z" fill="url(#gWing)" stroke="#d6a7cf" stroke-width="1"/>
    <path d="M50 52 C36 58 22 74 30 80 C38 84 46 66 50 56Z" fill="url(#gWing)" stroke="#d6a7cf" stroke-width="1"/>
    <path d="M50 52 C64 58 78 74 70 80 C62 84 54 66 50 56Z" fill="url(#gWing)" stroke="#d6a7cf" stroke-width="1"/>
    <path d="M44 100 L40 116 M56 100 L60 116" stroke="#f3cdb7" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M50 44 L30 102 Q50 108 70 102Z" fill="url(#gDress)" stroke="#d76b92" stroke-width="1"/>
    <path d="M34 98 Q42 94 50 99 Q58 94 66 98" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>
    <path d="M45 52 Q34 60 28 50 M55 52 Q66 60 72 44" stroke="#f3cdb7" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M72 44 L80 28" stroke="#c9a24a" stroke-width="1.4"/>
    <path d="M80 22 l1.6 4 4 .4 -3 2.6 1 4 -3.6 -2.2 -3.6 2.2 1 -4 -3 -2.6 4 -.4Z" fill="#ffe27a"/>
    <circle cx="50" cy="34" r="10" fill="#f6d6c3"/>
    <path d="M39 36 Q36 18 50 20 Q65 18 61 36 Q60 26 50 26 Q41 26 39 36Z" fill="#7a4a32"/>
    <path d="M39 34 Q34 50 40 56 M61 34 Q66 50 60 56" stroke="#7a4a32" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="46" cy="35" r="1.1" fill="#4a2e22"/><circle cx="54" cy="35" r="1.1" fill="#4a2e22"/>
    <path d="M47 40 Q50 42 53 40" stroke="#c55e72" stroke-width="1" fill="none"/>
    <circle cx="44" cy="38" r="1.8" fill="#f5a7b6" opacity=".6"/><circle cx="56" cy="38" r="1.8" fill="#f5a7b6" opacity=".6"/>
    <path d="M42 22 Q50 16 58 22" stroke="#ffd36e" stroke-width="2" fill="none"/>
  </symbol>`;

  const leaf = `
  <symbol id="s-leaf" viewBox="0 0 100 100">
    <path d="M10 92 Q50 60 90 8" stroke="#6f9a4e" stroke-width="2.4" fill="none"/>
    ${[[24, 80, -30], [38, 68, 30], [50, 56, -35], [62, 42, 28], [74, 28, -32], [84, 16, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="4.5" fill="#86b25c" stroke="#5f8a40" stroke-width=".6" transform="rotate(${r} ${x} ${y})"/>`).join("")}
  </symbol>`;

  const swirl = `
  <symbol id="s-swirl" viewBox="0 0 200 60">
    <g fill="none" stroke="#d3ad5b" stroke-width="3.2" stroke-linecap="round">
      <path d="M100 40 C80 40 70 14 50 18 C32 22 34 44 50 42 C60 40 58 30 52 30"/>
      <path d="M100 40 C120 40 130 14 150 18 C168 22 166 44 150 42 C140 40 142 30 148 30"/>
      <path d="M50 18 C30 6 12 14 8 30"/><path d="M150 18 C170 6 188 14 192 30"/>
      <path d="M100 40 L100 54"/>
    </g>
    <g fill="#f4d58a"><circle cx="100" cy="36" r="5"/><circle cx="8" cy="30" r="3"/><circle cx="192" cy="30" r="3"/></g>
  </symbol>`;

  const heart = `
  <symbol id="s-heart" viewBox="0 0 100 100">
    <path d="M50 88 C20 66 6 50 6 32 C6 18 18 8 31 8 C40 8 46 13 50 20 C54 13 60 8 69 8 C82 8 94 18 94 32 C94 50 80 66 50 88Z"/>
  </symbol>`;

  // bouquet (slim, wrapped in pink paper with twine)
  const garden = (x, y, r, base, mid, dark, rot = 0) => `
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${r / 20})">
      <circle r="20" fill="${dark}"/>
      ${[0, 1, 2, 3, 4].map(k => `<ellipse rx="${19 - k * 3.2}" ry="${16 - k * 2.9}" transform="rotate(${k * 41})" fill="${k % 2 ? mid : base}" stroke="${dark}" stroke-width=".9" stroke-opacity=".55"/>`).join("")}
      <path d="M-3 -1 Q0 -5 3.5 -1.5 Q4 3 -0.5 3.4 Q-3.5 2 -2 -0.4" stroke="${dark}" stroke-width="1.3" fill="none"/>
      <path d="M-14 -6 Q-8 -15 4 -15" stroke="#fff" stroke-width="1.4" fill="none" opacity=".45"/>
    </g>`;
  const hydrangea = (cx, cy, rr) => Array.from({ length: 34 }, (_, i) => {
    const a = i * 2.39996, d = Math.sqrt(i / 34) * rr;
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.85;
    const c = ["#9d82d6", "#b9a0ea", "#8466c6", "#c7b3f0"][i % 4];
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 37) % 90})">
      ${[0, 1, 2, 3].map(k => `<ellipse cx="0" cy="-2.3" rx="1.9" ry="2.5" fill="${c}" stroke="#6b4fa8" stroke-width=".3" transform="rotate(${k * 90})"/>`).join("")}
      <circle r=".8" fill="#f3e9ff"/></g>`;
  }).join("");
  const lavender = (x, y, len, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">
      <path d="M0 0 L0 ${len}" stroke="#7a9a5a" stroke-width="1.1"/>
      ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${i % 2 ? 1.6 : -1.6}" cy="${i * 3}" rx="1.6" ry="2.3" fill="${i % 3 ? "#a98bd8" : "#8c6cc4"}"/>`).join("")}</g>`;
  const bouquet = `
  <symbol id="s-bouquet" viewBox="0 0 200 360">
    <defs>
      <linearGradient id="gWrapB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9b4c1"/><stop offset=".5" stop-color="#f7d5de"/><stop offset="1" stop-color="#dfa1b2"/></linearGradient>
      <linearGradient id="gWrapF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f1c3cf"/><stop offset=".45" stop-color="#fbe2e8"/><stop offset="1" stop-color="#e3a9b8"/></linearGradient>
      <linearGradient id="gTulip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#efe6cf"/></linearGradient>
    </defs>
    <!-- back wrap -->
    <path d="M56 116 Q70 92 100 98 Q130 92 146 116 L104 344 L96 344Z" fill="url(#gWrapB)" stroke="#d394a7" stroke-width="1"/>
    <!-- leaves -->
    <path d="M70 120 Q48 110 42 90 Q62 96 76 112Z" fill="#5f8a44"/>
    <path d="M132 118 Q156 106 160 86 Q140 94 126 110Z" fill="#6c974f"/>
    <path d="M84 70 Q70 52 72 34 Q86 48 90 66Z" fill="#6f9a52"/>
    ${lavender(70, 30, 34, -14)}${lavender(132, 40, 30, 16)}${lavender(78, 46, 28, -26)}
    <!-- white tulip -->
    <path d="M100 76 L100 46" stroke="#6f9a52" stroke-width="2"/>
    <path d="M100 50 C88 46 86 22 96 12 C99 20 101 20 104 12 C114 22 112 46 100 50Z" fill="url(#gTulip)" stroke="#d8ccb0" stroke-width=".8"/>
    <path d="M100 50 C95 40 96 26 100 18" stroke="#e2d6bb" stroke-width="1" fill="none"/>
    ${hydrangea(124, 84, 20)}
    ${garden(84, 92, 19, "#f4a6bc", "#f7c0cf", "#c45b7d", 10)}
    ${garden(108, 66, 16, "#f6b3c4", "#fbd0dc", "#cf6c8b", -20)}
    ${garden(76, 120, 15, "#f9c3a8", "#fcd9c5", "#d98868", 30)}
    ${garden(118, 116, 17, "#ee8faa", "#f5b0c3", "#b84d72", -5)}
    ${garden(98, 104, 14, "#fbd3dd", "#fde6ec", "#d98aa2", 45)}
    ${Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, r = 30 + (i % 4) * 9; return `<circle cx="${(100 + Math.cos(a) * r).toFixed(1)}" cy="${(88 + Math.sin(a) * r * 0.7).toFixed(1)}" r="${1.6 + (i % 2)}" fill="#fffaf4"/>`; }).join("")}
    <!-- front wrap -->
    <path d="M62 128 Q100 146 140 126 L106 344 L94 344Z" fill="url(#gWrapF)" stroke="#d394a7" stroke-width="1"/>
    <path d="M62 128 Q78 150 84 196 L94 344" fill="none" stroke="#e7b0c0" stroke-width="1"/>
    <path d="M140 126 Q118 160 114 210" fill="none" stroke="#e7b0c0" stroke-width="1"/>
    <path d="M62 128 Q72 132 86 136 L80 150Z" fill="#f9dbe3" opacity=".8"/>
    <!-- twine bow -->
    <g stroke="#a07850" stroke-width="2" fill="none" stroke-linecap="round">
      <path d="M86 236 Q100 242 114 236"/>
      <path d="M100 238 C88 224 76 230 82 240 C86 246 96 242 100 238Z"/>
      <path d="M100 238 C112 224 124 230 118 240 C114 246 104 242 100 238Z"/>
      <path d="M99 240 Q94 256 90 266 M101 240 Q106 256 112 268"/>
    </g>
    <circle cx="100" cy="238" r="2.6" fill="#a07850"/>
  </symbol>`;

  // ballerina for intro
  const ballerina = `
  <symbol id="s-ballerina" viewBox="-30 -100 60 104" overflow="visible">
    <g fill="url(#gGold)" stroke="url(#gGold)" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="0" cy="-80" r="5.6" stroke="none"/>
      <circle cx="2.5" cy="-86.5" r="3" stroke="none"/>
      <path d="M-1.5 -74.5 L1.5 -74.5 L1.4 -71 L-1.4 -71Z" stroke="none"/>
      <path d="M-4.6 -70.5 Q0 -72.5 4.6 -70.5 L3.2 -53 L-3.2 -53Z" stroke="none"/>
      <path d="M-4 -69 Q-17 -80 -7 -95" fill="none" stroke-width="2.3"/>
      <path d="M4 -69 Q17 -80 7 -95" fill="none" stroke-width="2.3"/>
      <path d="M-26 -50 Q0 -60 26 -50 Q28 -44 17 -43 Q0 -39 -17 -43 Q-28 -44 -26 -50Z" stroke="none" opacity=".92"/>
      <path d="M-22 -48 Q0 -55 22 -48" fill="none" stroke-width=".8" stroke="#fff6dc" opacity=".7"/>
      <path d="M1.2 -43 Q1.8 -20 0.4 0" fill="none" stroke-width="3"/>
      <path d="M-1.2 -43 L-12 -25 L-1 -21" fill="none" stroke-width="2.6"/>
    </g>
  </symbol>`;

  const sprite = `
  <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
    <defs>
      <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff6d8"/><stop offset=".5" stop-color="#ffd98a"/><stop offset="1" stop-color="#f0b45a"/>
      </linearGradient>
    </defs>
    ${lily}${lilyBud}${sunflower}${daisy}${rose}${butterfly}${bow}${moon}${sparkle}${mushroom}${cupcake}${fairy}${leaf}${swirl}${heart}${bouquet}${ballerina}
  </svg>`;
  document.body.insertAdjacentHTML("afterbegin", sprite);
})();

/* 語擊高塔 — 介面材質（卡框、面板花邊、銘牌），全部原創 SVG */
window.LS_SKIN = (() => {
const METAL = {
  0:["#e7c79a", "#a8794a", "#4f3319", "#c99a62"],   // 青銅：基本卡
  1:["#f4f6f8", "#aab3bd", "#454d57", "#d5dbe1"],   // 白銀：普通卡
  2:["#fff1c4", "#e0bb6c", "#74501c", "#f3d895"]    // 黃金：稀有卡
};
const TYPE = {v:["#d0483f", "#5a1512", "#2a0806"], g:["#5592bb", "#173148", "#08121b"], l:["#946ad0", "#2d1b4a", "#110a1d"], r:["#46a998", "#12352f", "#061411"]};
const uri = svg => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const noise = (id, a = .1, f = .9) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .4 0 0 0 0 .3 0 0 0 ${a} 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const metalGrad = (id, m) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".38" stop-color="${m[1]}"/><stop offset=".52" stop-color="${m[2]}"/><stop offset=".78" stop-color="${m[3]}"/><stop offset="1" stop-color="${m[1]}"/></linearGradient>`;
const curl = `<path d="M6 46 Q6 6 46 6" fill="none" stroke="url(#mt)" stroke-width="5"/><path d="M14 40 Q16 16 40 14" fill="none" stroke="url(#mt)" stroke-width="2"/><path d="M22 6 q-6 10 4 14 q8 2 6 -8" fill="none" stroke="url(#mt)" stroke-width="2.4"/><circle cx="9" cy="9" r="5.5" fill="url(#mt)"/><circle cx="9" cy="9" r="2.2" fill="#1a0f08"/>`;

/* 卡框：248×352（顯示時縮成 124×176） */
const cache = {};
function cardFrame(t, r) {
  const key = t + r; if (cache[key]) return cache[key];
  const m = METAL[r] || METAL[0], c = TYPE[t] || TYPE.v;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 352"><defs>${metalGrad("mt", m)}
   <radialGradient id="bd" cx=".5" cy=".35" r=".85"><stop offset="0" stop-color="${c[1]}"/><stop offset=".65" stop-color="${c[2]}"/><stop offset="1" stop-color="#050304"/></radialGradient>
   <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
   <linearGradient id="pc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e7cc"/><stop offset="1" stop-color="#d2bc8e"/></linearGradient>
   <radialGradient id="pv" cx=".5" cy=".45" r=".7"><stop offset=".6" stop-color="#6b4a1f" stop-opacity="0"/><stop offset="1" stop-color="#6b4a1f" stop-opacity=".45"/></radialGradient>
   <linearGradient id="ws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
   ${noise("nz", .16)}</defs>
   <rect x="2" y="2" width="244" height="348" rx="18" fill="url(#bd)"/>
   <rect x="2" y="2" width="244" height="348" rx="18" fill="#fff" filter="url(#nz)"/>
   <path d="M30 70 L124 30 L218 70 M30 290 L124 330 L218 290" stroke="${c[0]}" stroke-width="1" fill="none" opacity=".25"/>
   <rect x="5" y="5" width="238" height="342" rx="15" fill="none" stroke="#000" stroke-width="6"/>
   <rect x="6" y="6" width="236" height="340" rx="14" fill="none" stroke="url(#mt)" stroke-width="5"/>
   <rect x="9.5" y="9.5" width="229" height="333" rx="11" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1"/>
   <rect x="13" y="13" width="222" height="326" rx="9" fill="none" stroke="#000" stroke-opacity=".7" stroke-width="2"/>
   <g>${curl}</g><g transform="translate(248 0) scale(-1 1)">${curl}</g><g transform="translate(0 352) scale(1 -1)">${curl}</g><g transform="translate(248 352) scale(-1 -1)">${curl}</g>
   <rect x="18" y="50" width="212" height="128" rx="3" fill="#000"/>
   <rect x="20" y="52" width="208" height="124" fill="none" stroke="url(#mt)" stroke-width="3"/>
   <path d="M4 20 H40 V46 H4 L15 33 Z" fill="${c[2]}" stroke="url(#mt)" stroke-width="1.5"/><path d="M244 20 H208 V46 H244 L233 33 Z" fill="${c[2]}" stroke="url(#mt)" stroke-width="1.5"/>
   <path d="M28 12 H220 L234 31 L220 50 H28 L14 31 Z" fill="url(#rb)" stroke="url(#mt)" stroke-width="2.5"/>
   <path d="M30 16 H218" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><path d="M30 46 H218" stroke="#000" stroke-opacity=".45" stroke-width="2"/>
   <rect x="70" y="174" width="108" height="24" rx="4" fill="#120c0a" stroke="url(#mt)" stroke-width="2"/>
   <path d="M20 204 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V330 q-8 4 -16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 Z" fill="url(#pc)" stroke="#5a4127" stroke-width="1.2"/>
   <rect x="20" y="202" width="208" height="130" fill="url(#pv)"/>
   <rect x="20" y="202" width="208" height="130" fill="#fff" filter="url(#nz)" opacity=".8"/>
   <path d="M112 338 L124 330 L136 338 L124 348 Z" fill="${c[0]}" stroke="url(#mt)" stroke-width="2"/><path d="M118 337 L124 333 L128 336" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" fill="none"/>
  </svg>`;
  return (cache[key] = uri(svg));
}
/* 卡圖窗的內陰影（疊在插圖上） */
const artShade = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" preserveAspectRatio="none"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs><rect width="10" height="10" fill="url(#a)"/></svg>`);

/* 面板花邊（border-image 用，120×120，切 40） */
function frame(metal = 2) {
  const m = METAL[metal];
  const corner = `<path d="M4 40 V14 Q4 4 14 4 H40" fill="none" stroke="url(#mt)" stroke-width="4"/><path d="M11 40 V18 Q11 11 18 11 H40" fill="none" stroke="url(#mt)" stroke-width="1.5"/><path d="M16 30 q2 -14 16 -16" fill="none" stroke="url(#mt)" stroke-width="2"/><circle cx="7" cy="7" r="5" fill="url(#mt)"/><path d="M24 24 l5 -9 l4 9 l-4 9 Z" fill="url(#mt)" transform="rotate(-45 28 24)"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs>${metalGrad("mt", m)}</defs>
   <g>${corner}</g><g transform="translate(120 0) scale(-1 1)">${corner}</g><g transform="translate(0 120) scale(1 -1)">${corner}</g><g transform="translate(120 120) scale(-1 -1)">${corner}</g>
   <path d="M40 4 H80 M40 11 H80 M40 116 H80 M40 109 H80" stroke="url(#mt)" stroke-width="2.5"/><path d="M4 40 V80 M11 40 V80 M116 40 V80 M109 40 V80" stroke="url(#mt)" stroke-width="2.5"/></svg>`;
  return uri(svg);
}
/* 能量寶珠 */
const orb = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${metalGrad("mt", METAL[2])}
  <radialGradient id="g" cx=".4" cy=".35" r=".65"><stop offset="0" stop-color="#fff2d6"/><stop offset=".25" stop-color="#ffb065"/><stop offset=".6" stop-color="#c2361f"/><stop offset="1" stop-color="#2a0505"/></radialGradient>
  <radialGradient id="h" cx=".35" cy=".25" r=".3"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <circle cx="50" cy="50" r="47" fill="#000"/><circle cx="50" cy="50" r="44" fill="url(#mt)"/><circle cx="50" cy="50" r="37" fill="#1a0806"/><circle cx="50" cy="50" r="35" fill="url(#g)"/>
  <ellipse cx="40" cy="34" rx="16" ry="10" fill="url(#h)"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${50 + Math.cos(i * Math.PI / 4) * 41}" cy="${50 + Math.sin(i * Math.PI / 4) * 41}" r="2.2" fill="#3a2410"/>`).join("")}</svg>`);
/* 卡牌費用寶石 */
const gem = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${metalGrad("mt", METAL[2])}
  <radialGradient id="g" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe3b5"/><stop offset=".35" stop-color="#ff8a3d"/><stop offset=".8" stop-color="#7d1a12"/><stop offset="1" stop-color="#2a0505"/></radialGradient></defs>
  <circle cx="32" cy="32" r="30" fill="#000"/><circle cx="32" cy="32" r="28" fill="url(#mt)"/><circle cx="32" cy="32" r="22" fill="url(#g)"/><ellipse cx="25" cy="22" rx="9" ry="5" fill="#fff" opacity=".45"/></svg>`);
const gemOff = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${metalGrad("mt", METAL[1])}</defs><circle cx="32" cy="32" r="30" fill="#000"/><circle cx="32" cy="32" r="28" fill="url(#mt)"/><circle cx="32" cy="32" r="22" fill="#2a2628"/></svg>`);
/* 分隔花飾 */
const divider = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 20"><defs>${metalGrad("mt", METAL[2])}</defs><path d="M0 10 H120 M180 10 H300" stroke="url(#mt)" stroke-width="1.5"/><path d="M150 2 L162 10 L150 18 L138 10 Z" fill="url(#mt)"/><path d="M120 10 q10 -8 18 0 M180 10 q-10 -8 -18 0" fill="none" stroke="url(#mt)" stroke-width="1.5"/><circle cx="110" cy="10" r="2.5" fill="url(#mt)"/><circle cx="190" cy="10" r="2.5" fill="url(#mt)"/></svg>`);
/* 雜訊材質 */
const grain = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${noise("n", .22, .8)}<rect width="200" height="200" fill="#fff" filter="url(#n)"/></svg>`);

return {cardFrame, artShade, frame, orb, gem, gemOff, divider, grain, METAL, TYPE};
})();

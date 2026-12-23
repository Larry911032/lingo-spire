/* 語擊高塔 — 向量美術 v2（暗色、原創） */
window.LS_ART = (() => {

/* 全頁共用的漸層與濾鏡：放在一個不顯示但仍存在的 SVG 裡，所有圖都引用它 */
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
 <linearGradient id="mGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".45" stop-color="#c59a52"/><stop offset=".55" stop-color="#8a6630"/><stop offset="1" stop-color="#d8b46c"/></linearGradient>
 <linearGradient id="mBone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4ead2"/><stop offset="1" stop-color="#a89470"/></linearGradient>
 <linearGradient id="mIron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f7680"/><stop offset=".5" stop-color="#3a3f47"/><stop offset="1" stop-color="#1c1f24"/></linearGradient>
 <radialGradient id="glowE" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".35" stop-color="#ff7a3d"/><stop offset="1" stop-color="#ff7a3d" stop-opacity="0"/></radialGradient>
 <radialGradient id="glowR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe0d6"/><stop offset=".3" stop-color="#ff3b3b"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient>
 <radialGradient id="glowT" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e2fff6"/><stop offset=".35" stop-color="#4fd6b8"/><stop offset="1" stop-color="#4fd6b8" stop-opacity="0"/></radialGradient>
 <radialGradient id="glowV" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f1e6ff"/><stop offset=".35" stop-color="#a77bff"/><stop offset="1" stop-color="#a77bff" stop-opacity="0"/></radialGradient>
 <radialGradient id="shade" cx=".5" cy=".4" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
 <linearGradient id="paperG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9c79c"/><stop offset=".6" stop-color="#9c8660"/><stop offset="1" stop-color="#4b3d29"/></linearGradient>
 <linearGradient id="clothR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8c2430"/><stop offset="1" stop-color="#2a0a10"/></linearGradient>
 <linearGradient id="mistG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2bd" stop-opacity=".9"/><stop offset="1" stop-color="#9fb2bd" stop-opacity="0"/></linearGradient>
 <linearGradient id="stoneG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b665e"/><stop offset=".55" stop-color="#3a3632"/><stop offset="1" stop-color="#1b1917"/></linearGradient>
 <linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a6"/><stop offset="1" stop-color="#d6862e"/></linearGradient>
 <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe3ea" stop-opacity=".35"/><stop offset=".5" stop-color="#cfe3ea" stop-opacity=".08"/><stop offset="1" stop-color="#cfe3ea" stop-opacity=".3"/></linearGradient>
 <radialGradient id="artV" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#7a2a26"/><stop offset="1" stop-color="#1a0b0b"/></radialGradient>
 <radialGradient id="artG" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#3c5a74"/><stop offset="1" stop-color="#0b1219"/></radialGradient>
 <radialGradient id="artL" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#5a3f86"/><stop offset="1" stop-color="#120c1c"/></radialGradient>
 <radialGradient id="artR" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#2c6a60"/><stop offset="1" stop-color="#08140f"/></radialGradient>
</defs></svg>`;

const ground = (w = 130, y = 206) => `<ellipse cx="110" cy="${y}" rx="${w / 2}" ry="10" fill="#000" opacity=".55"/>`;
const eyeGlow = (x, y, r = 5, g = "glowE") => `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="url(#${g})" opacity=".8"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="#fff6e0"/>`;

const A = {
/* 蔓生便簽：一團發黃捲曲的紙張堆成的怪物 */
sticky: () => `<svg viewBox="0 0 220 220">${ground(150)}
 <path d="M38 200 Q24 150 40 110 Q48 70 84 52 Q110 40 140 50 Q180 62 188 108 Q198 150 182 200 Z" fill="#3b3122"/>
 ${[[52,190,-18],[70,150,-8],[150,150,10],[168,186,16],[110,64,2],[84,100,-12],[138,98,8],[96,168,-4],[128,170,6]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-30 -26 L28 -28 Q34 -2 30 24 L-26 28 Q-34 0 -30 -26 Z" fill="url(#paperG)"/><path d="M28 -28 Q34 -2 30 24 L22 22 Q26 -2 20 -24 Z" fill="#2c2418" opacity=".55"/><path d="M-24 -14 h40 M-24 -4 h34 M-24 6 h42" stroke="#5a4a33" stroke-width="1.6" opacity=".55"/></g>`).join("")}
 <path d="M60 118 Q110 92 160 118 Q150 150 110 152 Q70 150 60 118 Z" fill="#0d0a07"/>
 ${eyeGlow(92, 124, 5)}${eyeGlow(128, 124, 5)}
 <path d="M84 140 L92 134 L100 142 L110 134 L120 142 L128 134 L136 140" stroke="#cdb98a" stroke-width="2.4" fill="none"/>
 <path d="M40 200 q-14 8 -22 2 M182 200 q16 6 22 -2 M70 204 q-4 10 -14 12" stroke="#8a7652" stroke-width="5" stroke-linecap="round" fill="none"/>
 <path d="M84 52 Q110 40 140 50" stroke="#f2e3bd" stroke-width="3" fill="none" opacity=".6"/></svg>`,

/* 卡紙獸：鐵灰印表機外殼，碎紙利齒 */
jam: () => `<svg viewBox="0 0 220 220">${ground(170)}
 <path d="M40 182 L26 208 M70 186 L62 210 M150 186 L158 210 M180 182 L196 208" stroke="#1a1b1f" stroke-width="8" stroke-linecap="round"/>
 <path d="M28 96 L192 96 L200 184 L20 184 Z" fill="url(#mIron)"/>
 <path d="M28 96 L192 96 L196 112 L24 112 Z" fill="#7b828c" opacity=".55"/>
 <path d="M58 96 L70 34 L150 34 L162 96 Z" fill="#cbbd9a"/><path d="M70 34 L150 34 L146 52 L74 52 Z" fill="#e9dcb9"/><path d="M58 96 L70 34 L78 34 L68 96 Z" fill="#8f8163"/>
 <rect x="40" y="118" width="140" height="40" rx="4" fill="#09090b"/>
 <path d="M46 120 L56 146 L64 120 L74 150 L82 120 L92 146 L100 120 L110 152 L118 120 L128 146 L136 120 L146 150 L154 120 L164 146 L174 120 Z" fill="#e8dcc0"/>
 <path d="M48 158 L58 132 L66 158 L76 128 L84 158 L94 132 L102 158 L112 126 L120 158 L130 132 L138 158 L148 128 L156 158 L166 132 L174 158 Z" fill="#cfc2a2"/>
 <path d="M96 156 Q86 186 104 206 Q118 190 120 160 Z" fill="#e8dcc0"/><path d="M98 176 l16 2 M100 190 l12 1" stroke="#8a7d62" stroke-width="1.5"/>
 ${eyeGlow(70, 106, 4.5, "glowR")}${eyeGlow(86, 106, 3, "glowR")}${eyeGlow(150, 106, 4.5, "glowR")}
 <rect x="150" y="164" width="30" height="8" rx="2" fill="#0b0c0e"/><circle cx="160" cy="168" r="2.4" fill="#4fd6b8"/>
 <path d="M28 96 L192 96" stroke="#aeb5be" stroke-width="2" opacity=".7"/></svg>`,

/* 未讀之群：蠟封信件組成的漩渦 */
inbox: () => `<svg viewBox="0 0 220 220">${ground(110)}
 <path d="M110 200 Q60 170 70 120 Q84 70 140 70 Q190 80 176 130 Q160 176 110 200" fill="none" stroke="#2a2330" stroke-width="26" opacity=".5"/>
 ${[[44,70,-28,.7],[176,52,22,.7],[30,140,-12,.6],[190,150,18,.65],[70,34,-8,.5],[150,180,10,.6],[58,186,-20,.55]].map(([x,y,r,s])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-30" y="-20" width="60" height="40" rx="3" fill="#cdbf9e"/><path d="M-30 -20 L0 6 L30 -20" stroke="#6d5f45" stroke-width="2.5" fill="none"/><circle cx="0" cy="6" r="6" fill="#7d1a22"/></g>`).join("")}
 <g transform="translate(110 118)"><rect x="-58" y="-40" width="116" height="80" rx="4" fill="#d8caa6"/><path d="M-58 40 L-14 4 M58 40 L14 4" stroke="#8f8163" stroke-width="2.5"/><path d="M-58 -40 L0 12 L58 -40 Z" fill="#b9a982"/><path d="M-58 -40 L0 12 L58 -40" stroke="#5a4c35" stroke-width="3" fill="none"/>
  <circle cx="0" cy="12" r="20" fill="url(#glowR)"/><circle cx="0" cy="12" r="13" fill="#7d1a22"/><circle cx="0" cy="12" r="8" fill="#b3262f"/><path d="M-4 8 L4 16 M4 8 L-4 16" stroke="#3a070c" stroke-width="2"/>
  <rect x="-58" y="-40" width="116" height="80" rx="4" fill="url(#shade)"/></g>
 <path d="M60 86 q-24 -10 -40 4 M160 86 q24 -10 40 4" stroke="#1b1720" stroke-width="10" stroke-linecap="round"/></svg>`,

/* 加班亡魂：西裝殘破的高瘦幽影 */
wraith: () => `<svg viewBox="0 0 220 220"><ellipse cx="110" cy="206" rx="60" ry="9" fill="#000" opacity=".35"/>
 <path d="M68 70 Q66 30 110 24 Q154 30 152 70 L160 150 Q150 190 110 206 Q70 190 60 150 Z" fill="url(#mistG)" opacity=".35"/>
 <path d="M72 84 Q74 50 110 46 Q146 50 148 84 L156 164 Q138 178 128 170 Q118 186 110 172 Q100 186 92 170 Q80 180 64 164 Z" fill="#1b1d26"/>
 <path d="M110 46 Q146 50 148 84 L156 164 Q138 178 128 170 Q136 110 110 46" fill="#30333f"/>
 <path d="M96 86 L110 120 L124 86" fill="#c9c2b2"/><path d="M106 96 L114 96 L116 140 L110 150 L104 140 Z" fill="#6b141c"/>
 <path d="M84 40 Q84 8 110 8 Q136 8 136 40 Q136 66 110 72 Q84 66 84 40 Z" fill="#cfd6d8"/>
 <path d="M84 40 Q84 8 110 8 Q136 8 136 40 Q130 22 110 20 Q92 24 84 40" fill="#eef3f2"/>
 <path d="M110 8 Q136 8 136 40 Q136 66 110 72 Q128 50 120 20 Z" fill="#7d8a90" opacity=".6"/>
 <path d="M88 36 Q98 32 106 40 Q98 46 88 42 Z M132 36 Q122 32 114 40 Q122 46 132 42 Z" fill="#0b0d12"/><path d="M84 30 L106 36 M136 30 L114 36" stroke="#3a4248" stroke-width="2.5"/>
 ${eyeGlow(98, 40, 2.6, "glowT")}${eyeGlow(122, 40, 2.6, "glowT")}
 <path d="M100 60 Q110 56 120 60" stroke="#0b0d12" stroke-width="3" fill="none"/>
 <path d="M148 110 Q170 120 172 140" stroke="#1b1d26" stroke-width="12" stroke-linecap="round" fill="none"/>
 <g transform="translate(162 138)"><rect x="0" y="0" width="22" height="26" rx="3" fill="#2d2a27"/><path d="M22 6 q10 0 10 8 q0 8 -10 8" stroke="#2d2a27" stroke-width="4" fill="none"/><circle cx="11" cy="-2" r="16" fill="url(#glowT)" opacity=".5"/></g>
 <path d="M64 164 Q50 190 40 200 M156 164 Q170 190 182 198" stroke="#9fb2bd" stroke-width="3" opacity=".25" fill="none"/></svg>`,

/* 會議鐘守：頭是破鐘面的鎧甲守衛 */
clock: () => `<svg viewBox="0 0 220 220">${ground(150)}
 <path d="M80 140 L70 204 L92 204 L100 146 Z M140 140 L150 204 L128 204 L120 146 Z" fill="#23252b"/>
 <path d="M62 92 Q110 74 158 92 L150 152 Q110 166 70 152 Z" fill="url(#mIron)"/>
 <path d="M62 92 Q110 74 158 92 L156 104 Q110 88 64 104 Z" fill="#8c939d" opacity=".6"/>
 <path d="M96 100 L110 150 L124 100" stroke="#b8935a" stroke-width="3" fill="none"/>
 <path d="M62 96 Q36 110 34 150 M158 96 Q182 110 184 150" stroke="#2a2d33" stroke-width="16" stroke-linecap="round" fill="none"/>
 <path d="M184 150 L196 40" stroke="url(#mGold)" stroke-width="6" stroke-linecap="round"/><path d="M196 40 l-10 12 l14 2 Z" fill="#d8b46c"/>
 <circle cx="34" cy="160" r="14" fill="url(#mGold)"/><path d="M34 150 L34 196" stroke="#8a6630" stroke-width="4"/><path d="M20 196 h28 l-14 14 Z" fill="#8a6630"/>
 <circle cx="110" cy="56" r="46" fill="url(#mGold)"/><circle cx="110" cy="56" r="38" fill="#e4d8bc"/><circle cx="110" cy="56" r="38" fill="url(#shade)"/>
 ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${(110+Math.sin(a)*30).toFixed(1)} ${(56-Math.cos(a)*30).toFixed(1)} L${(110+Math.sin(a)*35).toFixed(1)} ${(56-Math.cos(a)*35).toFixed(1)}" stroke="#2a2118" stroke-width="${i%3?1.5:3}"/>`}).join("")}
 <path d="M110 56 L110 28 M110 56 L132 66" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
 <path d="M84 36 L104 58 L94 80 M104 58 L126 52" stroke="#5a4a33" stroke-width="1.4" fill="none" opacity=".8"/>
 ${eyeGlow(96, 50, 3.5)}${eyeGlow(124, 50, 3.5)}
 <path d="M76 22 Q110 2 144 22" stroke="#f6e2a8" stroke-width="2" fill="none" opacity=".7"/></svg>`,

/* 預算石魔：鎖鏈綁住的帳簿石柱 */
golem: () => `<svg viewBox="0 0 220 220">${ground(180)}
 <rect x="40" y="168" width="48" height="38" rx="3" fill="#24221f"/><rect x="132" y="168" width="48" height="38" rx="3" fill="#24221f"/>
 ${[[44,128,132,44,"#3d2a22"],[50,84,120,46,"#273038"],[58,44,104,42,"#2f2a22"]].map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#stoneG)" opacity=".75"/><path d="M${x+6} ${y+6} h${w-12}" stroke="#d0c3a0" stroke-width="2" opacity=".35"/><rect x="${x+w-14}" y="${y+4}" width="8" height="${h-8}" fill="#c59a52" opacity=".55"/>`).join("")}
 <path d="M30 70 L190 160 M190 70 L30 160" stroke="#5c6066" stroke-width="5" stroke-dasharray="10 4" opacity=".85"/>
 <circle cx="110" cy="115" r="12" fill="url(#mIron)"/>
 <text x="80" y="112" font-family="Cinzel,serif" font-size="12" fill="#4fd6b8" opacity=".8">-312</text><text x="118" y="152" font-family="Cinzel,serif" font-size="11" fill="#4fd6b8" opacity=".7">0.00</text>
 ${eyeGlow(92, 64, 4, "glowT")}${eyeGlow(128, 64, 4, "glowT")}
 <path d="M8 96 Q4 140 26 160 L40 150 Q30 128 40 100 Z M212 96 Q216 140 194 160 L180 150 Q190 128 180 100 Z" fill="#33302c"/>
 <path d="M58 44 h104" stroke="#e6d8b4" stroke-width="2" opacity=".5"/></svg>`,

/* 截止日君王：沙漏胸腔、指針王冠的巨大斗篷身影 */
boss: () => `<svg viewBox="0 0 240 240"><ellipse cx="120" cy="226" rx="96" ry="11" fill="#000" opacity=".55"/>
 <path d="M30 226 Q22 140 60 96 Q90 64 120 62 Q150 64 180 96 Q218 140 210 226 Z" fill="url(#clothR)"/>
 <path d="M120 62 Q150 64 180 96 Q218 140 210 226 L160 226 Q176 140 120 62" fill="#14050a" opacity=".6"/>
 <path d="M60 96 Q40 70 52 40 L70 70 Z M180 96 Q200 70 188 40 L170 70 Z" fill="#3a0d16"/>
 <g transform="translate(120 140)"><path d="M-34 -50 L34 -50 Q34 -10 6 0 Q34 10 34 50 L-34 50 Q-34 10 -6 0 Q-34 -10 -34 -50 Z" fill="url(#glassG)" stroke="#d8b46c" stroke-width="2"/>
  <path d="M-26 -40 L26 -40 Q22 -18 0 -8 Q-22 -18 -26 -40 Z" fill="url(#sandG)"/><path d="M-1 -8 L1 -8 L1 30 L-1 30 Z" fill="#ffd89a"/>
  <path d="M-28 46 Q0 22 28 46 Z" fill="url(#sandG)"/><circle cx="0" cy="34" r="26" fill="url(#glowE)" opacity=".55"/>
  <rect x="-40" y="-58" width="80" height="10" rx="3" fill="url(#mGold)"/><rect x="-40" y="48" width="80" height="10" rx="3" fill="url(#mGold)"/></g>
 <path d="M92 62 Q90 30 120 24 Q150 30 148 62 Q140 84 120 88 Q100 84 92 62 Z" fill="#0d0507"/>
 ${eyeGlow(108, 56, 4.5)}${eyeGlow(132, 56, 4.5)}
 <g fill="url(#mGold)"><path d="M88 34 L84 6 L98 26 Z"/><path d="M104 26 L110 0 L116 26 Z"/><path d="M124 26 L130 0 L136 26 Z"/><path d="M142 26 L156 6 L152 34 Z"/></g>
 <path d="M86 34 Q120 20 154 34" stroke="url(#mGold)" stroke-width="5" fill="none"/>
 <path d="M30 226 Q22 140 60 96" stroke="#d9564e" stroke-width="2" fill="none" opacity=".6"/></svg>`,

/* 主角：深色大衣、識別證發著微光的肖像徽章 */
/* 碎紙機獸：上方投紙口咬著紙，下方吐出紙條觸手 */
shredder: () => `<svg viewBox="0 0 220 220">${ground(160)}
 ${[46,66,86,106,126,146,166].map((x,i)=>`<path d="M${x} 150 q${(i%2?8:-8)} 24 ${(i%2?-4:6)} 52" stroke="#d9c79c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x} 150 q${(i%2?8:-8)} 24 ${(i%2?-4:6)} 52" stroke="#8a7a58" stroke-width="2" fill="none" opacity=".6"/>`).join("")}
 <path d="M30 70 L190 70 L182 154 L38 154 Z" fill="url(#mIron)"/>
 <path d="M30 70 L190 70 L186 84 L34 84 Z" fill="#9aa1ab" opacity=".5"/>
 <rect x="50" y="56" width="120" height="16" rx="3" fill="#0a0a0c"/>
 <path d="M70 58 L78 20 L150 26 L144 60 Z" fill="url(#paperG)"/><path d="M84 32 h46 M82 42 h50" stroke="#6d5f45" stroke-width="1.6" opacity=".6"/>
 ${[56,72,88,104,120,136,152].map(x=>`<path d="M${x} 72 l8 10 l8 -10 Z" fill="#e8dcc0"/>`).join("")}
 <rect x="44" y="112" width="132" height="30" rx="4" fill="#0b0b0e"/>
 ${eyeGlow(84, 100, 5, "glowR")}${eyeGlow(136, 100, 5, "glowR")}
 <path d="M54 126 h112" stroke="#b3262f" stroke-width="3" opacity=".8"/><circle cx="168" cy="146" r="3" fill="#ff5a3c"/>
 <path d="M30 70 L190 70" stroke="#c7ced6" stroke-width="2" opacity=".6"/></svg>`,

/* 響不停電話：老式話機，聽筒像兩條手臂，電話線纏成尾巴 */
phone: () => `<svg viewBox="0 0 220 220">${ground(140)}
 <path d="M150 180 q30 -6 24 -30 q-6 -22 20 -26 q18 -2 14 -20" stroke="#1d1a20" stroke-width="6" fill="none"/>
 <path d="M150 180 q30 -6 24 -30 q-6 -22 20 -26 q18 -2 14 -20" stroke="#5a5560" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
 <path d="M50 196 L62 120 Q110 100 158 120 L170 196 Z" fill="#2a1418"/>
 <path d="M62 120 Q110 100 158 120 L162 140 Q110 122 58 140 Z" fill="#5c1d24"/>
 <circle cx="110" cy="160" r="30" fill="#e8dcc0"/><circle cx="110" cy="160" r="9" fill="#2a1418"/>
 ${Array.from({length:10},(_,i)=>{const a=-Math.PI*.85+i*Math.PI*1.7/9;return `<circle cx="${110+21*Math.cos(a)}" cy="${160+21*Math.sin(a)}" r="4.5" fill="#2a1418"/>`;}).join("")}
 <path d="M34 96 Q40 66 70 62 L150 62 Q180 66 186 96 L170 104 Q166 86 150 84 L70 84 Q54 86 50 104 Z" fill="#1d1a20"/>
 <path d="M70 62 L150 62" stroke="#6a6470" stroke-width="2"/>
 ${eyeGlow(86, 140, 4, "glowR")}${eyeGlow(134, 140, 4, "glowR")}
 <path d="M30 70 l-14 -14 M26 86 l-18 -4 M190 70 l14 -14 M194 86 l18 -4" stroke="#ffcf8a" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>`,

/* 簡報投影魔：投影機頭顱，鏡頭射出刺眼光錐 */
projector: () => `<svg viewBox="0 0 220 220">${ground(150)}
 <path d="M150 96 L218 40 L218 170 Z" fill="url(#glowE)" opacity=".55"/>
 <path d="M76 160 L60 204 M110 162 L110 206 M144 160 L160 204" stroke="#1a1b1f" stroke-width="7" stroke-linecap="round"/>
 <rect x="34" y="70" width="128" height="92" rx="12" fill="url(#mIron)"/>
 <rect x="34" y="70" width="128" height="18" rx="9" fill="#a2a9b2" opacity=".45"/>
 ${[50,62,74,86].map(x=>`<rect x="${x}" y="134" width="6" height="18" rx="2" fill="#0b0c0e"/>`).join("")}
 <circle cx="142" cy="114" r="30" fill="#0b0c0e"/><circle cx="142" cy="114" r="22" fill="#2a3440"/>
 <circle cx="142" cy="114" r="14" fill="url(#glowE)"/><circle cx="142" cy="114" r="6" fill="#fff6e0"/>
 ${eyeGlow(66, 104, 4, "glowR")}
 <rect x="104" y="58" width="30" height="14" rx="3" fill="#2a2d33"/><path d="M60 162 h80" stroke="#0b0c0e" stroke-width="3"/></svg>`,

/* 印章審核官：巨大木柄印章，底部朱紅印面 */
stamp: () => `<svg viewBox="0 0 220 220">${ground(170)}
 <path d="M44 166 L176 166 L184 196 L36 196 Z" fill="#7d1a22"/><path d="M44 166 L176 166 L178 174 L42 174 Z" fill="#b3262f"/>
 <text x="110" y="191" text-anchor="middle" font-family="serif" font-weight="900" font-size="20" fill="#f1c8b8" opacity=".85">REJECTED</text>
 <path d="M60 166 L70 112 L150 112 L160 166 Z" fill="#4a2e1c"/><path d="M70 112 L150 112 L146 124 L74 124 Z" fill="#6b4428"/>
 <path d="M92 112 Q86 70 96 50 Q110 30 124 50 Q134 70 128 112 Z" fill="#5a3a22"/>
 <ellipse cx="110" cy="44" rx="30" ry="20" fill="#3a2414"/><ellipse cx="104" cy="38" rx="12" ry="6" fill="#8a5c36" opacity=".6"/>
 ${eyeGlow(92, 140, 5, "glowR")}${eyeGlow(128, 140, 5, "glowR")}
 <path d="M94 152 Q110 160 126 152" stroke="#1a0c06" stroke-width="3" fill="none"/>
 <path d="M60 130 L30 104 L22 116 M160 130 L192 100 L200 112" stroke="#3a2414" stroke-width="10" stroke-linecap="round" fill="none"/>
 <rect x="188" y="78" width="26" height="34" rx="2" fill="url(#paperG)" transform="rotate(14 200 94)"/></svg>`,

hero: () => `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="58" fill="#15131a"/>
 <path d="M14 120 Q18 82 58 76 Q100 80 106 120 Z" fill="#2a2a33"/><path d="M58 76 Q100 80 106 120 L80 120 Q84 92 58 76" fill="#16161c"/>
 <path d="M48 80 L60 104 L70 80" fill="#d9cfb8"/><path d="M58 86 L63 86 L64 108 L60 112 L56 108 Z" fill="#7d1a22"/>
 <path d="M44 80 L54 112" stroke="#4fd6b8" stroke-width="2"/><rect x="48" y="104" width="14" height="10" rx="1.5" fill="#e8dcc4"/><circle cx="55" cy="109" r="10" fill="url(#glowT)" opacity=".5"/>
 <path d="M40 52 Q40 28 62 26 Q84 28 82 54 Q80 72 62 76 Q42 72 40 52 Z" fill="#c9a88e"/><path d="M62 26 Q84 28 82 54 Q80 72 62 76 Q76 58 70 32 Z" fill="#7d5d4a"/>
 <path d="M38 50 Q34 20 62 18 Q90 20 86 46 Q76 34 60 34 Q46 36 38 50 Z" fill="#1d1717"/>
 <path d="M50 52 h8 M68 52 h8" stroke="#1d1717" stroke-width="3" stroke-linecap="round"/><path d="M56 64 q6 2 12 0" stroke="#5a3d30" stroke-width="2" fill="none"/>
 <circle cx="60" cy="60" r="56" fill="none" stroke="url(#mGold)" stroke-width="4"/></svg>`,

/* 標題畫面：暴風雨夜裡的語擊高塔 */
tower: () => {
  const X = 470;
  let win = "";
  for (let r = 0; r < 12; r++) for (let c = 0; c < 3; c++) {
    const lit = ((r * 7 + c * 5) % 5) < 2, x = X - 26 + c * 22, y = 236 + r * 22;
    win += `${lit ? `<circle cx="${x + 3}" cy="${y + 6}" r="10" fill="url(#t_wg)"/>` : ""}<path d="M${x} ${y + 12} V${y + 3} Q${x + 3} ${y} ${x + 6} ${y + 3} V${y + 12} Z" fill="${lit ? "#ffc27a" : "#15131a"}"/>`;
  }
  let city = "";
  for (let i = 0; i < 40; i++) { const x = i * 20 + ((i * 37) % 11), h = 20 + ((i * 53) % 45); city += `<rect x="${x}" y="${500 - h}" width="16" height="${h}" fill="#0d0b10"/>`; if (i % 3) city += `<rect x="${x + 5}" y="${506 - h}" width="2" height="3" fill="#e0a060" opacity=".6"/>`; }
  const tier = (y, w) => `<rect x="${X - w / 2}" y="${y}" width="${w}" height="10" fill="#1c1920"/><path d="M${X - w / 2} ${y}h${w}" stroke="#8790ad" stroke-width="1.2" opacity=".5"/>${Array.from({length:Math.floor(w / 12)}, (_, i) => `<rect x="${X - w / 2 + i * 12}" y="${y - 6}" width="7" height="6" fill="#1c1920"/>`).join("")}`;
  return `<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice"><defs>
  <linearGradient id="t_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050408"/><stop offset=".55" stop-color="#1a0d14"/><stop offset=".85" stop-color="#3d1416"/><stop offset="1" stop-color="#5a1c16"/></linearGradient>
  <radialGradient id="t_moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3d6"/><stop offset=".6" stop-color="#e8d6b0"/><stop offset="1" stop-color="#b9a27a"/></radialGradient>
  <radialGradient id="t_halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f1dfb8" stop-opacity=".35"/><stop offset="1" stop-color="#f1dfb8" stop-opacity="0"/></radialGradient>
  <linearGradient id="t_cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d5a5a" stop-opacity=".55"/><stop offset=".25" stop-color="#2a1c22" stop-opacity=".9"/><stop offset="1" stop-color="#140c12" stop-opacity=".95"/></linearGradient>
  <linearGradient id="t_wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a6078"/><stop offset=".12" stop-color="#2c2a33"/><stop offset=".55" stop-color="#18161c"/><stop offset="1" stop-color="#08070a"/></linearGradient>
  <radialGradient id="t_wg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb066" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
  <radialGradient id="t_clock" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe0b0"/><stop offset=".45" stop-color="#ff6a2a"/><stop offset="1" stop-color="#7a1010"/></radialGradient>
  <radialGradient id="t_cg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
  <linearGradient id="t_fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a6a" stop-opacity="0"/><stop offset=".6" stop-color="#6a4a4a" stop-opacity=".35"/><stop offset="1" stop-color="#2a1416" stop-opacity=".9"/></linearGradient>
  <radialGradient id="t_vig" cx=".55" cy=".45" r=".8"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  <rect width="800" height="560" fill="url(#t_sky)"/>
  <g fill="#fff">${[[60,40],[140,90],[330,30],[620,60],[700,120],[560,24],[90,160],[760,30],[400,80]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${.8 + (i % 3) * .4}" opacity=".7"/>`).join("")}</g>
  <circle cx="250" cy="130" r="150" fill="url(#t_halo)"/><circle cx="250" cy="130" r="56" fill="url(#t_moon)"/>
  <path d="M220 108 q10 6 4 16 M262 150 q12 -2 14 10 M270 104 q6 4 2 10" stroke="#b39a74" stroke-width="3" fill="none" opacity=".5"/>
  <path d="M-20 170 Q80 120 190 150 Q260 110 360 150 Q470 120 560 160 Q680 130 820 170 L820 240 Q640 210 500 236 Q340 214 200 238 Q80 222 -20 240 Z" fill="url(#t_cl)"/>
  <path d="M-20 170 Q80 120 190 150 Q260 110 360 150" stroke="#e8d6b0" stroke-width="2" fill="none" opacity=".35"/>
  <path d="M680 40 L664 92 L676 92 L658 150" stroke="#e8e0ff" stroke-width="2" fill="none" opacity=".35"/>
  <path d="M-20 300 Q120 268 260 290 T560 284 T820 292 L820 340 L-20 340 Z" fill="#1c0f14" opacity=".85"/>
  ${city}
  <path d="M0 500 Q200 470 420 492 T800 486 V560 H0 Z" fill="#0b080b"/>
  <circle cx="${X}" cy="200" r="90" fill="url(#t_cg)"/>
  <path d="M${X} 6 L${X + 8} 120 L${X - 8} 120 Z" fill="#141217"/><path d="M${X} 6 L${X - 8} 120 L${X - 3} 120 Z" fill="#6a7088" opacity=".6"/><circle cx="${X}" cy="8" r="3" fill="#e0bb6c"/>
  ${[-46, 46].map(d => `<path d="M${X + d} 120 L${X + d + 6} 176 L${X + d - 6} 176 Z" fill="#141217"/>`).join("")}
  <path d="M${X - 40} 176 L${X + 40} 176 L${X + 44} 236 L${X - 44} 236 Z" fill="url(#t_wall)"/>
  <circle cx="${X}" cy="205" r="20" fill="#0a0809"/><circle cx="${X}" cy="205" r="16" fill="url(#t_clock)"/>
  <path d="M${X} 205 L${X} 193 M${X} 205 L${X + 9} 209" stroke="#2a0606" stroke-width="2.5" stroke-linecap="round"/>
  ${tier(170, 96)}${tier(232, 104)}
  <path d="M${X - 48} 236 L${X + 48} 236 L${X + 56} 500 L${X - 56} 500 Z" fill="url(#t_wall)"/>
  ${win}
  ${tier(330, 116)}${tier(420, 124)}
  ${[-1, 1].map(sg => `<path d="M${X + sg * 52} 300 L${X + sg * 96} 420 L${X + sg * 96} 500 L${X + sg * 60} 500 L${X + sg * 58} 330 Z" fill="${sg < 0 ? "#2a2832" : "#0c0b0e"}"/><path d="M${X + sg * 96} 420 L${X + sg * 100} 380 L${X + sg * 104} 420 Z" fill="#141217"/>`).join("")}
  <path d="M${X - 48} 236 L${X - 56} 500" stroke="#9aa3c2" stroke-width="1.5" opacity=".5"/>
  <path d="M${X - 90} 500 H${X + 90} L${X + 110} 530 H${X - 110} Z" fill="#141116"/><path d="M${X - 12} 500 V470 Q${X} 456 ${X + 12} 470 V500 Z" fill="#ff9a4a"/><circle cx="${X}" cy="486" r="30" fill="url(#t_wg)"/>
  ${[[330, 90], [352, 98], [600, 70], [620, 76]].map(([x, y]) => `<path d="M${x - 7} ${y} q4 -4 7 0 q3 -4 7 0" stroke="#050405" stroke-width="2" fill="none"/>`).join("")}
  <rect x="0" y="420" width="800" height="140" fill="url(#t_fog)"/>
  <rect width="800" height="560" fill="url(#t_vig)"/></svg>`; },

/* 戰鬥場景：月光從玫瑰窗灑進的哥德式大廳 */
hall: () => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice"><defs>
  <linearGradient id="h_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0910"/><stop offset=".7" stop-color="#1c1722"/><stop offset="1" stop-color="#241c20"/></linearGradient>
  <linearGradient id="h_gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c9e6"/><stop offset=".5" stop-color="#5d7096"/><stop offset="1" stop-color="#1e2740"/></linearGradient>
  <radialGradient id="h_moon" cx=".5" cy=".3" r=".5"><stop offset="0" stop-color="#eef3ff" stop-opacity=".55"/><stop offset="1" stop-color="#8aa0d0" stop-opacity="0"/></radialGradient>
  <linearGradient id="h_beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7d6f2" stop-opacity=".22"/><stop offset="1" stop-color="#c7d6f2" stop-opacity="0"/></linearGradient>
  <linearGradient id="h_pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c0b0e"/><stop offset=".55" stop-color="#2a2529"/><stop offset=".85" stop-color="#4b4550"/><stop offset="1" stop-color="#7d8aa6"/></linearGradient>
  <linearGradient id="h_pr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0c0b0e"/><stop offset=".55" stop-color="#2a2529"/><stop offset=".85" stop-color="#4b4550"/><stop offset="1" stop-color="#7d8aa6"/></linearGradient>
  <linearGradient id="h_fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a302b"/><stop offset=".4" stop-color="#1d1714"/><stop offset="1" stop-color="#080606"/></linearGradient>
  <radialGradient id="h_fire" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd59a" stop-opacity=".9"/><stop offset=".3" stop-color="#ff7a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="h_refl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fb4dc" stop-opacity=".28"/><stop offset="1" stop-color="#9fb4dc" stop-opacity="0"/></radialGradient>
  <linearGradient id="h_fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d9ab4" stop-opacity="0"/><stop offset=".5" stop-color="#8d9ab4" stop-opacity=".16"/><stop offset="1" stop-color="#8d9ab4" stop-opacity="0"/></linearGradient>
  <radialGradient id="h_vig" cx=".5" cy=".45" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  <rect width="400" height="260" fill="url(#h_w)"/>
  ${[18, 382].map(x => `<path d="M${x - 12} 150 V70 Q${x - 12} 46 ${x} 40 Q${x + 12} 46 ${x + 12} 70 V150 Z" fill="#2c3550" opacity=".6"/>`).join("")}
  <ellipse cx="200" cy="70" rx="120" ry="90" fill="url(#h_moon)"/>
  <path d="M146 176 V74 Q146 22 200 10 Q254 22 254 74 V176 Z" fill="url(#h_gl)"/>
  <circle cx="200" cy="58" r="30" fill="none" stroke="#0b0a0e" stroke-width="5"/>
  ${Array.from({length:8}, (_, i) => { const a = i * Math.PI / 4; return `<path d="M200 58 L${(200 + Math.cos(a) * 30).toFixed(1)} ${(58 + Math.sin(a) * 30).toFixed(1)}" stroke="#0b0a0e" stroke-width="3"/>`; }).join("")}
  <circle cx="200" cy="58" r="9" fill="#0b0a0e"/><circle cx="200" cy="58" r="5" fill="#d9e3f7"/>
  <path d="M200 88 V176 M173 88 V176 M227 88 V176 M146 120 H254 M146 148 H254" stroke="#0b0a0e" stroke-width="3.5"/>
  <path d="M140 176 V72 Q140 14 200 4 Q260 14 260 72 V176" fill="none" stroke="#1a171d" stroke-width="10"/><path d="M135 176 V72 Q135 10 200 -2" fill="none" stroke="#5f6a86" stroke-width="1.5" opacity=".5"/>
  <path d="M146 176 L96 260 L304 260 L254 176 Z" fill="url(#h_beam)"/><path d="M175 176 L150 260 L250 260 L225 176 Z" fill="url(#h_beam)"/>
  <path d="M40 260 V40 Q60 30 80 40 V260 Z" fill="url(#h_pl)"/><path d="M360 260 V40 Q340 30 320 40 V260 Z" fill="url(#h_pr)"/>
  <rect x="34" y="34" width="52" height="12" fill="#18151a"/><rect x="314" y="34" width="52" height="12" fill="#18151a"/>
  <path d="M80 46 Q140 -6 200 -6 Q260 -6 320 46" fill="none" stroke="#120f14" stroke-width="14"/>
  <path d="M0 176 H400 V260 H0 Z" fill="url(#h_fl)"/>
  ${[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => `<path d="M${200 + i * 36} 176 L${200 + i * 110} 260" stroke="#000" stroke-width="1" opacity=".45"/>`).join("")}
  ${[186, 200, 220, 248].map(y => `<path d="M0 ${y} H400" stroke="#000" stroke-width="1" opacity=".35"/>`).join("")}
  <path d="M0 176 H400" stroke="#6b5c50" stroke-width="1" opacity=".5"/>
  <ellipse cx="200" cy="214" rx="70" ry="26" fill="url(#h_refl)"/>
  ${[100, 300].map(x => `<ellipse cx="${x}" cy="206" rx="70" ry="22" fill="url(#h_fire)" opacity=".5"/><path d="M${x - 3} 202 L${x - 8} 172 H${x + 8} L${x + 3} 202 Z" fill="#141114"/><path d="M${x - 14} 168 Q${x} 180 ${x + 14} 168 Z" fill="#2a2326" stroke="#8a6a3e" stroke-width="1"/><circle cx="${x}" cy="160" r="26" fill="url(#h_fire)"/><path d="M${x - 7} 168 Q${x - 9} 156 ${x - 2} 146 Q${x} 156 ${x + 3} 150 Q${x + 9} 158 ${x + 7} 168 Z" fill="#ffb35c"/><path d="M${x - 3} 168 Q${x - 4} 160 ${x} 154 Q${x + 3} 160 ${x + 3} 168 Z" fill="#fff0c4"/>`).join("")}
  <rect x="0" y="150" width="400" height="80" fill="url(#h_fog)"/>
  <rect width="400" height="260" fill="url(#h_vig)"/></svg>`
};

/* 地圖節點：黃銅鉚釘上的刻紋 */
const ink = "#e8dcc4";
const ICON = {
  battle:`<svg viewBox="0 0 40 40"><path d="M9 31 L27 9 L31 9 L31 13 L13 31 Z" fill="${ink}"/><path d="M6 26 L14 34 M8 33 L5 36" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  elite:`<svg viewBox="0 0 40 40"><path d="M20 5 Q31 9 31 20 Q31 27 26 30 L26 35 L14 35 L14 30 Q9 27 9 20 Q9 9 20 5 Z" fill="${ink}"/><circle cx="15.5" cy="21" r="3.2" fill="#3a0d10"/><circle cx="24.5" cy="21" r="3.2" fill="#3a0d10"/><path d="M17 31 v4 M20 31 v4 M23 31 v4" stroke="#3a0d10" stroke-width="1.5"/><path d="M9 14 L4 7 M31 14 L36 7" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  rest:`<svg viewBox="0 0 40 40"><path d="M8 17 H27 V25 Q27 33 17.5 33 Q8 33 8 25 Z" fill="${ink}"/><path d="M27 20 q7 0 7 4.5 q0 4.5 -7 4.5" stroke="${ink}" stroke-width="2.6" fill="none"/><path d="M14 13 q3 -4 0 -8 M21 13 q3 -4 0 -8" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></svg>`,
  shop:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="none" stroke="${ink}" stroke-width="2.6"/><circle cx="20" cy="20" r="8" fill="${ink}"/><path d="M20 15 v10 M17 17.5 h5 q2 0 2 2 q0 2 -2 2 h-4 q-2 0 -2 2 q0 2 2 2 h5" stroke="#2a1d10" stroke-width="1.6" fill="none"/></svg>`,
  event:`<svg viewBox="0 0 40 40"><path d="M14 14 Q14 6 21 6 Q28 6 28 13 Q28 18 22 20 Q20 21 20 25" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="20" cy="32" r="2.6" fill="${ink}"/></svg>`,
  chest:`<svg viewBox="0 0 40 40"><rect x="7" y="17" width="26" height="16" rx="2" fill="${ink}"/><path d="M7 19 Q7 9 20 9 Q33 9 33 19 Z" fill="${ink}" opacity=".85"/><path d="M7 19 H33" stroke="#2a1d10" stroke-width="2"/><rect x="17.5" y="17" width="5" height="8" rx="1" fill="#2a1d10"/></svg>`,
  boss:`<svg viewBox="0 0 40 40"><path d="M11 5 H29 V9 Q29 17 22.5 20 Q29 23 29 31 V35 H11 V31 Q11 23 17.5 20 Q11 17 11 9 Z" fill="${ink}"/><path d="M14 31 Q20 25 26 31 V33 H14 Z" fill="#7d1a22"/><path d="M14 9 H26 Q25 14 20 16.5 Q15 14 14 9" fill="#7d1a22"/></svg>`
};

/* 卡牌插圖：每張卡一個主題圖案，刻版風格 */
const BG = {v:"artV", g:"artG", l:"artL", r:"artR"};
const L = "url(#mBone)";
const GLYPH = {
  momentum:`${[0, 1, 2].map(i => `<path d="M${22 + i * 24} 30 L${48 + i * 24} 56 L${22 + i * 24} 82" stroke="${L}" stroke-width="${7 + i * 2}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${.5 + i * .25}"/>`).join("")}<path d="M10 44 H24 M6 56 H20 M10 68 H24" stroke="#ff9a6a" stroke-width="2.5" stroke-linecap="round" opacity=".7"/><circle cx="96" cy="56" r="26" fill="url(#glowE)" opacity=".35"/>`,
  chain:`${[0, 1, 2].map(i => `<rect x="${18 + i * 26}" y="${66 - i * 22}" width="38" height="20" rx="10" fill="none" stroke="${L}" stroke-width="6" transform="rotate(-38 ${37 + i * 26} ${76 - i * 22})"/>`).join("")}<circle cx="60" cy="56" r="34" fill="url(#glowE)" opacity=".25"/>`,
  steady:`<path d="M40 98 L60 18 L80 98 Z" fill="${L}"/><path d="M48 98 L60 46 L72 98 Z" fill="#22303d" opacity=".6"/><path d="M60 88 L78 36" stroke="#f4ead2" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="46" r="5" fill="#9fc3d8"/><path d="M30 98 H90" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`,
  flow:`<path d="M14 70 Q34 46 54 62 T94 56 Q104 54 108 46" stroke="${L}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 86 Q40 66 62 80 T104 72" stroke="${L}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M26 48 Q44 30 62 44 T98 38" stroke="#bfe9dd" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="60" cy="60" r="34" fill="url(#glowT)" opacity=".3"/>`,
  paraph:`<path d="M14 24 H62 Q70 24 70 32 V52 Q70 60 62 60 H34 L22 72 V60 H14 Q8 60 8 52 V32 Q8 24 14 24 Z" fill="${L}"/><path d="M58 52 H104 Q112 52 112 60 V80 Q112 88 104 88 H98 V100 L86 88 H58 Q50 88 50 80 V60 Q50 52 58 52 Z" fill="#c9b48a"/><path d="M24 38 h34 M24 46 h24 M62 66 h40 M62 74 h30" stroke="#4a3b28" stroke-width="2.4"/><path d="M78 30 q14 4 14 18 l-5 -4 m5 4 l4 -5" stroke="#ff9a6a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  purge:`<path d="M34 46 H86 L80 100 H40 Z" fill="${L}"/><path d="M28 40 H92" stroke="${L}" stroke-width="6" stroke-linecap="round"/><path d="M50 40 V32 H70 V40" stroke="${L}" stroke-width="4" fill="none"/><path d="M48 56 L50 92 M60 56 V92 M72 56 L70 92" stroke="#4a3b28" stroke-width="2.4"/>${[[22, 18, -20], [92, 14, 25], [60, 8, 5]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="16" height="12" fill="#f4ead2" opacity=".85" transform="rotate(${r} ${x + 8} ${y + 6})"/>`).join("")}`,
  memo:`<path d="M24 26 H94 V76 L74 96 H24 Z" fill="#e8d26a"/><path d="M74 96 V76 H94 Z" fill="#a8922e"/><path d="M34 44 h48 M34 56 h40 M34 68 h30" stroke="#5a4a1e" stroke-width="2.6"/><circle cx="58" cy="24" r="7" fill="#c4473a"/><circle cx="56" cy="22" r="2.5" fill="#ffd0c4"/>`,
  recycle:`${[0, 120, 240].map(a => `<g transform="rotate(${a} 60 58)"><path d="M60 22 A36 36 0 0 1 92 42" stroke="${L}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M84 30 L96 46 L78 48 Z" fill="${L}"/></g>`).join("")}<circle cx="60" cy="58" r="12" fill="url(#glowT)" opacity=".6"/>`,
  allin:`<rect x="22" y="36" width="44" height="44" rx="8" fill="${L}" transform="rotate(-14 44 58)"/><rect x="58" y="44" width="40" height="40" rx="8" fill="#c9b48a" transform="rotate(16 78 64)"/>${[[34, 50], [44, 60], [52, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#3a1414"/>`).join("")}${[[70, 56], [86, 70], [70, 72], [86, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#3a1414"/>`).join("")}<circle cx="60" cy="58" r="40" fill="url(#glowR)" opacity=".25"/>`,
  breath:`<path d="M18 46 H70 Q86 46 86 34 Q86 24 76 24 Q68 24 68 32" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M12 62 H90 Q104 62 104 74 Q104 86 92 86 Q84 86 84 78" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M24 78 H60" stroke="${L}" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="60" cy="58" r="36" fill="url(#glowT)" opacity=".25"/>`,
  routine:`<path d="M14 88 H106" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M30 88 A30 30 0 0 1 90 88 Z" fill="#e0a64a"/>${[-60, -30, 0, 30, 60].map(a => `<path d="M60 52 L60 36" stroke="#f4ead2" stroke-width="3.5" stroke-linecap="round" transform="rotate(${a} 60 88)"/>`).join("")}<circle cx="60" cy="88" r="44" fill="url(#glowE)" opacity=".3"/><path d="M54 74 V88 M60 88 L70 80" stroke="#3a2410" stroke-width="3" stroke-linecap="round"/>`,
  preview:`<rect x="22" y="30" width="58" height="64" rx="4" fill="${L}"/><rect x="22" y="30" width="58" height="14" rx="4" fill="#c4473a"/><path d="M32 56 h12 M50 56 h12 M32 68 h12 M50 68 h12 M32 80 h12" stroke="#4a3b28" stroke-width="3"/><circle cx="82" cy="66" r="16" fill="#cfe3ea" fill-opacity=".25" stroke="#f4ead2" stroke-width="5"/><path d="M93 78 L106 94" stroke="#f4ead2" stroke-width="6" stroke-linecap="round"/>`,
  lexicon:`${[0, 1, 2].map(i => `<rect x="${24 + i * 4}" y="${78 - i * 20}" width="${72 - i * 8}" height="18" rx="3" fill="${["#8c3b32", "#3b5f7c", "#c9a24a"][i]}"/><path d="M${28 + i * 4} ${84 - i * 20} H${92 - i * 4}" stroke="#f4ead2" stroke-width="1.5" opacity=".6"/>`).join("")}<text x="60" y="34" text-anchor="middle" font-family="Cinzel,serif" font-size="20" font-weight="700" fill="${L}">A–Z</text>`,
  replay:`<path d="M60 22 A36 36 0 1 1 26 46" stroke="${L}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 40 L28 52 L34 36 Z" fill="${L}"/><path d="M50 42 L78 58 L50 74 Z" fill="#cbb6ff"/><circle cx="60" cy="58" r="30" fill="url(#glowV)" opacity=".35"/>`,
  eartrain:`<path d="M44 30 Q72 14 82 42 Q88 62 70 72 Q62 78 64 92 Q64 102 52 100" stroke="${L}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M54 46 Q66 40 68 54 Q68 62 60 64" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/>${[16, 26].map((r, i) => `<path d="M${94 + i * 4} ${44 - r * .3} Q${104 + r * .4} 58 ${94 + i * 4} ${72 + r * .3}" stroke="#cbb6ff" stroke-width="${3 - i}" fill="none" opacity="${.9 - i * .3}"/>`).join("")}`,
  shadow:`<circle cx="74" cy="42" r="16" fill="#5a3f86" opacity=".7"/><path d="M46 104 Q46 66 74 64 Q102 66 102 104 Z" fill="#5a3f86" opacity=".7"/><circle cx="50" cy="40" r="16" fill="${L}"/><path d="M22 104 Q22 64 50 62 Q78 64 78 104 Z" fill="${L}"/><path d="M70 30 q8 6 0 14" stroke="#cbb6ff" stroke-width="2.5" fill="none"/>`,
  rebut:`<path d="M48 18 L78 30 V54 Q78 80 48 94 Q18 80 18 54 V30 Z" fill="${L}"/><path d="M48 28 L68 36 V54 Q68 72 48 84 Z" fill="#22303d" opacity=".35"/><path d="M110 76 L84 60" stroke="#f4ead2" stroke-width="4" stroke-linecap="round"/><path d="M84 60 L96 44 M84 60 L104 64" stroke="#ff9a6a" stroke-width="3" stroke-linecap="round"/><path d="M80 52 L112 30" stroke="#9fc3d8" stroke-width="3" stroke-dasharray="4 4"/>`,
  layers:`${[0, 1, 2].map(i => `<path d="M${36 + i * 12} ${22 + i * 10} L${74 + i * 12} ${34 + i * 10} V${56 + i * 10} Q${74 + i * 12} ${82 + i * 10} ${55 + i * 12} ${94 + i * 6} Q${36 + i * 12} ${82 + i * 10} ${36 + i * 12} ${56 + i * 10} Z" fill="${L}" opacity="${.45 + i * .27}" stroke="#22303d" stroke-width="1.5"/>`).join("")}`,
  recap:`<rect x="26" y="18" width="68" height="84" rx="4" fill="${L}"/>${[0, 1, 2, 3].map(i => `<path d="M36 ${40 + i * 16} l5 5 l9 -10" stroke="#3b6a4e" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 ${40 + i * 16} h28" stroke="#4a3b28" stroke-width="2.6"/>`).join("")}`,
  outline:`<circle cx="30" cy="30" r="6" fill="${L}"/><path d="M42 30 H96" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M30 36 V86 M30 58 H44 M30 86 H44" stroke="${L}" stroke-width="3"/><circle cx="50" cy="58" r="5" fill="#bfe9dd"/><circle cx="50" cy="86" r="5" fill="#bfe9dd"/><path d="M60 58 H96 M60 86 H88" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`,
  critique:`<rect x="20" y="20" width="64" height="80" rx="3" fill="${L}"/><path d="M30 38 h44 M30 50 h40 M30 62 h44 M30 74 h30" stroke="#4a3b28" stroke-width="2.4"/><path d="M30 46 Q44 56 64 44" stroke="#c4473a" stroke-width="3" fill="none"/><path d="M58 72 l14 14 M72 72 l-14 14" stroke="#c4473a" stroke-width="4" stroke-linecap="round"/><path d="M76 98 L104 34 L110 38 L82 102 Z" fill="#c4473a"/><path d="M76 98 L82 102 L74 106 Z" fill="#2a1d10"/>`,
  citation:`<text x="60" y="104" text-anchor="middle" font-family="Georgia,serif" font-size="96" font-weight="700" fill="${L}">“”</text><path d="M24 92 H96" stroke="#bfe9dd" stroke-width="2.5" opacity=".8"/><circle cx="60" cy="56" r="36" fill="url(#glowT)" opacity=".25"/>`,
  slash:`<path d="M30 82 L86 22 L92 20 L90 26 L34 86 Z" fill="${L}"/><path d="M24 76 L40 92 M28 90 L20 98" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M70 30 Q96 46 100 76" stroke="#ff9a6a" stroke-width="2" fill="none" opacity=".7"/>`,
  shield:`<path d="M60 14 L92 26 V52 Q92 82 60 98 Q28 82 28 52 V26 Z" fill="${L}"/><path d="M60 24 L82 32 V52 Q82 74 60 86 Z" fill="#6d5c42" opacity=".45"/><text x="60" y="64" text-anchor="middle" font-family="Cinzel,serif" font-size="18" font-weight="700" fill="#22303d">S·V</text>`,
  echo:`<circle cx="40" cy="58" r="12" fill="${L}"/>${[24, 38, 52].map((r, i) => `<path d="M${40 + r * .7} ${58 - r * .7} A${r} ${r} 0 0 1 ${40 + r * .7} ${58 + r * .7}" stroke="${L}" stroke-width="${5 - i}" fill="none" opacity="${1 - i * .25}"/>`).join("")}<circle cx="40" cy="58" r="30" fill="url(#glowV)" opacity=".5"/>`,
  skim:`${[-18, -6, 6, 18].map((r, i) => `<rect x="44" y="24" width="34" height="50" rx="2" fill="${L}" transform="rotate(${r} 60 90)" opacity="${.55 + i * .15}"/>`).join("")}<path d="M50 40 h22 M50 48 h18 M50 56 h22" stroke="#4a3b28" stroke-width="2" transform="rotate(18 60 90)"/>`,
  sound:`<path d="M52 20 V62 Q52 74 60 74 Q68 74 68 62 V20" stroke="${L}" stroke-width="7" fill="none"/><path d="M60 74 V100" stroke="${L}" stroke-width="7"/><path d="M38 34 q-8 12 0 24 M82 34 q8 12 0 24 M28 28 q-12 18 0 36 M92 28 q12 18 0 36" stroke="#cbb6ff" stroke-width="2.5" fill="none" opacity=".75"/>`,
  flurry:`<path d="M22 78 L70 26 L76 24 L74 30 L26 82 Z" fill="${L}"/><path d="M46 92 L94 40 L100 38 L98 44 L50 96 Z" fill="${L}" opacity=".8"/><path d="M18 72 L32 86 M42 86 L56 100" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`,
  stress:`<path d="M64 10 L40 58 L58 58 L48 102 L84 46 L64 46 L76 10 Z" fill="${L}"/><circle cx="60" cy="56" r="40" fill="url(#glowE)" opacity=".35"/>`,
  root:`<rect x="30" y="22" width="60" height="30" rx="3" fill="${L}"/><text x="60" y="43" text-anchor="middle" font-family="Cinzel,serif" font-size="14" font-weight="700" fill="#3a1414">RE·VIEW</text><path d="M60 52 Q58 72 40 84 M60 52 Q62 74 82 88 M60 52 V100 M50 74 Q40 80 30 98" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  synonym:`<path d="M26 26 L88 92 M94 26 L32 92" stroke="${L}" stroke-width="7" stroke-linecap="round"/><path d="M20 20 l12 2 l-2 12 M100 20 l-12 2 l2 12" stroke="${L}" stroke-width="4" fill="none"/><circle cx="60" cy="59" r="9" fill="#b3262f"/>`,
  cram:`<path d="M20 44 Q40 36 60 44 Q80 36 100 44 V92 Q80 84 60 92 Q40 84 20 92 Z" fill="${L}"/><path d="M60 44 V92" stroke="#4a3b28" stroke-width="2"/><path d="M60 40 Q48 26 58 10 Q60 24 70 22 Q76 34 60 40 Z" fill="#ff7a3d"/><path d="M60 40 Q54 30 60 20 Q64 30 66 28 Q68 36 60 40 Z" fill="#ffd9a0"/>`,
  wall:`<path d="M20 98 V40 L32 40 V30 H44 V40 H54 V30 H66 V40 H76 V30 H88 V40 H100 V98 Z" fill="${L}"/><path d="M20 58 H100 M20 78 H100 M40 40 V58 M80 40 V58 M30 58 V78 M60 58 V78 M90 58 V78 M44 78 V98 M76 78 V98" stroke="#4a3b28" stroke-width="2"/>`,
  parry:`<path d="M54 18 L84 30 V54 Q84 80 54 94 Q24 80 24 54 V30 Z" fill="${L}" opacity=".85"/><path d="M36 96 L98 20 L104 18 L102 24 L40 100 Z" fill="#f4ead2"/><path d="M32 90 L46 104" stroke="#f4ead2" stroke-width="4" stroke-linecap="round"/>`,
  agree:`<path d="M60 18 V96 M40 96 H80 M24 36 H96" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M24 36 L12 66 H36 Z M96 36 L84 66 H108 Z" fill="none" stroke="${L}" stroke-width="3"/><path d="M12 66 Q24 76 36 66 M84 66 Q96 76 108 66" fill="${L}"/><circle cx="60" cy="18" r="6" fill="${L}"/>`,
  reflex:`<ellipse cx="60" cy="56" rx="28" ry="38" fill="none" stroke="${L}" stroke-width="7"/><ellipse cx="60" cy="56" rx="21" ry="31" fill="#9fc3d8" opacity=".35"/><path d="M48 38 L58 30 M46 50 L66 34" stroke="#f4ead2" stroke-width="3" stroke-linecap="round"/><path d="M60 94 V106 M48 106 H72" stroke="${L}" stroke-width="5"/>`,
  clause:`<path d="M18 100 V36 L60 14 L102 36 V100 Z" fill="${L}"/><path d="M44 100 V68 Q44 54 60 54 Q76 54 76 68 V100 Z" fill="#1a2430"/><path d="M48 100 V70 M56 100 V64 M64 100 V64 M72 100 V70" stroke="#6d7f9a" stroke-width="2"/>`,
  insight:`<path d="M14 56 Q60 10 106 56 Q60 102 14 56 Z" fill="${L}"/><circle cx="60" cy="56" r="17" fill="#2a1b44"/><circle cx="60" cy="56" r="8" fill="#cbb6ff"/><circle cx="60" cy="56" r="30" fill="url(#glowV)" opacity=".4"/>`,
  wave:`<path d="M60 40 L44 100 M60 40 L76 100 M50 76 H70 M47 88 H73" stroke="${L}" stroke-width="4"/><circle cx="60" cy="36" r="7" fill="${L}"/>${[18, 30, 42].map((r, i) => `<path d="M${60 - r} ${36 - r * .4} Q60 ${36 - r * 1.3} ${60 + r} ${36 - r * .4}" stroke="#cbb6ff" stroke-width="${3 - i * .6}" fill="none" opacity="${.9 - i * .25}"/>`).join("")}`,
  resonate:`<path d="M60 14 Q86 18 88 60 L96 80 H24 L32 60 Q34 18 60 14 Z" fill="${L}"/><circle cx="60" cy="88" r="8" fill="${L}"/><path d="M14 40 q-8 18 2 36 M106 40 q8 18 -2 36" stroke="#cbb6ff" stroke-width="3" fill="none"/>`,
  deep:`<path d="M20 58 Q60 92 100 58" stroke="${L}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M32 74 l-6 10 M48 82 l-3 11 M72 82 l3 11 M88 74 l6 10" stroke="${L}" stroke-width="3" stroke-linecap="round"/>${[0, 1, 2].map(i => `<path d="M${30 - i * 2} ${38 - i * 9} Q60 ${20 - i * 9} ${90 + i * 2} ${38 - i * 9}" stroke="#cbb6ff" stroke-width="2" fill="none" opacity="${.8 - i * .25}"/>`).join("")}`,
  close:`<rect x="22" y="22" width="50" height="66" rx="3" fill="${L}"/><path d="M30 36 h34 M30 46 h28 M30 56 h34 M30 66 h22" stroke="#4a3b28" stroke-width="2.4"/><circle cx="72" cy="64" r="18" fill="#cfe3ea" fill-opacity=".25" stroke="${L}" stroke-width="5"/><path d="M85 77 L102 96" stroke="${L}" stroke-width="7" stroke-linecap="round"/>`,
  coffee:`<path d="M28 46 H80 V72 Q80 96 54 96 Q28 96 28 72 Z" fill="${L}"/><path d="M80 54 q16 0 16 11 q0 11 -16 11" stroke="${L}" stroke-width="5" fill="none"/><path d="M42 38 q6 -10 0 -20 M56 38 q6 -10 0 -20 M70 38 q6 -10 0 -20" stroke="#bfe9dd" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M20 98 H88" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`,
  scan:`<circle cx="44" cy="44" r="20" fill="none" stroke="${L}" stroke-width="7"/><path d="M58 58 L96 96 M80 80 L90 70 M88 88 L98 78" stroke="${L}" stroke-width="7" stroke-linecap="round"/><circle cx="44" cy="44" r="30" fill="url(#glowT)" opacity=".4"/>`,
  notes:`<path d="M26 24 H84 Q92 24 92 32 V92 Q92 100 84 100 H34 Q26 100 26 92 Z" fill="${L}"/><path d="M36 40 h44 M36 52 h38 M36 64 h44 M36 76 h28" stroke="#4a3b28" stroke-width="2.4"/><path d="M66 96 L104 22 L108 26 L72 100 Z" fill="#f4ead2"/><path d="M66 96 L72 100 L64 104 Z" fill="#2a1d10"/>`,
  synth:`<circle cx="44" cy="48" r="20" fill="none" stroke="${L}" stroke-width="6"/><circle cx="76" cy="48" r="20" fill="none" stroke="${L}" stroke-width="6"/><circle cx="60" cy="76" r="20" fill="none" stroke="${L}" stroke-width="6"/><circle cx="60" cy="58" r="8" fill="#bfe9dd"/><circle cx="60" cy="58" r="26" fill="url(#glowT)" opacity=".4"/>`
};
function cardArt(k, t) {
  return `<svg viewBox="0 0 120 112" preserveAspectRatio="xMidYMid slice"><rect width="120" height="112" fill="url(#${BG[t]})"/>
   <path d="M60 -10 L20 120 L100 120 Z" fill="#fff" opacity=".04"/><g>${GLYPH[k] || GLYPH.slash}</g><rect width="120" height="112" fill="url(#shade)"/></svg>`;
}

/* 牌面類型小圖示 */
const TYPE = {
  v:`<svg viewBox="0 0 24 24"><path d="M4 18 L16 5 L20 4 L19 8 L7 20 Z" fill="currentColor"/><path d="M3 15 L9 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  g:`<svg viewBox="0 0 24 24"><path d="M12 2 L20 5 V11 Q20 18 12 22 Q4 18 4 11 V5 Z" fill="currentColor"/></svg>`,
  l:`<svg viewBox="0 0 24 24"><path d="M4 14 V12 Q4 4 12 4 Q20 4 20 12 V14" stroke="currentColor" stroke-width="2.6" fill="none"/><rect x="3" y="13" width="5" height="8" rx="2" fill="currentColor"/><rect x="16" y="13" width="5" height="8" rx="2" fill="currentColor"/></svg>`,
  r:`<svg viewBox="0 0 24 24"><path d="M2 5 Q7 3 12 6 Q17 3 22 5 V19 Q17 17 12 20 Q7 17 2 19 Z" fill="currentColor"/></svg>`
};

/* 道具與藥劑小圖示 */
const RELIC = {
  espresso:`<path d="M7 9 H17 V15 Q17 20 12 20 Q7 20 7 15 Z" fill="currentColor"/><path d="M17 11 q3 0 3 2.5 q0 2.5 -3 2.5" stroke="currentColor" stroke-width="1.6" fill="none"/>`,
  badge:`<rect x="6" y="6" width="12" height="15" rx="2" fill="currentColor"/><path d="M12 2 V7" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="#15131a"/>`,
  dict:`<rect x="5" y="4" width="14" height="17" rx="2" fill="currentColor"/><path d="M8 8 h8 M8 11 h6" stroke="#15131a" stroke-width="1.5"/>`,
  phones:`<path d="M4 15 V12 Q4 4 12 4 Q20 4 20 12 V15" stroke="currentColor" stroke-width="2.4" fill="none"/><rect x="3" y="13" width="5" height="8" rx="2" fill="currentColor"/><rect x="16" y="13" width="5" height="8" rx="2" fill="currentColor"/>`,
  sticky:`<path d="M5 5 H19 V14 L14 19 H5 Z" fill="currentColor"/><path d="M14 19 V14 H19" fill="#15131a" opacity=".5"/>`,
  redpen:`<path d="M5 19 L16 6 L19 9 L8 21 Z" fill="currentColor"/><path d="M4 20 L6 22" stroke="currentColor" stroke-width="2"/>`,
  watch:`<circle cx="12" cy="13" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 13 V9 M10 3 H14" stroke="currentColor" stroke-width="2"/>`,
  pen:`<path d="M12 2 L15 10 L12 22 L9 10 Z" fill="currentColor"/>`,
  pillow:`<path d="M4 8 Q12 4 20 8 Q22 12 20 16 Q12 20 4 16 Q2 12 4 8 Z" fill="currentColor"/>`,
  notebook:`<rect x="6" y="3" width="13" height="18" rx="2" fill="currentColor"/><path d="M4 7 h4 M4 12 h4 M4 17 h4" stroke="currentColor" stroke-width="1.8"/>`,
  lamp:`<path d="M6 10 L12 4 L18 10 Z" fill="currentColor"/><path d="M12 10 V19 M8 20 H16" stroke="currentColor" stroke-width="2"/>`,
  mug:`<path d="M6 6 H16 V19 Q16 21 14 21 H8 Q6 21 6 19 Z" fill="currentColor"/><path d="M16 9 q4 0 4 3 q0 3 -4 3" stroke="currentColor" stroke-width="1.8" fill="none"/>`
};
const relicIcon = k => `<svg viewBox="0 0 24 24">${RELIC[k] || RELIC.pen}</svg>`;
const potionIcon = c => `<svg viewBox="0 0 24 24"><path d="M9 3 H15 V8 Q20 10 20 15 Q20 21 12 21 Q4 21 4 15 Q4 10 9 8 Z" fill="${c}"/><path d="M9 3 H15" stroke="#e8dcc4" stroke-width="2"/><path d="M7 14 Q12 12 17 14" stroke="#fff" stroke-width="1.2" opacity=".5" fill="none"/></svg>`;

return {DEFS, A, ICON, TYPE, cardArt, relicIcon, potionIcon};
})();

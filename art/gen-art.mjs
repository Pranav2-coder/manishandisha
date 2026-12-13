import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(root, "assets"), { recursive: true });

const C = 500;

/** Petal path pointing straight up, centred on x = 500. */
function petal(rOut, rIn, w) {
  const tip = 500 - rOut;
  const base = 500 - rIn;
  const h = base - tip;
  return `M500 ${tip} C${500 + w} ${tip + h * 0.22} ${500 + w} ${base - h * 0.22} 500 ${base} C${500 - w} ${base - h * 0.22} ${500 - w} ${tip + h * 0.22} 500 ${tip}Z`;
}

function ring(inner, outer, count, offset = 0, wInner = null) {
  const paths = [];
  for (let i = 0; i < count; i++) {
    const angle = offset + (360 / count) * i;
    const p = petal(outer, inner, wInner ?? (outer - inner) * 0.24);
    paths.push(`<path d="${p}" transform="rotate(${angle} 500 500)"/>`);
  }
  return paths.join("\n    ");
}

function dots(r, count, size, offset = 0, fill = true) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = ((offset + (360 / count) * i) - 90) * Math.PI / 180;
    out.push(`<circle cx="${(C + r * Math.cos(a)).toFixed(2)}" cy="${(C + r * Math.sin(a)).toFixed(2)}" r="${size}"${fill ? ' fill="currentColor" stroke="none"' : ""}/>`);
  }
  return out.join("\n    ");
}

function rangoli({ main, deep, soft }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Intricate rangoli mandala">
  <title>Rangoli mandala</title>
  <g stroke="${main}" stroke-width="1.4">
    <circle cx="500" cy="500" r="492" stroke-dasharray="1 15" opacity=".65"/>
    <circle cx="500" cy="500" r="472" opacity=".9"/>
    <circle cx="500" cy="500" r="452" opacity=".55"/>

    <g opacity=".95" fill="${soft}" fill-opacity=".55">
      ${ring(340, 448, 24, 0, 38)}
    </g>
    <g opacity=".9" fill="none">
      ${ring(350, 436, 24, 7.5, 9)}
    </g>

    ${dots(460, 48, 2.3, 3.75)}

    <circle cx="500" cy="500" r="332" opacity=".85"/>
    <circle cx="500" cy="500" r="322" stroke-dasharray="2 9" opacity=".8"/>

    ${dots(312, 24, 3, 0)}

    <g fill="${soft}" fill-opacity=".5" opacity=".95">
      ${ring(212, 304, 16, 0, 26)}
    </g>
    <g fill="none" opacity=".9">
      ${ring(220, 296, 16, 11.25, 8)}
    </g>

    <circle cx="500" cy="500" r="202" opacity=".8"/>

    <g fill="${soft}" fill-opacity=".5">
      ${ring(98, 188, 8, 0, 22)}
    </g>
    <g fill="none" opacity=".9">
      ${ring(108, 182, 8, 22.5, 7)}
    </g>

    <circle cx="500" cy="500" r="86" fill="${soft}" fill-opacity=".35"/>
    <circle cx="500" cy="500" r="74" opacity=".9"/>
    ${ring(28, 68, 8, 0, 15)}

    <circle cx="500" cy="500" r="20" fill="${deep}" stroke="none"/>
    <circle cx="500" cy="500" r="10" fill="${soft}" stroke="none"/>
    <circle cx="500" cy="500" r="4.5" fill="${main}" stroke="none"/>
  </g>
</svg>
`;
}

const palettes = {
  gold: { main: "#C7A464", deep: "#8E6F36", soft: "#D8BC85" },
  olive: { main: "#6D7A4C", deep: "#3F4A2E", soft: "#9AA878" },
  cream: { main: "#EADFC5", deep: "#C7A464", soft: "#F7F0DF" },
};

writeFileSync(join(root, "assets/rangoli-gold.svg"), rangoli(palettes.gold));
writeFileSync(join(root, "assets/rangoli-olive.svg"), rangoli(palettes.olive));
writeFileSync(join(root, "assets/rangoli-cream.svg"), rangoli(palettes.cream));

/* ------------------------------------------------------------------ */
/* Ornament divider                                                    */
/* ------------------------------------------------------------------ */
const divider = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 140" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Rangoli ornament divider">
  <title>Ornamental divider</title>
  <g stroke="#C7A464">
    <g id="half">
      <path d="M612 70 C 660 70 684 42 726 46 C 768 50 776 86 816 82 C 858 78 864 40 910 44 C 948 47 968 62 1004 70" stroke-width="1.6"/>
      <path d="M632 70 C 663 58 676 78 704 72" stroke-width="1.2" opacity=".7"/>
      <path d="M812 82 C 830 92 848 88 862 74" stroke-width="1.2" opacity=".7"/>
      <path d="M726 46 C 714 30 718 18 730 10 C 742 20 742 34 726 46Z" fill="#6D7A4C" fill-opacity=".14" stroke-width="1.3"/>
      <path d="M816 82 C 828 98 824 112 812 120 C 800 108 802 94 816 82Z" fill="#6D7A4C" fill-opacity=".14" stroke-width="1.3"/>
      <path d="M910 44 C 900 28 906 14 918 8 C 930 18 928 32 910 44Z" fill="#6D7A4C" fill-opacity=".14" stroke-width="1.3"/>
      <circle cx="768" cy="60" r="4.6" fill="#C7A464" stroke="none"/>
      <circle cx="854" cy="78" r="3.4" fill="#C7A464" stroke="none"/>
      <circle cx="884" cy="58" r="2.2" fill="#C7A464" stroke="none"/>
      <circle cx="1004" cy="70" r="4" fill="#C7A464" stroke="none"/>
      <path d="M748 54 C 756 62 756 74 748 82 C 740 74 740 62 748 54Z" stroke-width="1.2"/>
      <path d="M946 66 C 954 74 954 86 946 94 C 938 86 938 74 946 66Z" stroke-width="1.2"/>
    </g>
    <use href="#half" transform="translate(1200 0) scale(-1 1)"/>
    <path d="M600 24 L624 70 L600 116 L576 70Z" stroke-width="1.6" fill="#C7A464" fill-opacity=".09"/>
    <path d="M600 40 L613 70 L600 100 L587 70Z" stroke-width="1.1"/>
    <circle cx="600" cy="70" r="6.5" fill="#C7A464" stroke="none"/>
    <circle cx="600" cy="70" r="13" stroke-width="1.1"/>
    <circle cx="600" cy="70" r="22" stroke-dasharray="1 6" stroke-width="1.1"/>
    <path d="M600 118 C 596 130 596 136 600 140 C 604 136 604 130 600 118Z" fill="#6D7A4C" stroke="none"/>
    <path d="M566 70 C 556 61 548 60 540 64 C 548 72 558 74 566 70Z" fill="#6D7A4C" fill-opacity=".25" stroke="none"/>
    <path d="M634 70 C 644 61 652 60 660 64 C 652 72 642 74 634 70Z" fill="#6D7A4C" fill-opacity=".25" stroke="none"/>
  </g>
</svg>
`;
writeFileSync(join(root, "assets/divider.svg"), divider);

/* ------------------------------------------------------------------ */
/* Corner ornament                                                     */
/* ------------------------------------------------------------------ */
const corner = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <g stroke="#C7A464" stroke-width="1.4">
    <path d="M12 46 C 68 44 108 8 156 10" opacity=".8"/>
    <path d="M46 12 C 44 68 8 108 10 156" opacity=".8"/>
    <path d="M22 92 C 64 86 96 54 102 14" opacity=".5"/>
    <path d="M92 22 C 86 64 54 96 14 102" opacity=".5"/>
    <path d="M16 16 L 58 16 C 112 16 140 52 128 92 C 118 124 82 132 62 110 C 46 92 54 64 78 60 C 98 57 112 74 108 90" stroke-width="1.5"/>
    <path d="M58 16 C 62 46 48 70 24 78" stroke-width="1.2" fill="#6D7A4C" fill-opacity=".12"/>
    <path d="M16 58 C 46 62 70 48 78 24" stroke-width="1.2" fill="#6D7A4C" fill-opacity=".12"/>
    <path d="M128 92 C 150 84 160 64 154 44 C 138 52 130 72 128 92Z" fill="#6D7A4C" fill-opacity=".14"/>
    <path d="M92 128 C 84 150 64 160 44 154 C 52 138 72 130 92 128Z" fill="#6D7A4C" fill-opacity=".14"/>
    <circle cx="78" cy="60" r="3.4" fill="#C7A464" stroke="none"/>
    <circle cx="60" cy="78" r="3.4" fill="#C7A464" stroke="none"/>
    <circle cx="121" cy="101" r="2.2" fill="#C7A464" stroke="none"/>
    <circle cx="101" cy="121" r="2.2" fill="#C7A464" stroke="none"/>
    <path d="M30 142 C 58 138 78 118 82 90" stroke-width="1.1" opacity=".6"/>
    <path d="M142 30 C 138 58 118 78 90 82" stroke-width="1.1" opacity=".6"/>
  </g>
</svg>
`;
writeFileSync(join(root, "assets/corner.svg"), corner);

/* ------------------------------------------------------------------ */
/* Leaf sprig                                                          */
/* ------------------------------------------------------------------ */
const leaf = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 240" fill="none" stroke-linecap="round" aria-hidden="true">
  <g stroke="#6D7A4C" stroke-width="1.4">
    <path d="M70 234 C 64 170 58 110 78 18" stroke-width="1.8"/>
    <path d="M66 178 C 38 168 22 144 26 118 C 52 126 66 150 66 178Z" fill="#6D7A4C" fill-opacity=".2"/>
    <path d="M62 128 C 38 112 32 84 42 62 C 62 78 68 104 62 128Z" fill="#6D7A4C" fill-opacity=".16"/>
    <path d="M72 96 C 92 78 100 52 92 28 C 72 44 66 70 72 96Z" fill="#6D7A4C" fill-opacity=".2"/>
    <path d="M66 154 C 92 146 108 122 104 96 C 80 106 68 128 66 154Z" fill="#6D7A4C" fill-opacity=".14"/>
    <path d="M76 66 C 96 52 104 30 98 10 C 80 26 74 46 76 66Z" fill="#6D7A4C" fill-opacity=".18"/>
    <circle cx="78" cy="20" r="3" fill="#C7A464" stroke="none"/>
  </g>
</svg>
`;
writeFileSync(join(root, "assets/leaf.svg"), leaf);

/* ------------------------------------------------------------------ */
/* Favicon / monogram rosette                                          */
/* ------------------------------------------------------------------ */
let petals8 = "";
for (let i = 0; i < 8; i++) {
  petals8 += `<path d="M32 10 C39 16 39 24 32 30 C25 24 25 16 32 10Z" transform="rotate(${i * 45} 32 32)"/>`;
}
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true">
  <rect width="64" height="64" rx="14" fill="#3F4A2E"/>
  <circle cx="32" cy="32" r="25" fill="none" stroke="#C7A464" stroke-width="1" stroke-dasharray="1 3"/>
  <g fill="none" stroke="#C7A464" stroke-width="1.1">${petals8}</g>
  <circle cx="32" cy="32" r="9" fill="none" stroke="#EADFC5"/>
  <path d="M27.5 36 L25.5 29.5 L29 33 L32 28.5 L35 33 L38.5 29.5 L36.5 36 Z" fill="#EADFC5"/>
</svg>
`;
writeFileSync(join(root, "assets/favicon.svg"), favicon);

/* ------------------------------------------------------------------ */
/* Map illustration                                                    */
/* ------------------------------------------------------------------ */
const map = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 460" role="img" aria-label="Illustrated map of Jaipur showing the wedding venue">
  <title>Venue map</title>
  <defs>
    <linearGradient id="mapbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F7F3E6"/>
      <stop offset="1" stop-color="#EDE7D4"/>
    </linearGradient>
    <filter id="pinShadow" x="-80%" y="-40%" width="260%" height="220%">
      <feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#3F4A2E" flood-opacity=".28"/>
    </filter>
  </defs>
  <rect width="640" height="460" fill="url(#mapbg)"/>
  <g fill="#DCE0C9">
    <rect x="28" y="30" width="140" height="96" rx="9"/>
    <rect x="206" y="18" width="170" height="70" rx="9"/>
    <rect x="470" y="36" width="140" height="120" rx="9"/>
    <rect x="26" y="338" width="120" height="92" rx="9"/>
    <rect x="164" y="356" width="150" height="80" rx="9"/>
    <rect x="506" y="330" width="110" height="100" rx="9"/>
    <rect x="430" y="212" width="86" height="66" rx="8"/>
  </g>
  <g fill="#C9D2AE" opacity=".85">
    <rect x="52" y="52" width="88" height="52" rx="6"/>
    <rect x="228" y="38" width="122" height="34" rx="6"/>
    <rect x="494" y="58" width="92" height="36" rx="6"/>
    <rect x="188" y="378" width="102" height="38" rx="6"/>
    <rect x="526" y="352" width="70" height="56" rx="6"/>
  </g>
  <g stroke="#D6CDB5" stroke-width="2" fill="none">
    <path d="M0 158 C 90 154 150 176 210 168 C 286 158 340 120 420 128 C 500 136 560 168 640 156"/>
    <path d="M0 300 C 92 292 150 316 226 310 C 316 302 382 264 456 272 C 532 280 580 306 640 300"/>
    <path d="M190 0 C 184 70 204 110 196 170 C 188 232 152 280 160 344 C 166 392 190 420 192 460"/>
    <path d="M426 0 C 420 62 444 104 438 162 C 432 222 472 258 468 320 C 464 380 440 414 444 460"/>
    <path d="M0 396 C 80 390 150 414 224 408 C 306 402 360 432 440 426 C 520 420 570 400 640 408" opacity=".6"/>
  </g>
  <g fill="#F8F4E8" stroke="#DCD3BC" stroke-width="1.4">
    <path d="M190 0 L206 0 C 200 70 220 110 212 170 C 204 232 168 280 176 344 C 182 392 206 420 208 460 L192 460 C 190 420 166 392 160 344 C 152 280 188 232 196 170 C 204 110 184 70 190 0Z"/>
    <path d="M426 0 L440 0 C 434 62 458 104 452 162 C 446 222 486 258 482 320 C 478 380 454 414 458 460 L444 460 C 440 414 464 380 468 320 C 472 258 432 222 438 162 C 444 104 420 62 426 0Z"/>
    <path d="M0 152 C 90 148 150 170 210 162 L 210 174 C 150 182 90 160 0 164Z"/>
    <path d="M0 294 C 92 286 150 310 226 304 L 226 316 C 150 322 92 298 0 306Z"/>
  </g>
  <g fill="#B7C295" opacity=".55">
    <circle cx="300" cy="222" r="34"/>
    <circle cx="348" cy="240" r="22"/>
    <circle cx="272" cy="250" r="18"/>
    <circle cx="88" cy="256" r="20"/>
    <circle cx="556" cy="262" r="26"/>
  </g>
  <path d="M96 452 C 138 404 190 390 236 352 C 282 314 296 278 348 252 C 384 234 412 224 450 222" fill="none" stroke="#6D7A4C" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round" opacity=".85"/>
  <g filter="url(#pinShadow)">
    <path d="M450 158 C 450 140 465 126 483 126 C 501 126 516 140 516 158 C 516 184 483 218 483 218 C 483 218 450 184 450 158Z" fill="#6D7A4C" stroke="#3F4A2E" stroke-width="2"/>
    <circle cx="483" cy="157" r="12" fill="#F7F3E6"/>
    <circle cx="483" cy="157" r="5" fill="#C7A464"/>
  </g>
  <circle cx="483" cy="157" r="42" fill="none" stroke="#6D7A4C" stroke-width="1.2" stroke-dasharray="2 6" opacity=".55"/>
  <g font-family="Georgia, serif" fill="#6D7A4C" font-size="9" letter-spacing="2" opacity=".85">
    <text x="286" y="118" transform="rotate(-12 286 118)">AMER ROAD</text>
    <text x="64" y="196" transform="rotate(-4 64 196)">CIVIL LINES</text>
    <text x="480" y="278" opacity=".9">OLIVE GROVE</text>
    <text x="62" y="330" font-size="8">JAL MAHAL</text>
  </g>
  <g transform="translate(584 56)" fill="none" stroke="#8E8A6E" stroke-width="1.1">
    <circle r="17" opacity=".55"/>
    <path d="M0 -12 L 4 0 L 0 12 L -4 0Z" fill="#8E8A6E" fill-opacity=".5"/>
    <text x="0" y="-23" text-anchor="middle" font-family="Georgia, serif" font-size="9" fill="#8E8A6E" stroke="none">N</text>
  </g>
  <g font-family="Georgia, serif" fill="#3F4A2E" font-size="11" letter-spacing="1.5">
    <text x="28" y="442" opacity=".55">JAIPUR · RAJASTHAN</text>
  </g>
</svg>
`;
writeFileSync(join(root, "assets/map.svg"), map);

console.log("Generated rangoli, divider, corner, leaf, favicon and map artwork.");

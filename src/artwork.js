// Hand-crafted cozy SVG artwork for the customizable café background,
// bottom-left character, and falling work/currency items.

import { OUTFITS_CATALOG, SKIN_TONES, HAIR_COLORS } from './data.js?v=5';

const THEME_PALETTES = {
  morning: {
    wallTop: '#F9EFE0',
    wallBottom: '#EEDBC2',
    woodDark: '#7C5438',
    woodMid: '#A1714F',
    woodLight: '#C59268',
    skyTop: '#CFE8F7',
    skyBottom: '#FFF3D6',
    hillFar: '#A5C2B1',
    hillNear: '#7FA38D',
    sunbeam: 'rgba(255, 232, 168, 0.28)',
    lampGlow: 'rgba(255, 224, 150, 0.35)',
    windowFrame: '#8D6143',
    floor: '#D9B996'
  },
  rainy: {
    wallTop: '#CBD5DF',
    wallBottom: '#B0BECC',
    woodDark: '#514138',
    woodMid: '#6E584B',
    woodLight: '#8E7261',
    skyTop: '#4A5F75',
    skyBottom: '#7E95AB',
    hillFar: '#46586B',
    hillNear: '#354554',
    sunbeam: 'rgba(180, 210, 235, 0.14)',
    lampGlow: 'rgba(255, 198, 108, 0.52)',
    windowFrame: '#4C3D35',
    floor: '#8E786A'
  },
  golden: {
    wallTop: '#F6D3B3',
    wallBottom: '#E7A984',
    woodDark: '#6A3D2B',
    woodMid: '#8F553C',
    woodLight: '#B77353',
    skyTop: '#E57A5F',
    skyBottom: '#FCE09B',
    hillFar: '#A65B5B',
    hillNear: '#7A4248',
    sunbeam: 'rgba(255, 184, 102, 0.34)',
    lampGlow: 'rgba(255, 200, 120, 0.45)',
    windowFrame: '#734231',
    floor: '#BD8463'
  },
  midnight: {
    wallTop: '#242B47',
    wallBottom: '#191E36',
    woodDark: '#2E2228',
    woodMid: '#4A363D',
    woodLight: '#6A4F57',
    skyTop: '#0E1226',
    skyBottom: '#232C54',
    hillFar: '#161C38',
    hillNear: '#10152B',
    sunbeam: 'rgba(130, 155, 255, 0.12)',
    lampGlow: 'rgba(255, 185, 95, 0.56)',
    windowFrame: '#3A2B32',
    floor: '#2F252E'
  },
  christmas: {
    wallTop: '#4A2525',
    wallBottom: '#2F171A',
    woodDark: '#3E2219',
    woodMid: '#633829',
    woodLight: '#8B543F',
    skyTop: '#13233D',
    skyBottom: '#2F4E73',
    hillFar: '#CFE2F2',
    hillNear: '#EAF4FC',
    sunbeam: 'rgba(255, 214, 150, 0.16)',
    lampGlow: 'rgba(255, 198, 108, 0.6)',
    windowFrame: '#4B2A1E',
    floor: '#472821'
  }
};

export function renderCafeScene(themeId = 'morning', activeDecor = []) {
  const p = THEME_PALETTES[themeId] || THEME_PALETTES.morning;
  const has = (id) => activeDecor.includes(id);

  const isMidnight = themeId === 'midnight';
  const isRainy = themeId === 'rainy';
  const isGolden = themeId === 'golden';
  const isChristmas = themeId === 'christmas';

  const windowSkyExtras = isChristmas
    ? `
      <!-- Glowing winter moon & snowflakes outside -->
      <circle cx="230" cy="138" r="22" fill="#FFF7D6" opacity="0.92"/>
      <circle cx="230" cy="138" r="36" fill="#FFE8A3" opacity="0.22"/>
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="135" cy="128" r="3"/><circle cx="172" cy="168" r="2.2"/>
        <circle cx="210" cy="205" r="2.8"/><circle cx="268" cy="162" r="2.4"/>
        <circle cx="325" cy="122" r="3.2"/><circle cx="362" cy="176" r="2.5"/>
        <circle cx="415" cy="140" r="2.8"/><circle cx="445" cy="198" r="2.2"/>
        <circle cx="155" cy="265" r="2.6"/><circle cx="248" cy="278" r="3"/>
        <circle cx="348" cy="260" r="2.4"/><circle cx="426" cy="272" r="2.9"/>
      </g>
      <!-- Distant snowy pine trees & warm cottage glow -->
      <polygon points="145,355 160,310 175,355" fill="#2A5442"/>
      <polygon points="418,348 435,296 452,348" fill="#234939"/>
    `
    : isMidnight
    ? `
      <circle cx="290" cy="145" r="24" fill="#FFF4C2" opacity="0.95"/>
      <circle cx="300" cy="139" r="21" fill="${p.skyTop}"/>
      <g fill="#FFF7D6" opacity="0.85">
        <circle cx="145" cy="120" r="2.2"/><circle cx="195" cy="155" r="1.7"/>
        <circle cx="235" cy="112" r="2.5"/><circle cx="350" cy="130" r="1.8"/>
        <circle cx="400" cy="160" r="2.3"/><circle cx="445" cy="118" r="1.6"/>
        <circle cx="170" cy="210" r="1.4"/><circle cx="370" cy="200" r="1.9"/>
      </g>
    `
    : isGolden
      ? `
        <circle cx="295" cy="255" r="56" fill="#FFE8A3" opacity="0.92"/>
        <circle cx="295" cy="255" r="78" fill="#FFC87C" opacity="0.28"/>
        <ellipse cx="190" cy="165" rx="46" ry="14" fill="#FFD9B3" opacity="0.65"/>
        <ellipse cx="400" cy="185" rx="54" ry="15" fill="#FFD0A6" opacity="0.55"/>
      `
      : isRainy
        ? `
          <g fill="#8DA2B5" opacity="0.65">
            <ellipse cx="195" cy="150" rx="58" ry="20"/>
            <ellipse cx="235" cy="144" rx="42" ry="18"/>
            <ellipse cx="380" cy="175" rx="64" ry="22"/>
          </g>
          <g stroke="#C8DCEB" stroke-width="1.6" opacity="0.55" stroke-linecap="round">
            <line x1="150" y1="130" x2="138" y2="175"/>
            <line x1="210" y1="160" x2="198" y2="210"/>
            <line x1="275" y1="125" x2="262" y2="180"/>
            <line x1="340" y1="145" x2="328" y2="205"/>
            <line x1="415" y1="135" x2="402" y2="190"/>
            <line x1="180" y1="225" x2="168" y2="275"/>
            <line x1="310" y1="230" x2="298" y2="285"/>
            <line x1="435" y1="220" x2="422" y2="270"/>
          </g>
        `
        : `
          <circle cx="385" cy="145" r="34" fill="#FFF7C8" opacity="0.95"/>
          <g fill="#FFFFFF" opacity="0.82">
            <ellipse cx="185" cy="155" rx="42" ry="16"/>
            <ellipse cx="215" cy="148" rx="30" ry="14"/>
            <ellipse cx="345" cy="195" rx="48" ry="15"/>
          </g>
        `;

  const plantsDecor = has('plants')
    ? `
      <g class="cafe-decor-plants">
        <!-- Hanging planter left of window -->
        <line x1="142" y1="0" x2="142" y2="92" stroke="${p.woodDark}" stroke-width="2.5"/>
        <path d="M122 92 Q142 122 162 92 Z" fill="#C97B5A"/>
        <rect x="119" y="86" width="46" height="9" rx="4" fill="#D98D6C"/>
        <g fill="#5B8C5A">
          <ellipse cx="128" cy="108" rx="10" ry="6" transform="rotate(-30 128 108)"/>
          <ellipse cx="155" cy="106" rx="10" ry="6" transform="rotate(28 155 106)"/>
          <ellipse cx="121" cy="128" rx="9" ry="5" transform="rotate(-18 121 128)"/>
          <ellipse cx="163" cy="125" rx="9" ry="5" transform="rotate(22 163 125)"/>
          <ellipse cx="117" cy="148" rx="8" ry="5" transform="rotate(-25 117 148)"/>
          <ellipse cx="169" cy="144" rx="8" ry="5" transform="rotate(18 169 144)"/>
          <ellipse cx="142" cy="116" rx="9" ry="6"/>
        </g>
        <g fill="#79AB74">
          <ellipse cx="136" cy="134" rx="8" ry="5" transform="rotate(-10 136 134)"/>
          <ellipse cx="150" cy="138" rx="8" ry="5" transform="rotate(14 150 138)"/>
          <ellipse cx="143" cy="156" rx="7" ry="4.5"/>
        </g>
        <!-- Potted monstera on right shelf -->
        <rect x="1165" y="218" width="44" height="36" rx="6" fill="#D89A6A"/>
        <path d="M1187 218 Q1162 185 1152 195 Q1168 214 1187 218 Z" fill="#4E7C52"/>
        <path d="M1187 218 Q1212 180 1224 194 Q1206 212 1187 218 Z" fill="#689B66"/>
        <path d="M1187 218 Q1185 170 1198 174 Q1202 200 1187 218 Z" fill="#5A8E5B"/>
      </g>
    `
    : '';

  const fairyLightsDecor = has('fairyLights')
    ? `
      <g class="cafe-fairy-lights">
        <path d="M0 52 Q240 122 480 62 Q760 128 1040 58 Q1240 105 1440 48" fill="none" stroke="${p.woodDark}" stroke-width="2" opacity="0.65"/>
        ${[
          [85, 76], [175, 92], [275, 91], [380, 77], [480, 62],
          [595, 84], [715, 95], [835, 91], [945, 73], [1045, 59],
          [1155, 74], [1265, 76], [1365, 62]
        ].map(([x, y], idx) => `
          <g class="fairy-bulb" style="animation-delay:${(idx * 0.23).toFixed(2)}s">
            <circle cx="${x}" cy="${y}" r="14" fill="#FFD873" opacity="0.28"/>
            <circle cx="${x}" cy="${y}" r="4.5" fill="#FFF1B8"/>
          </g>
        `).join('')}
      </g>
    `
    : '';

  const chalkboardDecor = has('chalkboard')
    ? `
      <g transform="translate(595, 118)">
        <rect x="0" y="0" width="215" height="165" rx="10" fill="${p.woodDark}"/>
        <rect x="10" y="10" width="195" height="145" rx="5" fill="#2A3431"/>
        <text x="107" y="38" text-anchor="middle" fill="#F9E9C8" font-family="Georgia, serif" font-size="16" font-weight="bold" letter-spacing="1.5">${isChristmas ? 'HOLIDAY BREWS' : "TODAY'S BREW"}</text>
        <line x1="34" y1="48" x2="180" y2="48" stroke="#E5C89B" stroke-width="1.2" opacity="0.6"/>
        <text x="26" y="74" fill="#EFE8DA" font-family="monospace" font-size="12">${isChristmas ? 'Peppermint Mocha $5' : 'Oat Honey Latte  $4'}</text>
        <text x="26" y="98" fill="#EFE8DA" font-family="monospace" font-size="12">${isChristmas ? 'Gingerbread Chai $5' : 'Matcha Cloud     $5'}</text>
        <text x="26" y="122" fill="#F7D78C" font-family="monospace" font-size="12">${isChristmas ? 'Yule Cocoa       ★' : 'Prism Espresso   ★'}</text>
        <text x="107" y="144" text-anchor="middle" fill="${isChristmas ? '#F29C9C' : '#9AC4A2'}" font-family="sans-serif" font-size="10" opacity="0.9">${isChristmas ? '❄ warm holiday wishes ❄' : '~ fresh pastries daily ~'}</text>
      </g>
    `
    : '';

  const vinylDecor = has('vinyl')
    ? `
      <g transform="translate(868, 198)">
        <rect x="0" y="28" width="116" height="34" rx="6" fill="#A06540"/>
        <rect x="6" y="34" width="104" height="22" rx="4" fill="#824E2E"/>
        <ellipse cx="48" cy="28" rx="34" ry="12" fill="#1F2229"/>
        <g class="vinyl-disc">
          <ellipse cx="48" cy="28" rx="28" ry="9" fill="none" stroke="#393E4A" stroke-width="1.5"/>
          <ellipse cx="48" cy="28" rx="11" ry="4" fill="#D97852"/>
          <circle cx="48" cy="28" r="2" fill="#FFF"/>
        </g>
        <!-- Tonearm -->
        <line x1="94" y1="22" x2="66" y2="27" stroke="#E5D5C0" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="94" cy="22" r="5" fill="#C4B09A"/>
        <!-- Tiny floating music note -->
        <text x="102" y="12" fill="#F5C97B" font-size="15" class="float-note">♪</text>
      </g>
    `
    : '';

  const pastryCaseDecor = has('pastryCase')
    ? `
      <g transform="translate(890, 412)">
        <rect x="0" y="64" width="150" height="14" rx="4" fill="${p.woodDark}"/>
        <path d="M10 64 Q10 6 75 6 Q140 6 140 64 Z" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.55)" stroke-width="2.5"/>
        <!-- Croissants & berry tart -->
        <ellipse cx="46" cy="54" rx="20" ry="11" fill="#D98A43"/>
        <path d="M32 54 Q46 42 60 54" fill="none" stroke="#A65E22" stroke-width="2"/>
        <ellipse cx="95" cy="55" rx="18" ry="10" fill="#E6A962"/>
        <circle cx="95" cy="46" r="5" fill="#C84B59"/>
        <circle cx="88" cy="48" r="4" fill="#D95D6B"/>
        <circle cx="102" cy="48" r="4" fill="#D95D6B"/>
        <circle cx="75" cy="6" r="5" fill="rgba(255,255,255,0.75)"/>
      </g>
    `
    : '';

  const catDecor = has('cat')
    ? `
      <g class="cafe-cat" transform="translate(652, 434)">
        <!-- Tail gently wagging -->
        <path class="cat-tail" d="M88 38 Q112 22 106 8" fill="none" stroke="#E59856" stroke-width="8" stroke-linecap="round"/>
        <!-- Curled calico body -->
        <ellipse cx="48" cy="36" rx="42" ry="22" fill="#FAF3E6"/>
        <ellipse cx="62" cy="30" rx="18" ry="13" fill="#E59856"/>
        <ellipse cx="32" cy="38" rx="14" ry="10" fill="#4E3B31"/>
        <!-- Head -->
        <circle cx="24" cy="24" r="17" fill="#FAF3E6"/>
        <path d="M12 12 L10 -1 L22 8 Z" fill="#4E3B31"/>
        <path d="M27 8 L38 -1 L37 13 Z" fill="#E59856"/>
        <!-- Closed sleepy happy eyes -->
        <path d="M15 24 Q19 28 22 24" fill="none" stroke="#3B2A22" stroke-width="2" stroke-linecap="round"/>
        <path d="M26 24 Q30 28 33 24" fill="none" stroke="#3B2A22" stroke-width="2" stroke-linecap="round"/>
        <circle cx="24" cy="28" r="1.8" fill="#E58B8B"/>
        <!-- Zzz -->
        <text x="-8" y="8" fill="${isMidnight ? '#FCE7A2' : '#7A5B47'}" font-size="13" font-family="sans-serif" opacity="0.8" class="cat-zzz">z</text>
      </g>
    `
    : '';

  const neonSign = isMidnight
    ? `
      <g transform="translate(1078, 128)">
        <rect x="0" y="0" width="124" height="44" rx="10" fill="#181C32" stroke="#FF9B71" stroke-width="2.5"/>
        <text x="62" y="28" text-anchor="middle" fill="#FFD6A5" font-family="Georgia, serif" font-size="16" font-weight="bold" letter-spacing="2">OPEN</text>
      </g>
    `
    : '';

  const christmasSceneExtras = isChristmas
    ? `
      <!-- Snow drifts piled along window sill & mullions -->
      <path d="M112 243 Q195 233 288 243" fill="none" stroke="#F2F8FD" stroke-width="7" stroke-linecap="round" opacity="0.88"/>
      <path d="M303 243 Q395 234 478 243" fill="none" stroke="#F2F8FD" stroke-width="7" stroke-linecap="round" opacity="0.88"/>
      <path d="M102 385 Q200 373 295 384 Q392 374 488 385" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.92"/>

      <!-- Festive Holiday Wreath on Upper Right Wall -->
      <g transform="translate(1285, 152)">
        <circle cx="0" cy="0" r="36" fill="none" stroke="#245C3E" stroke-width="16"/>
        <circle cx="0" cy="0" r="36" fill="none" stroke="#367A54" stroke-width="8" stroke-dasharray="10 8"/>
        <circle cx="-18" cy="-26" r="4" fill="#D9383A"/>
        <circle cx="22" cy="-22" r="4" fill="#F4C553"/>
        <circle cx="30" cy="10" r="4" fill="#D9383A"/>
        <circle cx="-28" cy="12" r="4" fill="#F4C553"/>
        <!-- Crimson velvet bow -->
        <path d="M0 28 L-18 18 L-14 38 Z" fill="#C92A35"/>
        <path d="M0 28 L18 18 L14 38 Z" fill="#C92A35"/>
        <path d="M-4 32 L-11 54 L0 48 Z" fill="#A61E28"/>
        <path d="M4 32 L11 54 L0 48 Z" fill="#A61E28"/>
        <circle cx="0" cy="29" r="6" fill="#E03E49"/>
      </g>

      <!-- Overhead Evergreen Pine Garland with Bows & Colored Holiday Bulbs -->
      <g class="christmas-garland">
        <path d="M0 32 Q180 96 360 36 Q540 98 720 36 Q900 98 1080 36 Q1260 96 1440 32" fill="none" stroke="#23573A" stroke-width="18" stroke-linecap="round"/>
        <path d="M0 32 Q180 96 360 36 Q540 98 720 36 Q900 98 1080 36 Q1260 96 1440 32" fill="none" stroke="#377B54" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
        ${[360, 720, 1080].map((bx) => `
          <g transform="translate(${bx}, 38)">
            <polygon points="0,0 -15,-9 -12,10" fill="#D6333F"/>
            <polygon points="0,0 15,-9 12,10" fill="#D6333F"/>
            <circle cx="0" cy="0" r="5" fill="#F4C553"/>
          </g>
        `).join('')}
        ${[
          [95, 58, '#FF5C5C'], [185, 68, '#FFD966'], [275, 56, '#6CE09C'],
          [450, 58, '#FFD966'], [540, 68, '#FF5C5C'], [630, 56, '#7CC4FF'],
          [810, 58, '#6CE09C'], [900, 68, '#FFD966'], [990, 56, '#FF5C5C'],
          [1170, 58, '#7CC4FF'], [1260, 68, '#FF5C5C'], [1350, 56, '#FFD966']
        ].map(([lx, ly, col], idx) => `
          <g class="fairy-bulb" style="animation-delay:${(idx * 0.21).toFixed(2)}s">
            <circle cx="${lx}" cy="${ly}" r="13" fill="${col}" opacity="0.32"/>
            <circle cx="${lx}" cy="${ly}" r="4.8" fill="${col}"/>
          </g>
        `).join('')}
      </g>

      <!-- Glowing Cozy Christmas Tree Beside the Café Window -->
      <g class="cafe-christmas-tree" transform="translate(432, 232)">
        <!-- Wrapped Holiday Gift Boxes & Tree Trunk -->
        <rect x="66" y="340" width="28" height="44" rx="4" fill="#5A3322"/>
        <rect x="22" y="352" width="38" height="32" rx="4" fill="#C9343E"/>
        <rect x="38" y="352" width="6" height="32" fill="#F5C96B"/>
        <rect x="22" y="365" width="38" height="6" fill="#F5C96B"/>
        <rect x="98" y="358" width="34" height="26" rx="4" fill="#377B54"/>
        <rect x="112" y="358" width="5" height="26" fill="#F8EFE2"/>

        <!-- Layered Pine Boughs -->
        <polygon points="80,26 14,148 146,148" fill="#1F5238"/>
        <polygon points="80,92 4,238 156,238" fill="#255F41"/>
        <polygon points="80,168 -10,344 170,344" fill="#1D4C34"/>

        <!-- Soft Golden String Garlands Across Tree -->
        <path d="M48 118 Q82 136 114 114" fill="none" stroke="#F8D57E" stroke-width="3" stroke-dasharray="5 5"/>
        <path d="M28 198 Q82 224 132 192" fill="none" stroke="#F8D57E" stroke-width="3.2" stroke-dasharray="6 5"/>
        <path d="M12 288 Q82 320 150 282" fill="none" stroke="#F8D57E" stroke-width="3.5" stroke-dasharray="6 5"/>

        <!-- Ornaments & Twinkling Tree Bulbs -->
        <circle cx="64" cy="96" r="6" fill="#E03E49"/>
        <circle cx="96" cy="128" r="6.5" fill="#F5C451"/>
        <circle cx="52" cy="176" r="7" fill="#F5C451"/>
        <circle cx="106" cy="182" r="6.5" fill="#E03E49"/>
        <circle cx="78" cy="222" r="6" fill="#7CC4FF"/>
        <circle cx="38" cy="268" r="7.5" fill="#E03E49"/>
        <circle cx="84" cy="278" r="7" fill="#F5C451"/>
        <circle cx="124" cy="266" r="7" fill="#6CE09C"/>
        <circle cx="56" cy="318" r="6.5" fill="#F5C451"/>
        <circle cx="112" cy="318" r="7.5" fill="#E03E49"/>

        <!-- Glowing Star Topper -->
        <circle cx="80" cy="22" r="26" fill="#FFE694" opacity="0.36" class="fairy-bulb"/>
        <polygon points="80,0 86,15 102,16 90,26 94,42 80,33 66,42 70,26 58,16 74,15" fill="#FFD966" stroke="#F59E0B" stroke-width="1.5"/>
      </g>

      <!-- Countertop Evergreen Swag -->
      <path d="M580 510 Q670 546 760 510 Q850 546 940 510 Q1030 546 1120 510 Q1210 546 1300 510 Q1370 538 1440 510" fill="none" stroke="#23573A" stroke-width="12" stroke-linecap="round"/>
      ${[760, 940, 1120, 1300].map((cx) => `
        <circle cx="${cx}" cy="512" r="6" fill="#D6333F"/>
      `).join('')}
    `
    : '';

  return `
    <svg class="cafe-scene-svg" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.wallTop}"/>
          <stop offset="100%" stop-color="${p.wallBottom}"/>
        </linearGradient>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.skyTop}"/>
          <stop offset="100%" stop-color="${p.skyBottom}"/>
        </linearGradient>
        <radialGradient id="lampGlowGrad" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stop-color="${p.lampGlow}"/>
          <stop offset="100%" stop-color="rgba(255,220,150,0)"/>
        </radialGradient>
        <clipPath id="cafeWindowClip">
          <path d="M105 390 L105 170 Q105 78 295 78 Q485 78 485 170 L485 390 Z"/>
        </clipPath>
      </defs>

      <!-- Wall backdrop -->
      <rect width="1440" height="820" fill="url(#wallGrad)"/>

      <!-- Subtle cozy wainscoting planks -->
      <rect x="0" y="470" width="1440" height="350" fill="${p.floor}" opacity="0.42"/>
      <line x1="0" y1="470" x2="1440" y2="470" stroke="${p.woodMid}" stroke-width="6"/>

      <!-- Large Arched Café Window (Left-Center) -->
      <g>
        <path d="M105 390 L105 170 Q105 78 295 78 Q485 78 485 170 L485 390 Z" fill="url(#skyGrad)"/>
        <g clip-path="url(#cafeWindowClip)">
          ${windowSkyExtras}
          <!-- Distant cozy town silhouette / hills -->
          <path d="M90 360 Q180 285 280 330 Q395 270 500 345 L500 400 L90 400 Z" fill="${p.hillFar}"/>
          <path d="M90 380 Q210 325 320 365 Q415 330 500 375 L500 400 L90 400 Z" fill="${p.hillNear}"/>
          <!-- Distant café awnings / roofs -->
          <rect x="160" y="330" width="42" height="55" fill="${p.hillNear}" opacity="0.85"/>
          <rect x="345" y="318" width="52" height="65" fill="${p.hillNear}" opacity="0.85"/>
        </g>
        <!-- Window Mullions & Arch Frame -->
        <path d="M105 390 L105 170 Q105 78 295 78 Q485 78 485 170 L485 390 Z" fill="none" stroke="${p.windowFrame}" stroke-width="14"/>
        <line x1="295" y1="80" x2="295" y2="390" stroke="${p.windowFrame}" stroke-width="8"/>
        <line x1="105" y1="245" x2="485" y2="245" stroke="${p.windowFrame}" stroke-width="8"/>
        <!-- Window sill -->
        <rect x="88" y="386" width="414" height="18" rx="6" fill="${p.woodDark}"/>
      </g>

      <!-- Diagonal Sunbeam / Moonlight Shaft -->
      <polygon points="105,390 485,180 780,720 260,780" fill="${p.sunbeam}"/>

      <!-- Wooden Wall Shelves (Right-Center) -->
      <g>
        <rect x="855" y="254" width="380" height="14" rx="5" fill="${p.woodDark}"/>
        <rect x="880" y="268" width="12" height="16" fill="${p.woodMid}"/>
        <rect x="1196" y="268" width="12" height="16" fill="${p.woodMid}"/>
        <!-- Decorative ceramic jars & coffee bags on shelf -->
        <rect x="1008" y="210" width="32" height="44" rx="5" fill="#E3B786"/>
        <rect x="1012" y="204" width="24" height="8" rx="3" fill="${p.woodDark}"/>
        <rect x="1052" y="218" width="28" height="36" rx="4" fill="#9BB09D"/>
        <rect x="1056" y="212" width="20" height="7" rx="3" fill="${p.woodDark}"/>
        <rect x="1090" y="224" width="24" height="30" rx="5" fill="#D98972"/>
        <!-- Stacked mugs -->
        <rect x="1126" y="232" width="22" height="22" rx="4" fill="#FBF5EB"/>
        <path d="M1148 237 Q1156 243 1148 249" fill="none" stroke="#FBF5EB" stroke-width="3"/>
      </g>

      ${chalkboardDecor}
      ${vinylDecor}
      ${neonSign}

      <!-- Back Café Espresso Counter -->
      <g>
        <rect x="570" y="486" width="870" height="24" rx="5" fill="${p.woodDark}"/>
        <rect x="582" y="510" width="858" height="200" fill="${p.woodMid}"/>
        <!-- Vertical wood paneling -->
        ${[630, 700, 770, 840, 910, 980, 1050, 1120, 1190, 1260, 1330, 1400].map(x => `
          <line x1="${x}" y1="512" x2="${x}" y2="700" stroke="${p.woodDark}" stroke-width="3" opacity="0.45"/>
        `).join('')}

        <!-- Espresso Machine on Counter -->
        <g transform="translate(1075, 396)">
          <rect x="0" y="20" width="125" height="70" rx="10" fill="#B8C2C8"/>
          <rect x="8" y="28" width="109" height="18" rx="4" fill="#7D8A94"/>
          <rect x="16" y="52" width="93" height="32" rx="4" fill="#465057"/>
          <rect x="26" y="48" width="22" height="10" rx="2" fill="#32393E"/>
          <rect x="74" y="48" width="22" height="10" rx="2" fill="#32393E"/>
          <!-- Tiny espresso cup -->
          <rect x="31" y="70" width="14" height="12" rx="3" fill="#FFF7EB"/>
          <!-- Top cups -->
          <rect x="20" y="6" width="18" height="14" rx="3" fill="#F8EBD7"/>
          <rect x="46" y="6" width="18" height="14" rx="3" fill="#E8B98A"/>
          <rect x="72" y="6" width="18" height="14" rx="3" fill="#9CB39E"/>
        </g>

        ${pastryCaseDecor}
        ${catDecor}
      </g>

      <!-- Hanging Warm Pendant Lamps -->
      <g>
        ${[680, 1045].map((cx) => `
          <line x1="${cx}" y1="0" x2="${cx}" y2="88" stroke="${p.woodDark}" stroke-width="3"/>
          <ellipse cx="${cx}" cy="135" rx="115" ry="95" fill="url(#lampGlowGrad)"/>
          <path d="M${cx - 34} 102 Q${cx} 72 ${cx + 34} 102 Z" fill="${p.woodDark}"/>
          <ellipse cx="${cx}" cy="102" rx="34" ry="7" fill="#FFE6A3"/>
        `).join('')}
      </g>

      ${plantsDecor}
      ${fairyLightsDecor}
      ${christmasSceneExtras}
    </svg>
  `;
}

export function renderCharacterSvg(config, mood = 'idle') {
  const outfit = OUTFITS_CATALOG.find(o => o.id === config.outfit) || OUTFITS_CATALOG[0];
  const skin = SKIN_TONES.find(s => s.id === config.skinTone) || SKIN_TONES[1];
  const hair = HAIR_COLORS.find(h => h.id === config.hairColor) || HAIR_COLORS[0];

  // Facial expressions
  let eyesSvg = `
    <circle cx="98" cy="112" r="4.2" fill="#2D201B"/>
    <circle cx="99.3" cy="110.5" r="1.4" fill="#FFFFFF"/>
    <circle cx="122" cy="112" r="4.2" fill="#2D201B"/>
    <circle cx="123.3" cy="110.5" r="1.4" fill="#FFFFFF"/>
  `;
  let mouthSvg = `<path d="M106 125 Q111 130 116 125" fill="none" stroke="#6E3F35" stroke-width="2.4" stroke-linecap="round"/>`;
  let moodBadge = '';

  if (mood === 'happy') {
    eyesSvg = `
      <path d="M92 113 Q98 106 104 113" fill="none" stroke="#2D201B" stroke-width="3" stroke-linecap="round"/>
      <path d="M116 113 Q122 106 128 113" fill="none" stroke="#2D201B" stroke-width="3" stroke-linecap="round"/>
    `;
    mouthSvg = `<path d="M104 123 Q111 133 118 123 Z" fill="#D9746B"/>`;
    moodBadge = `<text x="152" y="76" font-size="20" class="char-emote">✨</text>`;
  } else if (mood === 'oops') {
    eyesSvg = `
      <path d="M94 109 L102 115 M102 109 L94 115" stroke="#2D201B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M118 109 L126 115 M126 109 L118 115" stroke="#2D201B" stroke-width="2.5" stroke-linecap="round"/>
    `;
    mouthSvg = `<ellipse cx="111" cy="126" rx="4.5" ry="5" fill="#B55B52"/>`;
    moodBadge = `<path d="M148 86 Q154 96 148 102 Q142 96 148 86 Z" fill="#89C4F4"/>`;
  } else if (mood === 'typing') {
    eyesSvg = `
      <circle cx="100" cy="113" r="4" fill="#2D201B"/>
      <circle cx="101.2" cy="111.7" r="1.3" fill="#FFFFFF"/>
      <circle cx="124" cy="113" r="4" fill="#2D201B"/>
      <circle cx="125.2" cy="111.7" r="1.3" fill="#FFFFFF"/>
    `;
    mouthSvg = `<path d="M107 125 Q112 128 117 124" fill="none" stroke="#6E3F35" stroke-width="2.4" stroke-linecap="round"/>`;
  }

  // Headwear / Hair top layer
  let headwearSvg = '';
  if (config.headwear === 'bun') {
    headwearSvg = `
      <circle cx="88" cy="54" r="17" fill="${hair.hex}"/>
      <path d="M77 52 Q88 45 99 52" fill="none" stroke="${hair.highlight}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M78 66 Q88 71 98 66" fill="none" stroke="#E8B87D" stroke-width="3.5" stroke-linecap="round"/>
    `;
  } else if (config.headwear === 'beanie') {
    headwearSvg = `
      <path d="M72 95 Q74 52 108 52 Q142 52 144 95 Z" fill="#C97B4B"/>
      <rect x="69" y="84" width="78" height="15" rx="7" fill="#A65E34"/>
      <line x1="84" y1="84" x2="84" y2="99" stroke="#8A4B27" stroke-width="2"/>
      <line x1="100" y1="84" x2="100" y2="99" stroke="#8A4B27" stroke-width="2"/>
      <line x1="116" y1="84" x2="116" y2="99" stroke="#8A4B27" stroke-width="2"/>
      <line x1="132" y1="84" x2="132" y2="99" stroke="#8A4B27" stroke-width="2"/>
      <circle cx="108" cy="48" r="8" fill="#E39D6D"/>
    `;
  } else if (config.headwear === 'beret') {
    headwearSvg = `
      <ellipse cx="104" cy="72" rx="44" ry="18" transform="rotate(-10 104 72)" fill="#9E3B52"/>
      <path d="M98 54 L103 45" stroke="#7A293C" stroke-width="4" stroke-linecap="round"/>
      <path d="M68 83 Q106 72 142 82" fill="none" stroke="#7A293C" stroke-width="4"/>
    `;
  } else if (config.headwear === 'headphones') {
    headwearSvg = `
      <path d="M67 110 Q67 56 108 56 Q149 56 149 110" fill="none" stroke="#F6EBDC" stroke-width="9" stroke-linecap="round"/>
      <!-- Cute cat ears on headband -->
      <polygon points="78,66 86,48 96,60" fill="#F6EBDC" stroke="#DFC8AE" stroke-width="2"/>
      <polygon points="82,63 86,53 92,60" fill="#F2A9A9"/>
      <polygon points="138,66 130,48 120,60" fill="#F6EBDC" stroke="#DFC8AE" stroke-width="2"/>
      <polygon points="134,63 130,53 124,60" fill="#F2A9A9"/>
      <rect x="59" y="96" width="15" height="29" rx="7" fill="#E8C089"/>
      <rect x="141" y="96" width="15" height="29" rx="7" fill="#E8C089"/>
    `;
  } else if (config.headwear === 'glasses') {
    headwearSvg = `
      <g stroke="#D9A34A" stroke-width="2.6" fill="rgba(255,255,255,0.2)">
        <circle cx="98" cy="112" r="10.5"/>
        <circle cx="122" cy="112" r="10.5"/>
        <line x1="108.5" y1="112" x2="111.5" y2="112"/>
        <line x1="76" y1="110" x2="87.5" y2="112"/>
      </g>
    `;
  } else if (config.headwear === 'sprout') {
    headwearSvg = `
      <path d="M108 66 Q108 46 116 42" fill="none" stroke="#5A8F58" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="101" cy="49" rx="10" ry="6" transform="rotate(-25 101 49)" fill="#76B570"/>
      <ellipse cx="120" cy="48" rx="10" ry="6" transform="rotate(20 120 48)" fill="#5E9C5A"/>
    `;
  }

  // Apron straps for Barista Apron outfit
  const outfitDetailSvg = config.outfit === 'barista-apron'
    ? `
      <rect x="82" y="156" width="54" height="58" rx="8" fill="${outfit.primary}"/>
      <line x1="90" y1="142" x2="90" y2="162" stroke="${outfit.secondary}" stroke-width="5"/>
      <line x1="128" y1="142" x2="128" y2="162" stroke="${outfit.secondary}" stroke-width="5"/>
      <rect x="94" y="176" width="30" height="18" rx="4" fill="${outfit.secondary}"/>
    `
    : `
      <path d="M90 144 Q109 162 128 144" fill="none" stroke="${outfit.detail}" stroke-width="5" stroke-linecap="round"/>
      <line x1="109" y1="158" x2="109" y2="210" stroke="${outfit.secondary}" stroke-width="2.5" opacity="0.6"/>
    `;

  // Desk Companion (left side of laptop on desk)
  let companionSvg = '';
  if (config.companion === 'matcha') {
    companionSvg = `
      <g transform="translate(215, 165)">
        <rect x="4" y="12" width="26" height="36" rx="5" fill="#E8F5E9" stroke="#C5DFC7" stroke-width="1.5"/>
        <rect x="6" y="22" width="22" height="24" rx="3" fill="#7EA96F"/>
        <rect x="6" y="14" width="22" height="10" rx="2" fill="#F8F3E6"/>
        <rect x="10" y="18" width="6" height="6" rx="1" fill="#FFFFFF" opacity="0.7"/>
        <rect x="18" y="20" width="6" height="6" rx="1" fill="#FFFFFF" opacity="0.7"/>
        <line x1="20" y1="0" x2="17" y2="26" stroke="#5A7D52" stroke-width="3" stroke-linecap="round"/>
      </g>
    `;
  } else if (config.companion === 'boba') {
    companionSvg = `
      <g transform="translate(215, 164)">
        <path d="M5 14 L29 14 L26 49 L8 49 Z" fill="#E9CBA7" stroke="#D1AA80" stroke-width="1.5"/>
        <ellipse cx="17" cy="14" rx="12" ry="3.5" fill="#FFF7EB"/>
        <circle cx="12" cy="43" r="2.8" fill="#3B261C"/>
        <circle cx="18" cy="44" r="2.8" fill="#3B261C"/>
        <circle cx="23" cy="42" r="2.8" fill="#3B261C"/>
        <circle cx="15" cy="37" r="2.6" fill="#3B261C"/>
        <circle cx="21" cy="36" r="2.6" fill="#3B261C"/>
        <line x1="17" y1="-2" x2="17" y2="30" stroke="#D87A68" stroke-width="4" stroke-linecap="round"/>
      </g>
    `;
  } else if (config.companion === 'croissant') {
    companionSvg = `
      <g transform="translate(206, 186)">
        <ellipse cx="26" cy="24" rx="24" ry="8" fill="#F8F2E7" stroke="#DFD3C0" stroke-width="1.5"/>
        <ellipse cx="26" cy="18" rx="17" ry="10" fill="#DE8E42"/>
        <path d="M15 18 Q26 8 37 18" fill="none" stroke="#B26524" stroke-width="2.2"/>
        <path d="M21 11 Q26 18 22 25" fill="none" stroke="#B26524" stroke-width="1.8"/>
      </g>
    `;
  } else if (config.companion === 'succulent') {
    companionSvg = `
      <g transform="translate(214, 172)">
        <path d="M7 22 L29 22 L25 42 L11 42 Z" fill="#D57D5E"/>
        <rect x="5" y="18" width="26" height="6" rx="2" fill="#E69273"/>
        <ellipse cx="18" cy="14" rx="7" ry="9" fill="#6AA16B"/>
        <ellipse cx="10" cy="16" rx="6" ry="7" transform="rotate(-30 10 16)" fill="#588D5A"/>
        <ellipse cx="26" cy="16" rx="6" ry="7" transform="rotate(30 26 16)" fill="#7EB57D"/>
        <circle cx="15" cy="31" r="1.2" fill="#4E2B1E"/>
        <circle cx="21" cy="31" r="1.2" fill="#4E2B1E"/>
        <path d="M16.5 33.5 Q18 35 19.5 33.5" fill="none" stroke="#4E2B1E" stroke-width="1.2"/>
      </g>
    `;
  } else {
    // Classic steaming latte
    companionSvg = `
      <g transform="translate(212, 174)">
        <path class="mug-steam" d="M13 4 Q10 -4 14 -10" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        <path class="mug-steam" d="M22 2 Q25 -6 21 -12" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.6" style="animation-delay:0.5s"/>
        <path d="M6 12 L28 12 L26 36 Q25 40 17 40 Q9 40 8 36 Z" fill="#FFF8EE" stroke="#E0D1BC" stroke-width="1.5"/>
        <path d="M28 17 Q36 17 36 25 Q36 32 27 32" fill="none" stroke="#FFF8EE" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="17" cy="12" rx="11" ry="3.2" fill="#C98A5B"/>
      </g>
    `;
  }

  return `
    <svg class="character-svg mood-${mood}" viewBox="0 0 280 250" xmlns="http://www.w3.org/2000/svg">
      <!-- Cozy chair back -->
      <rect x="34" y="114" width="22" height="106" rx="10" fill="#6F4B34"/>
      <rect x="38" y="122" width="14" height="90" rx="6" fill="#8B6246"/>

      <!-- Character back hair -->
      <ellipse cx="104" cy="108" rx="40" ry="44" fill="${hair.hex}"/>

      <!-- Torso / Sweater -->
      <g class="char-body">
        <path d="M62 212 Q64 145 109 144 Q154 145 156 212 Z" fill="${outfit.primary}"/>
        ${outfitDetailSvg}

        <!-- Neck -->
        <rect x="99" y="132" width="18" height="18" rx="7" fill="${skin.shade}"/>

        <!-- Head -->
        <g class="char-head">
          <circle cx="109" cy="105" r="34" fill="${skin.hex}"/>
          <!-- Ears -->
          <circle cx="75" cy="108" r="6" fill="${skin.hex}"/>
          <!-- Rosy cheeks -->
          <ellipse cx="89" cy="119" rx="5.5" ry="3.2" fill="#F29B91" opacity="0.52"/>
          <ellipse cx="131" cy="119" rx="5.5" ry="3.2" fill="#F29B91" opacity="0.52"/>
          <!-- Front hair bangs -->
          <path d="M74 102 Q76 68 110 68 Q142 68 143 99 Q131 85 118 89 Q104 82 88 92 Q80 94 74 102 Z" fill="${hair.hex}"/>
          <path d="M90 77 Q108 71 124 78" fill="none" stroke="${hair.highlight}" stroke-width="2.8" stroke-linecap="round" opacity="0.6"/>
          ${eyesSvg}
          ${mouthSvg}
          ${headwearSvg}
        </g>

        <!-- Arms typing toward laptop -->
        <g class="char-hands">
          <path d="M76 174 Q94 198 134 198" fill="none" stroke="${outfit.primary}" stroke-width="18" stroke-linecap="round"/>
          <circle cx="140" cy="198" r="8" fill="${skin.hex}"/>
          <circle cx="152" cy="200" r="7.5" fill="${skin.hex}"/>
        </g>
      </g>

      <!-- Warm Wooden Corner Desk -->
      <rect x="8" y="210" width="264" height="22" rx="8" fill="#8C5D3C"/>
      <rect x="12" y="210" width="256" height="8" rx="4" fill="#AE7952"/>
      <rect x="28" y="232" width="18" height="20" fill="#6A452B"/>
      <rect x="234" y="232" width="18" height="20" fill="#6A452B"/>

      <!-- Open Laptop on Desk -->
      <g transform="translate(136, 152)">
        <!-- Screen glow when typing -->
        <polygon class="laptop-glow" points="48,4 2,14 2,58 48,58" fill="rgba(255, 241, 189, 0.28)"/>
        <!-- Lid -->
        <path d="M44 4 L62 4 L52 56 L36 56 Z" fill="#E6DFD5" stroke="#BFB5A8" stroke-width="2"/>
        <!-- Cute coffee bean sticker on lid -->
        <ellipse cx="52" cy="30" rx="5" ry="7" transform="rotate(15 52 30)" fill="#8B5A3C"/>
        <!-- Base -->
        <rect x="2" y="53" width="54" height="7" rx="3" fill="#CFC7BC"/>
      </g>

      <!-- Desk Companion -->
      ${companionSvg}
      ${moodBadge}
    </svg>
  `;
}

export function renderItemIcon(itemKind, subtype) {
  if (itemKind === 'currency') {
    if (subtype === 'tipjar') {
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <rect x="10" y="5" width="16" height="5" rx="2" fill="#B45309"/>
          <path d="M8 11 Q6 14 6 24 Q6 31 18 31 Q30 31 30 24 Q30 14 28 11 Z" fill="#FCD34D" stroke="#B45309" stroke-width="2"/>
          <text x="18" y="25" text-anchor="middle" fill="#92400E" font-size="13" font-weight="bold">$</text>
        </svg>
      `;
    }
    if (subtype === 'goldbean') {
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <ellipse cx="18" cy="18" rx="11" ry="14" transform="rotate(-20 18 18)" fill="#FBBF24" stroke="#92400E" stroke-width="2"/>
          <path d="M14 7 Q20 18 22 29" fill="none" stroke="#92400E" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="13" cy="12" r="2.2" fill="#FEF3C7"/>
        </svg>
      `;
    }
    // Espresso Gold Coin
    return `
      <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
        <circle cx="18" cy="18" r="13" fill="#FBBF24" stroke="#B45309" stroke-width="2.2"/>
        <circle cx="18" cy="18" r="9.5" fill="none" stroke="#FEF08A" stroke-width="1.5"/>
        <text x="18" y="23" text-anchor="middle" fill="#92400E" font-size="14" font-weight="bold">★</text>
      </svg>
    `;
  }

  // Work-related tasks
  switch (subtype) {
    case 'email':
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <rect x="4" y="8" width="28" height="20" rx="3.5" fill="#FFFFFF" stroke="#4A7C9B" stroke-width="2"/>
          <path d="M5 10 L18 20 L31 10" fill="none" stroke="#4A7C9B" stroke-width="2" stroke-linejoin="round"/>
        </svg>
      `;
    case 'ticket':
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <rect x="7" y="5" width="22" height="26" rx="3" fill="#FFF7ED" stroke="#C05621" stroke-width="2"/>
          <line x1="12" y1="12" x2="24" y2="12" stroke="#C05621" stroke-width="2" stroke-linecap="round"/>
          <line x1="12" y1="18" x2="22" y2="18" stroke="#DD8453" stroke-width="2" stroke-linecap="round"/>
          <line x1="12" y1="24" x2="19" y2="24" stroke="#DD8453" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
    case 'sheet':
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <rect x="6" y="5" width="24" height="26" rx="3" fill="#F0FDF4" stroke="#3B7A57" stroke-width="2"/>
          <line x1="6" y1="13" x2="30" y2="13" stroke="#3B7A57" stroke-width="1.6"/>
          <line x1="15" y1="13" x2="15" y2="31" stroke="#86B89A" stroke-width="1.6"/>
          <line x1="6" y1="22" x2="30" y2="22" stroke="#86B89A" stroke-width="1.6"/>
        </svg>
      `;
    case 'calendar':
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <rect x="5" y="8" width="26" height="23" rx="3.5" fill="#FDF2F8" stroke="#9B4D7E" stroke-width="2"/>
          <rect x="5" y="8" width="26" height="7" rx="2" fill="#9B4D7E"/>
          <circle cx="13" cy="21" r="2" fill="#9B4D7E"/>
          <circle cx="21" cy="21" r="2" fill="#C97BAE"/>
          <circle cx="13" cy="26" r="2" fill="#C97BAE"/>
        </svg>
      `;
    case 'memo':
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="4" fill="#FAF0E6" stroke="#8B5E3C" stroke-width="2"/>
          <path d="M12 14 L24 14 M12 19 L24 19 M12 24 L18 24" stroke="#8B5E3C" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
    default:
      // Sticky Note
      return `
        <svg viewBox="0 0 36 36" class="item-icon-svg" aria-hidden="true">
          <path d="M6 6 L30 6 L30 23 L23 30 L6 30 Z" fill="#FDE68A" stroke="#D69E2E" stroke-width="2" stroke-linejoin="round"/>
          <path d="M23 30 L23 23 L30 23" fill="#F59E0B" opacity="0.45"/>
          <line x1="11" y1="14" x2="24" y2="14" stroke="#B7791F" stroke-width="2" stroke-linecap="round"/>
          <line x1="11" y1="20" x2="20" y2="20" stroke="#B7791F" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
  }
}

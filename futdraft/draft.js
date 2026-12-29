
// ==================== CLUB CRESTS & AUTHENTIC KIT PATTERNS ====================
const CLUB_COLORS = {
  "Real Madrid": ["#ffffff", "#d4af37", "RM", "solid"],
  "FC Barcelona": ["#a50044", "#004d98", "FCB", "stripes"],
  "Atlético Madrid": ["#cb3524", "#ffffff", "ATM", "stripes"],
  "Athletic Bilbao": ["#dc2626", "#ffffff", "ATH", "stripes"],
  "Real Sociedad": ["#0067b1", "#ffffff", "RSO", "stripes"],
  "Villarreal": ["#fde047", "#1e3a8a", "VIL", "solid"],
  "Real Betis": ["#16a34a", "#ffffff", "BET", "stripes"],
  "Manchester City": ["#6cabdd", "#1c2c5b", "MCI", "solid"],
  "Arsenal": ["#ef0107", "#ffffff", "ARS", "arsenal"],
  "Liverpool": ["#c8102e", "#f6eb61", "LIV", "solid"],
  "Chelsea": ["#034694", "#dba111", "CHE", "solid"],
  "Manchester United": ["#da291c", "#111827", "MUN", "solid"],
  "Tottenham Hotspur": ["#f8fafc", "#132257", "TOT", "solid"],
  "Newcastle United": ["#111827", "#ffffff", "NEW", "stripes"],
  "Aston Villa": ["#670e36", "#95bfe5", "AVL", "arsenal"],
  "Brighton": ["#0057b8", "#ffffff", "BHA", "stripes"],
  "Bayern München": ["#dc052d", "#ffffff", "FCB", "solid"],
  "Borussia Dortmund": ["#fde047", "#111827", "BVB", "solid"],
  "Bayer 04 Leverkusen": ["#e32221", "#111111", "B04", "solid"],
  "RB Leipzig": ["#ffffff", "#dd0741", "RBL", "arsenal"],
  "Eintracht Frankfurt": ["#111111", "#dc2626", "SGE", "stripes"],
  "VfB Stuttgart": ["#ffffff", "#dc2626", "VFB", "hoop"],
  "Inter": ["#0068a8", "#111111", "INT", "stripes"],
  "AC Milan": ["#fb090b", "#111111", "ACM", "stripes"],
  "Juventus": ["#f8fafc", "#111111", "JUV", "stripes"],
  "Napoli": ["#159bd7", "#ffffff", "NAP", "solid"],
  "AS Roma": ["#8e1f2f", "#f0bc42", "ROM", "solid"],
  "Atalanta": ["#1e71b8", "#111111", "ATA", "stripes"],
  "Lazio": ["#7dd3fc", "#ffffff", "LAZ", "solid"],
  "Paris Saint-Germain": ["#002b5c", "#da291c", "PSG", "hoop"],
  "AS Monaco": ["#e51b22", "#ffffff", "ASM", "half"],
  "Olympique de Marseille": ["#ffffff", "#2faee0", "OM", "solid"],
  "Lille": ["#e01e13", "#1d2951", "LOSC", "solid"],
  "Olympique Lyonnais": ["#ffffff", "#1d4ed8", "OL", "hoop"],
  "Galatasaray": ["#a90432", "#fdb913", "GS", "half"],
  "Fenerbahçe": ["#002d72", "#ffed00", "FB", "stripes"],
  "Beşiktaş": ["#ffffff", "#111111", "BJK", "stripes"],
  "Trabzonspor": ["#800020", "#6cabdd", "TS", "stripes"],
  "Başakşehir": ["#f97316", "#1e3a8a", "BFK", "solid"],
  "Samsunspor": ["#dc2626", "#ffffff", "SAM", "stripes"],
  "Göztepe": ["#facc15", "#dc2626", "GÖZ", "stripes"],
  "Ajax": ["#ffffff", "#d2122e", "AJX", "hoop"],
  "PSV": ["#ed1c24", "#ffffff", "PSV", "stripes"],
  "Feyenoord": ["#dc2626", "#ffffff", "FEY", "half"],
  "Benfica": ["#e20a17", "#ffffff", "SLB", "solid"],
  "FC Porto": ["#00428c", "#ffffff", "FCP", "stripes"],
  "Sporting CP": ["#008057", "#ffffff", "SCP", "stripes"],
  "Al-Nassr": ["#facc15", "#1e3a8a", "NSR", "solid"],
  "Al-Hilal": ["#00529f", "#ffffff", "HIL", "solid"],
  "Al-Ittihad": ["#facc15", "#111111", "ITT", "stripes"],
  "Al-Ahli": ["#15803d", "#ffffff", "AHL", "solid"],
  "Inter Miami": ["#f472b6", "#111111", "MIA", "solid"],
  "ICON": ["#fef3c7", "#b45309", "ICN", "solid"],
  "Hero": ["#be123c", "#fde047", "HRO", "solid"]
};

function getClubBadgeSVG(club, rarity, size = 15) {
  const crests = {
    "Real Madrid": `<circle cx="12" cy="12" r="9.5" fill="#ffffff" stroke="#d4af37" stroke-width="1.8"/><path d="M7 10H17M12 5V18" stroke="#1e3a8a" stroke-width="2"/><circle cx="12" cy="6" r="2.2" fill="#eab308"/>`,
    "FC Barcelona": `<path d="M4 4H20V12.5C20 17.5 16.5 21 12 22.3C7.5 21 4 17.5 4 12.5V4Z" fill="#a50044" stroke="#edbb00" stroke-width="1.6"/><path d="M5 5H19V11H5V5Z" fill="#004d98"/><path d="M7 12V19M10 12V20.8M13 12V20.8M16 12V19" stroke="#edbb00" stroke-width="1.5"/>`,
    "Manchester City": `<circle cx="12" cy="12" r="9.5" fill="#6cabdd" stroke="#1c2c5b" stroke-width="2"/><path d="M7 9.5L12 6.8L17 9.5L15 15.5H9L7 9.5Z" fill="#ffffff" stroke="#1c2c5b" stroke-width="1.2"/>`,
    "Liverpool": `<path d="M5 3H19V13C19 18 15.8 21.2 12 22.4C8.2 21.2 5 18 5 13V3Z" fill="#c8102e" stroke="#f6eb61" stroke-width="1.6"/><path d="M12 7L14.2 13L12 18L9.8 13L12 7Z" fill="#f6eb61"/>`,
    "Arsenal": `<path d="M5 4H19V13C19 18 15.8 21 12 22.3C8.2 21 5 18 5 13V4Z" fill="#ef0107" stroke="#ffffff" stroke-width="1.5"/><rect x="9.5" y="7" width="5" height="9" rx="1" fill="#ffffff" stroke="#063672" stroke-width="1"/>`,
    "Chelsea": `<circle cx="12" cy="12" r="9.5" fill="#034694" stroke="#ffffff" stroke-width="1.8"/><path d="M12 6.5L15.5 12L12 17.5L8.5 12L12 6.5Z" fill="#dba111"/>`,
    "Bayern München": `<circle cx="12" cy="12" r="9.5" fill="#dc052d" stroke="#ffffff" stroke-width="1.8"/><path d="M6.5 6.5H17.5V17.5H6.5V6.5Z" fill="#0066b2"/><path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="#ffffff" stroke-width="1.6"/>`,
    "Inter": `<circle cx="12" cy="12" r="9.5" fill="#0f172a" stroke="#d4af37" stroke-width="1.8"/><path d="M7 6L17 18M17 6L7 18" stroke="#0068a8" stroke-width="2.4"/><path d="M12 5V19" stroke="#d4af37" stroke-width="1.8"/>`,
    "AC Milan": `<path d="M5 3.5H19V13C19 17.8 15.8 21 12 22.3C8.2 21 5 17.8 5 13V3.5Z" fill="#fb090b" stroke="#111111" stroke-width="1.6"/><path d="M8.5 4V20.5M12 4V22M15.5 4V20.5" stroke="#111111" stroke-width="2"/>`,
    "Juventus": `<path d="M6 3.5H18V13C18 17.8 15.2 21 12 22.3C8.8 21 6 17.8 6 13V3.5Z" fill="#111111" stroke="#ffffff" stroke-width="1.6"/><path d="M9.5 5L14.5 19M14.5 5L9.5 19" stroke="#ffffff" stroke-width="2"/>`,
    "Galatasaray": `<circle cx="12" cy="12" r="9.5" fill="#a90432" stroke="#fdb913" stroke-width="2"/><path d="M4.5 5.5L19.5 18.5" stroke="#fdb913" stroke-width="3.2"/>`,
    "Fenerbahçe": `<path d="M5 4H19V13C19 18 15.8 21 12 22.3C8.2 21 5 18 5 13V4Z" fill="#002d72" stroke="#ffed00" stroke-width="1.8"/><path d="M6 5H18V12.5H6V5Z" fill="#ffed00"/><circle cx="12" cy="12" r="2.5" fill="#e30613"/>`,
    "Beşiktaş": `<path d="M5 4H19V13C19 18 15.8 21 12 22.3C8.2 21 5 18 5 13V4Z" fill="#111111" stroke="#ffffff" stroke-width="1.8"/><rect x="9.5" y="6" width="5" height="12" fill="#ffffff"/>`,
    "Trabzonspor": `<path d="M5 4H19V13C19 18 15.8 21 12 22.3C8.2 21 5 18 5 13V4Z" fill="#800020" stroke="#6cabdd" stroke-width="1.8"/><path d="M12 4V22" stroke="#6cabdd" stroke-width="3.2"/>`,
    "Paris Saint-Germain": `<circle cx="12" cy="12" r="9.5" fill="#004170" stroke="#da291c" stroke-width="2"/><path d="M12 5L15.5 12L12 19L8.5 12Z" fill="#ffffff"/>`,
    "ICON": `<polygon points="12,2 14.8,8.5 22,9.2 16.5,14 18.2,21 12,17.2 5.8,21 7.5,14 2,9.2 9.2,8.5" fill="#facc15" stroke="#78350f" stroke-width="1.3"/>`,
    "Hero": `<path d="M12 2L20 6V13C20 18 16.5 21.2 12 22.5C7.5 21.2 4 18 4 13V6L12 2Z" fill="#e11d48" stroke="#fda4af" stroke-width="1.5"/><circle cx="12" cy="12" r="3.5" fill="#fde047"/>`
  };
  if (crests[club]) return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="vertical-align:middle; flex-shrink:0;">${crests[club]}</svg>`;
  const col = CLUB_COLORS[club] || ["#0f766e", "#facc15", club.slice(0, 2).toUpperCase()];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="vertical-align:middle; flex-shrink:0;">
    <path d="M4.5 4H19.5V12.8C19.5 17.6 16.3 21 12 22.3C7.7 21 4.5 17.6 4.5 12.8V4Z" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.7"/>
    <text x="12" y="15" text-anchor="middle" font-size="6.2" font-weight="900" fill="#ffffff" stroke="#000" stroke-width="0.3">${col[2]}</text>
  </svg>`;
}

// ==================== HIGH-CLARITY PLAYER MINIFACE PORTRAIT GENERATOR ====================
const STAR_LIKENESS = {
  'Kylian Mbappé': { skin: '#9f6b4e', hair: '#151313', style: 'buzz', beard: 'none', smile: true },
  'Erling Haaland': { skin: '#f7cfb2', hair: '#e8c87d', style: 'longband', beard: 'none' },
  'Lamine Yamal': { skin: '#aa7657', hair: '#171414', tips: '#e5c165', style: 'curls', beard: 'none' },
  'Vinícius Júnior': { skin: '#7c4d36', hair: '#121010', style: 'fade', beard: 'goatee', smile: true },
  'Jude Bellingham': { skin: '#8d5b42', hair: '#141212', style: 'hightop', beard: 'stubble' },
  'Victor Osimhen': { skin: '#6e432e', hair: '#eab308', style: 'buzz', beard: 'none', mask: true },
  'Mohamed Salah': { skin: '#b77f5c', hair: '#181414', style: 'afro', beard: 'full' },
  'Harry Kane': { skin: '#f4c7a5', hair: '#9a7148', style: 'sidepart', beard: 'stubble' },
  'Rodri': { skin: '#e3b28e', hair: '#3b281e', style: 'sidepart', beard: 'none' },
  'Pedri': { skin: '#e6b592', hair: '#2a1e17', style: 'crop', beard: 'stubble' },
  'Thibaut Courtois': { skin: '#f1c4a3', hair: '#4a3525', style: 'sidepart', beard: 'stubble' },
  'Lionel Messi': { skin: '#eab996', hair: '#4a3222', style: 'sidepart', beard: 'full' },
  'Cristiano Ronaldo': { skin: '#d19c78', hair: '#1d1714', style: 'quiff', beard: 'none', smile: true },
  'Cole Palmer': { skin: '#f6ceb2', hair: '#d4b275', style: 'crop', beard: 'none' },
  'Virgil van Dijk': { skin: '#ad7a59', hair: '#181414', style: 'bun', beard: 'goatee' },
  'Florian Wirtz': { skin: '#f5cbb0', hair: '#8d6340', style: 'crop', beard: 'none' },
  'Jamal Musiala': { skin: '#a37153', hair: '#171414', style: 'curls', beard: 'none' },
  'Bukayo Saka': { skin: '#82523a', hair: '#121010', style: 'fade', beard: 'none', smile: true },
  'Michael Olise': { skin: '#98664a', hair: '#161313', style: 'dreads', beard: 'goatee' },
  'Ousmane Dembélé': { skin: '#7d4e37', hair: '#151212', style: 'buzz', beard: 'stubble' },
  'Khvicha Kvaratskhelia': { skin: '#ecc09f', hair: '#231b17', style: 'messy', beard: 'full' },
  'Arda Güler': { skin: '#eab996', hair: '#231a15', style: 'messy', beard: 'none', smile: true },
  'Hakan Çalhanoğlu': { skin: '#d7a27e', hair: '#221814', style: 'quiff', beard: 'stubble' },
  'Kenan Yıldız': { skin: '#ecc09d', hair: '#2b1e18', style: 'quiff', beard: 'none' },
  'Orkun Kökçü': { skin: '#e8b895', hair: '#3a271c', style: 'crop', beard: 'full' },
  'Rafa Silva': { skin: '#ddb08e', hair: '#251c17', style: 'sidepart', beard: 'full' },
  'Anderson Talisca': { skin: '#9d6a4c', hair: '#eab308', style: 'fade', beard: 'goatee' },
  'N\'Golo Kanté': { skin: '#6b402c', hair: '#111111', style: 'bald', beard: 'none', smile: true },
  'Leroy Sané': { skin: '#9f6d4f', hair: '#161313', style: 'afro', beard: 'goatee' },
  'Barış Alper Yılmaz': { skin: '#eab998', hair: '#8c633e', style: 'quiff', beard: 'stubble' },
  'Uğurcan Çakır': { skin: '#ecc0a1', hair: '#38281e', style: 'sidepart', beard: 'stubble' },
  'Zinedine Zidane': { skin: '#e5b592', hair: '#2b201a', style: 'bald', beard: 'stubble' },
  'Ronaldinho': { skin: '#996548', hair: '#141111', style: 'longband', beard: 'none', smile: true },
  'Ronaldo Nazário': { skin: '#b47f5d', hair: '#151212', style: 'bald', beard: 'none', smile: true },
  'Pelé': { skin: '#744631', hair: '#121010', style: 'buzz', beard: 'none', smile: true },
  'Diego Maradona': { skin: '#c99470', hair: '#161313', style: 'afro', beard: 'none' },
  'Lev Yashin': { skin: '#f1c5a5', hair: '#2c221c', style: 'cap', beard: 'none' },
  'Gheorghe Hagi': { skin: '#eab996', hair: '#36261c', style: 'sidepart', beard: 'none' },
  'Alex de Souza': { skin: '#b78360', hair: '#1c1613', style: 'bald', beard: 'none', smile: true },
  'Rafael Leão': { skin: '#744631', hair: '#141111', style: 'dreads', beard: 'goatee', smile: true },
  'Mason Greenwood': { skin: '#9f6c4e', hair: '#151212', style: 'fade', beard: 'stubble' },
  'Dušan Vlahović': { skin: '#ecc09d', hair: '#2a1f19', style: 'quiff', beard: 'stubble' },
  'Romelu Lukaku': { skin: '#673d29', hair: '#121010', style: 'bald', beard: 'full' }
};

function darkenHex(hex, factor = 0.8) {
  const c = hex.replace('#', '');
  if (c.length !== 6) return '#8d5b42';
  const r = Math.round(parseInt(c.slice(0, 2), 16) * factor);
  const g = Math.round(parseInt(c.slice(2, 4), 16) * factor);
  const b = Math.round(parseInt(c.slice(4, 6), 16) * factor);
  return `rgb(${r},${g},${b})`;
}

function getPlayerPortraitSVG(player, size = 54) {
  const baseName = player.baseName || player.name.replace(/\s*\((TOTY|TOTS|TOTW|ICON|HERO)\)\s*/i, '').trim();
  const preset = STAR_LIKENESS[baseName] || {};
  const skins = ['#f6ceb0', '#ecc09d', '#ddb08c', '#c6906b', '#a67252', '#89583d', '#6f432d'];
  const hairs = ['#151313', '#271c16', '#463020', '#7c5637', '#cfa968', '#1c1b20'];
  const styles = ['sidepart', 'crop', 'quiff', 'curls', 'fade', 'messy', 'buzz'];
  const beards = ['none', 'stubble', 'none', 'goatee', 'full', 'none'];

  const skin = preset.skin || skins[(player.id * 7 + 2) % skins.length];
  const skinShadow = darkenHex(skin, 0.82);
  const hair = preset.hair || hairs[(player.id * 5 + 1) % hairs.length];
  const style = preset.style || styles[(player.id * 11) % styles.length];
  const beard = preset.beard || beards[(player.id * 13) % beards.length];
  const smile = preset.smile ?? (player.id % 3 === 0);

  const clubInfo = CLUB_COLORS[player.club] || ['#1d4ed8', '#ffffff', 'FC', 'solid'];
  const c1 = player.pos === 'GK' && player.club !== 'ICON' ? '#10b981' : clubInfo[0];
  const c2 = clubInfo[1];
  const pattern = clubInfo[3] || 'solid';

  // Kit pattern overlay
  let kitPattern = '';
  if (pattern === 'stripes') {
    kitPattern = `<path d="M27 72V98M37 70V98M55 70V98M65 72V98" stroke="${c2}" stroke-width="5.2" opacity="0.92"/>`;
  } else if (pattern === 'half') {
    kitPattern = `<path d="M46 69H79L82 98H46Z" fill="${c2}" opacity="0.95"/>`;
  } else if (pattern === 'hoop') {
    kitPattern = `<rect x="37" y="69" width="18" height="29" fill="${c2}" opacity="0.9"/>`;
  } else if (pattern === 'arsenal') {
    kitPattern = `<path d="M12 98C14 80 19 73 28 71L28 98ZM80 98C78 80 73 73 64 71L64 98Z" fill="${c2}" opacity="0.95"/>`;
  }

  // Distinct hair silhouettes
  let hairBack = '', hairFront = '';
  if (style === 'longband') {
    hairBack = `<path d="M20 38C16 55 18 70 24 74H68C74 70 76 55 72 38Z" fill="${hair}"/>`;
    hairFront = `<path d="M23 33C24 16 34 10 46 10C58 10 68 16 69 33C60 25 32 25 23 33Z" fill="${hair}"/><rect x="23" y="27" width="46" height="4.5" rx="2" fill="#ffffff"/>`;
  } else if (style === 'afro') {
    hairBack = `<circle cx="46" cy="29" r="26" fill="${hair}"/>`;
    hairFront = `<path d="M23 35C25 22 35 17 46 17C57 17 67 22 69 35C59 27 33 27 23 35Z" fill="${hair}"/>`;
  } else if (style === 'bun') {
    hairBack = `<circle cx="46" cy="9" r="7" fill="${hair}"/>`;
    hairFront = `<path d="M23 35C24 17 33 11 46 11C59 11 68 17 69 35C59 25 33 25 23 35Z" fill="${hair}"/>`;
  } else if (style === 'curls') {
    const tipCol = preset.tips || hair;
    hairFront = `<path d="M22 36C20 20 30 10 46 10C62 10 72 20 70 36C61 26 31 26 22 36Z" fill="${hair}"/>
      <g fill="${tipCol}"><circle cx="27" cy="21" r="5.2"/><circle cx="36" cy="14" r="5.5"/><circle cx="46" cy="13" r="5.8"/><circle cx="56" cy="14" r="5.5"/><circle cx="65" cy="21" r="5.2"/></g>`;
  } else if (style === 'hightop' || style === 'dreads') {
    hairFront = `<path d="M25 34V16C25 11 33 8 46 8C59 8 67 11 67 16V34C58 26 34 26 25 34Z" fill="${hair}"/>`;
  } else if (style === 'quiff') {
    hairFront = `<path d="M23 36C22 18 31 7 49 8C64 9 70 18 69 35C60 24 34 25 23 36Z" fill="${hair}"/>`;
  } else if (style === 'messy') {
    hairFront = `<path d="M22 36C21 18 31 10 46 10C61 10 71 18 70 36L64 28L57 32L49 26L41 32L33 27Z" fill="${hair}"/>`;
  } else if (style === 'bald') {
    hairFront = '';
  } else if (style === 'cap') {
    hairFront = `<path d="M21 31C22 15 33 10 46 10C59 10 70 15 71 31Z" fill="#1e293b"/><path d="M19 30H73L68 35H24Z" fill="#0f172a"/>`;
  } else if (style === 'buzz' || style === 'fade') {
    hairFront = `<path d="M24 34C25 18 34 12 46 12C58 12 67 18 68 34C59 25 33 25 24 34Z" fill="${hair}" opacity="0.9"/>`;
  } else {
    // sidepart / crop
    hairFront = `<path d="M23 36C22 18 32 10 46 10C61 10 70 18 69 36C61 25 42 23 23 36Z" fill="${hair}"/>`;
  }

  // Facial hair
  let beardSVG = '';
  if (beard === 'full') {
    beardSVG = `<path d="M26 51C27 64 35 72 46 72C57 72 65 64 66 51L62 51C60 60 54 65 46 65C38 65 32 60 30 51Z" fill="${hair}" opacity="0.9"/>
      <path d="M38 58Q46 55 54 58" stroke="${hair}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
  } else if (beard === 'goatee') {
    beardSVG = `<path d="M39 58Q46 55.5 53 58" stroke="${hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M40 65Q46 72 52 65L50 70Q46 73 42 70Z" fill="${hair}" opacity="0.9"/>`;
  } else if (beard === 'stubble') {
    beardSVG = `<path d="M28 53C30 64 37 70 46 70C55 70 62 64 64 53C60 62 54 66 46 66C38 66 32 62 28 53Z" fill="${hair}" opacity="0.28"/>`;
  }

  const maskSVG = preset.mask
    ? `<path d="M25 39H67L64 55L53 57L46 52L39 57L28 55Z" fill="#111827" opacity="0.92"/><ellipse cx="36.5" cy="45.5" rx="5.5" ry="3.8" fill="${skin}"/><ellipse cx="55.5" cy="45.5" rx="5.5" ry="3.8" fill="${skin}"/>`
    : '';

  const mouthSVG = smile
    ? `<path d="M39 60.5Q46 66 53 60.5Z" fill="#ffffff" stroke="#7c2d12" stroke-width="1.2"/>`
    : `<path d="M40 61.5Q46 64 52 61.5" fill="none" stroke="#6b2f1d" stroke-width="1.9" stroke-linecap="round"/>`;

  return `<svg width="${size}" height="${Math.round(size * 1.05)}" viewBox="0 0 92 98" style="filter:drop-shadow(0 3px 5px rgba(0,0,0,.42)); overflow:visible;" aria-label="${player.name}">
    ${hairBack}
    <!-- Neck & Jersey -->
    <g clip-path="inset(0 round 4px)">
      <path d="M11 98C13 79 22 71 36 69L46 76L56 69C70 71 79 79 81 98Z" fill="${c1}" stroke="#0b1324" stroke-width="1.8"/>
      ${kitPattern}
      <path d="M35 69L46 79L57 69" fill="none" stroke="${c2}" stroke-width="2.6"/>
    </g>
    <path d="M38 60V72Q46 78 54 72V60Z" fill="${skinShadow}"/>
    <!-- Ears -->
    <ellipse cx="23.5" cy="46" rx="3.8" ry="6.8" fill="${skinShadow}"/>
    <ellipse cx="68.5" cy="46" rx="3.8" ry="6.8" fill="${skinShadow}"/>
    <!-- Clean Bright Face Contour -->
    <path d="M24 36C24 17 33 13 46 13C59 13 68 17 68 36L66 53C64 64 56 71 46 71C36 71 28 64 26 53Z" fill="${skin}" stroke="${skinShadow}" stroke-width="1.3"/>
    ${maskSVG}
    ${hairFront}
    <!-- Crisp Eyebrows -->
    <path d="M30.5 39.5Q36.5 37 41.5 39.5M50.5 39.5Q55.5 37 61.5 39.5" fill="none" stroke="${hair}" stroke-width="2.3" stroke-linecap="round"/>
    <!-- High-Contrast Clear Eyes with White Sclera & Catchlight -->
    <ellipse cx="36.5" cy="45.5" rx="4.4" ry="3.1" fill="#ffffff" stroke="#1e1b18" stroke-width="0.9"/>
    <ellipse cx="55.5" cy="45.5" rx="4.4" ry="3.1" fill="#ffffff" stroke="#1e1b18" stroke-width="0.9"/>
    <circle cx="36.8" cy="45.5" r="2.1" fill="#1c1917"/>
    <circle cx="55.8" cy="45.5" r="2.1" fill="#1c1917"/>
    <circle cx="37.6" cy="44.7" r="0.8" fill="#ffffff"/>
    <circle cx="56.6" cy="44.7" r="0.8" fill="#ffffff"/>
    <!-- Clean Nose -->
    <path d="M46 45V53.5Q46 55.8 48.5 55" fill="none" stroke="${skinShadow}" stroke-width="1.9" stroke-linecap="round"/>
    ${beardSVG}
    ${mouthSVG}
  </svg>`;
}

function getManagerPortraitSVG(mgr, size = 38) {
  const skins = ["#f4c29f", "#e5b28a", "#c68642", "#9c6644", "#f8d5b8"];
  const hairs = ["#1e293b", "#cbd5e1", "#3f2310", "#64748b", "#09090b"];
  const suits = ["#0f172a", "#1e293b", "#18181b", "#1e3a8a", "#064e3b"];
  const skin = skins[mgr.idx % skins.length];
  const hair = hairs[(mgr.idx * 2) % hairs.length];
  const suit = suits[(mgr.idx * 3) % suits.length];
  return `<svg width="${size}" height="${size}" viewBox="0 0 56 56">
    <circle cx="28" cy="28" r="25" fill="rgba(255,255,255,0.09)" stroke="#facc15" stroke-width="1.5"/>
    <path d="M13 51C14.5 39 20.5 36.5 28 36.5C35.5 36.5 41.5 39 43 51Z" fill="${suit}"/>
    <polygon points="23.5,37 32.5,37 28,48" fill="#ffffff"/>
    <polygon points="26.8,38.5 29.2,38.5 29.5,47 28,49 26.5,47" fill="#dc2626"/>
    <ellipse cx="28" cy="23.5" rx="8.6" ry="9.8" fill="${skin}"/>
    <path d="M19.2 21.5C19.6 14 23.5 12 28 12C32.5 12 36.4 14 36.8 21.5C33.5 17.5 22.5 17.5 19.2 21.5Z" fill="${hair}"/>
    <circle cx="24.5" cy="23.5" r="1.5" fill="#0f172a"/><circle cx="31.5" cy="23.5" r="1.5" fill="#0f172a"/>
    <path d="M24.8 28.5Q28 30.2 31.2 28.5" fill="none" stroke="#6b2f1d" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}

// ==================== TRANSFERMARKT 2026-2027 SEASON VERIFIED PLAYER DATABASE ====================
// Tuple: [name, pos, rating, club, league, nation, altPositionsArray, optionalRarity]
const RAW_FC27_PLAYERS = [
  // ===== TOTY (TEAM OF THE YEAR — 2026-27 CLUBS) =====
  ["Kylian Mbappé (TOTY)", "ST", 97, "Real Madrid", "LaLiga", "Fransa", ["LW"], "toty"],
  ["Erling Haaland (TOTY)", "ST", 97, "Manchester City", "Premier League", "Norveç", [], "toty"],
  ["Lamine Yamal (TOTY)", "RW", 96, "FC Barcelona", "LaLiga", "İspanya", ["RM"], "toty"],
  ["Jude Bellingham (TOTY)", "CAM", 96, "Real Madrid", "LaLiga", "İngiltere", ["CM"], "toty"],
  ["Rodri (TOTY)", "CDM", 96, "FC Barcelona", "LaLiga", "İspanya", ["CM"], "toty"],
  ["Vinícius Júnior (TOTY)", "LW", 95, "Real Madrid", "LaLiga", "Brezilya", ["ST"], "toty"],
  ["Ousmane Dembélé (TOTY)", "ST", 95, "Paris Saint-Germain", "Ligue 1", "Fransa", ["RW","LW"], "toty"],
  ["Harry Kane (TOTY)", "ST", 95, "Bayern München", "Bundesliga", "İngiltere", ["CF"], "toty"],
  ["Virgil van Dijk (TOTY)", "CB", 95, "Liverpool", "Premier League", "Hollanda", [], "toty"],
  ["William Saliba (TOTY)", "CB", 94, "Arsenal", "Premier League", "Fransa", [], "toty"],
  ["Thibaut Courtois (TOTY)", "GK", 94, "Real Madrid", "LaLiga", "Belçika", [], "toty"],
  ["Achraf Hakimi (TOTY)", "RB", 94, "Paris Saint-Germain", "Ligue 1", "Fas", ["RWB"], "toty"],
  ["Pedri (TOTY)", "CM", 94, "FC Barcelona", "LaLiga", "İspanya", ["CAM"], "toty"],
  ["Nuno Mendes (TOTY)", "LB", 93, "Paris Saint-Germain", "Ligue 1", "Portekiz", ["LWB"], "toty"],

  // ===== TOTS (TEAM OF THE SEASON — 2026-27 CLUBS) =====
  ["Michael Olise (TOTS)", "RW", 94, "Bayern München", "Bundesliga", "Fransa", ["RM","CAM"], "tots"],
  ["Florian Wirtz (TOTS)", "CAM", 94, "Liverpool", "Premier League", "Almanya", ["RW","LW"], "tots"],
  ["Cole Palmer (TOTS)", "CAM", 94, "Chelsea", "Premier League", "İngiltere", ["RW"], "tots"],
  ["Bukayo Saka (TOTS)", "RW", 93, "Arsenal", "Premier League", "İngiltere", ["RM"], "tots"],
  ["Lautaro Martínez (TOTS)", "ST", 93, "Inter", "Serie A", "Arjantin", ["CF"], "tots"],
  ["Victor Osimhen (TOTS)", "ST", 93, "Galatasaray", "Süper Lig", "Nijerya", [], "tots"],
  ["Rafael Leão (TOTS)", "LW", 93, "Galatasaray", "Süper Lig", "Portekiz", ["LM","ST"], "tots"],
  ["Mohamed Salah (TOTS)", "RW", 92, "Trabzonspor", "Süper Lig", "Mısır", ["RM"], "tots"],
  ["Enzo Fernández (TOTS)", "CM", 92, "Manchester City", "Premier League", "Arjantin", ["CDM"], "tots"],
  ["Julián Álvarez (TOTS)", "ST", 92, "Atlético Madrid", "LaLiga", "Arjantin", ["CF","CAM"], "tots"],
  ["Bradley Barcola (TOTS)", "LW", 92, "Liverpool", "Premier League", "Fransa", ["RW"], "tots"],
  ["Alessandro Bastoni (TOTS)", "CB", 92, "Inter", "Serie A", "İtalya", [], "tots"],
  ["Vitinha (TOTS)", "CM", 93, "Paris Saint-Germain", "Ligue 1", "Portekiz", ["CDM"], "tots"],
  ["Mason Greenwood (TOTS)", "RW", 91, "Fenerbahçe", "Süper Lig", "İngiltere", ["ST"], "tots"],
  ["Dušan Vlahović (TOTS)", "ST", 91, "Beşiktaş", "Süper Lig", "Sırbistan", [], "tots"],

  // ===== ICONS & HEROES =====
  ["Pelé", "CF", 96, "ICON", "ICON", "Brezilya", ["ST","CAM"], "icon"],
  ["Diego Maradona", "CAM", 96, "ICON", "ICON", "Arjantin", ["CF"], "icon"],
  ["Ronaldo Nazário", "ST", 95, "ICON", "ICON", "Brezilya", [], "icon"],
  ["Zinedine Zidane", "CAM", 95, "ICON", "ICON", "Fransa", ["CM"], "icon"],
  ["Johan Cruyff", "CF", 94, "ICON", "ICON", "Hollanda", ["ST","CAM"], "icon"],
  ["Ronaldinho", "LW", 94, "ICON", "ICON", "Brezilya", ["CAM","LM"], "icon"],
  ["Paolo Maldini", "CB", 94, "ICON", "ICON", "İtalya", ["LB"], "icon"],
  ["Lev Yashin", "GK", 94, "ICON", "ICON", "Rusya", [], "icon"],
  ["Thierry Henry", "ST", 93, "ICON", "ICON", "Fransa", ["LW"], "icon"],
  ["Cafu", "RB", 93, "ICON", "ICON", "Brezilya", ["RWB"], "icon"],
  ["Lothar Matthäus", "CDM", 93, "ICON", "ICON", "Almanya", ["CM","CB"], "icon"],
  ["Roberto Carlos", "LB", 92, "ICON", "ICON", "Brezilya", ["LWB"], "icon"],
  ["Patrick Vieira", "CDM", 92, "ICON", "ICON", "Fransa", ["CM"], "icon"],
  ["Xavi", "CM", 92, "ICON", "ICON", "İspanya", [], "icon"],
  ["Andrés Iniesta", "CM", 92, "ICON", "ICON", "İspanya", ["CAM"], "icon"],
  ["Gianluigi Buffon", "GK", 92, "ICON", "ICON", "İtalya", [], "icon"],
  ["Gheorghe Hagi", "CAM", 91, "ICON", "ICON", "Romanya", ["RW"], "icon"],
  ["Toni Kroos", "CM", 91, "ICON", "ICON", "Almanya", ["CDM"], "icon"],
  ["Sergio Ramos", "CB", 91, "ICON", "ICON", "İspanya", ["RB"], "icon"],
  ["Didier Drogba", "ST", 91, "ICON", "ICON", "Fildişi Sahili", [], "icon"],
  ["Gareth Bale", "RW", 91, "ICON", "ICON", "Galler", ["RM","ST"], "icon"],
  ["Kaká", "CAM", 91, "ICON", "ICON", "Brezilya", ["CF"], "icon"],
  ["Alex de Souza", "CAM", 90, "Hero", "Süper Lig", "Brezilya", ["CM"], "hero"],
  ["Wesley Sneijder", "CAM", 90, "Hero", "Süper Lig", "Hollanda", ["CM"], "hero"],
  ["Ricardo Quaresma", "RW", 89, "Hero", "Süper Lig", "Portekiz", ["RM","LW"], "hero"],
  ["Atiba Hutchinson", "CDM", 88, "Hero", "Süper Lig", "Kanada", ["CM","RB"], "hero"],
  ["Yaya Touré", "CDM", 90, "Hero", "Premier League", "Fildişi Sahili", ["CM"], "hero"],
  ["Lúcio", "CB", 90, "Hero", "Bundesliga", "Brezilya", [], "hero"],
  ["Eden Hazard", "LW", 90, "Hero", "Premier League", "Belçika", ["LM","CAM"], "hero"],

  // ===== GALATASARAY (2026-2027 TRANSFERMARKT) =====
  ["Victor Osimhen", "ST", 86, "Galatasaray", "Süper Lig", "Nijerya", []],
  ["Rafael Leão", "LW", 86, "Galatasaray", "Süper Lig", "Portekiz", ["LM","ST"]],
  ["İlkay Gündoğan", "CM", 82, "Galatasaray", "Süper Lig", "Almanya", ["CAM","CDM"]],
  ["Lucas Torreira", "CDM", 82, "Galatasaray", "Süper Lig", "Uruguay", ["CM"]],
  ["Uğurcan Çakır", "GK", 81, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Davinson Sánchez", "CB", 81, "Galatasaray", "Süper Lig", "Kolombiya", []],
  ["Leroy Sané", "RW", 81, "Galatasaray", "Süper Lig", "Almanya", ["RM","LW"]],
  ["Gabriel Sara", "CM", 81, "Galatasaray", "Süper Lig", "Brezilya", ["CAM","CDM"]],
  ["Barış Alper Yılmaz", "RW", 80, "Galatasaray", "Süper Lig", "Türkiye", ["LW","RM","LM"]],
  ["Wilfried Singo", "RB", 80, "Galatasaray", "Süper Lig", "Fildişi Sahili", ["CB"]],
  ["Aleksey Batrakov", "CAM", 80, "Galatasaray", "Süper Lig", "Rusya", ["CM"]],
  ["Abdülkerim Bardakcı", "CB", 79, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Sacha Boey", "RB", 79, "Galatasaray", "Süper Lig", "Fransa", ["RWB"]],
  ["Yunus Akgün", "RW", 79, "Galatasaray", "Süper Lig", "Türkiye", ["CAM","LW","RM"]],
  ["Mario Lemina", "CDM", 78, "Galatasaray", "Süper Lig", "Gabon", ["CM"]],
  ["Roland Sallai", "RM", 78, "Galatasaray", "Süper Lig", "Macaristan", ["RW","RB"]],
  ["Ismail Jakobs", "LB", 77, "Galatasaray", "Süper Lig", "Senegal", ["LWB"]],
  ["El Chadaille Bitshiabu", "CB", 76, "Galatasaray", "Süper Lig", "Fransa", []],
  ["Kaan Ayhan", "RB", 76, "Galatasaray", "Süper Lig", "Türkiye", ["CDM","CB"]],
  ["Lesley Ugochukwu", "CDM", 75, "Galatasaray", "Süper Lig", "Fransa", ["CM"]],
  ["Eren Elmalı", "LB", 75, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Deniz Gül", "ST", 74, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Günay Güvenç", "GK", 73, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Renato Nhaga", "CM", 72, "Galatasaray", "Süper Lig", "Gine-Bissau", ["CDM"]],
  ["Kazımcan Karataş", "LB", 69, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Eyüp Aydın", "CDM", 68, "Galatasaray", "Süper Lig", "Türkiye", ["CM"]],
  ["Can Armando Güner", "LW", 67, "Galatasaray", "Süper Lig", "Türkiye", ["RW"]],
  ["Arda Ünyay", "CB", 66, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Jankat Yılmaz", "GK", 65, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Berat Luş", "LW", 64, "Galatasaray", "Süper Lig", "Türkiye", ["LM"]],

  // ===== FENERBAHÇE (2026-2027 TRANSFERMARKT) =====
  ["Mason Greenwood", "RW", 84, "Fenerbahçe", "Süper Lig", "İngiltere", ["ST","RM"]],
  ["Romelu Lukaku", "ST", 83, "Fenerbahçe", "Süper Lig", "Belçika", []],
  ["N'Golo Kanté", "CDM", 83, "Fenerbahçe", "Süper Lig", "Fransa", ["CM"]],
  ["Ederson", "GK", 83, "Fenerbahçe", "Süper Lig", "Brezilya", []],
  ["Nathan Aké", "CB", 82, "Fenerbahçe", "Süper Lig", "Hollanda", ["LB"]],
  ["Marco Asensio", "CAM", 82, "Fenerbahçe", "Süper Lig", "İspanya", ["RW","RM"]],
  ["Milan Škriniar", "CB", 81, "Fenerbahçe", "Süper Lig", "Slovakya", []],
  ["Mattéo Guendouzi", "CM", 81, "Fenerbahçe", "Süper Lig", "Fransa", ["CDM"]],
  ["Anderson Talisca", "CAM", 81, "Fenerbahçe", "Süper Lig", "Brezilya", ["CF","ST"]],
  ["Kerem Aktürkoğlu", "LW", 80, "Fenerbahçe", "Süper Lig", "Türkiye", ["LM","RW"]],
  ["Kerem Aktürkoğlu (TOTW)", "LW", 86, "Fenerbahçe", "Süper Lig", "Türkiye", ["LM","RW"], "totw"],
  ["Vedat Muriqi", "ST", 79, "Fenerbahçe", "Süper Lig", "Kosova", []],
  ["Jayden Oosterwolde", "LB", 78, "Fenerbahçe", "Süper Lig", "Hollanda", ["CB"]],
  ["Nélson Semedo", "RB", 78, "Fenerbahçe", "Süper Lig", "Portekiz", ["RWB"]],
  ["İsmail Yüksek", "CDM", 78, "Fenerbahçe", "Süper Lig", "Türkiye", ["CM"]],
  ["İrfan Can Kahveci", "RW", 78, "Fenerbahçe", "Süper Lig", "Türkiye", ["CAM","RM"]],
  ["Archie Brown", "LB", 76, "Fenerbahçe", "Süper Lig", "İngiltere", ["LWB"]],
  ["Mert Müldür", "RB", 76, "Fenerbahçe", "Süper Lig", "Türkiye", ["LB"]],
  ["Oğuz Aydın", "LW", 76, "Fenerbahçe", "Süper Lig", "Türkiye", ["RW","LM"]],
  ["Mert Günok", "GK", 75, "Fenerbahçe", "Süper Lig", "Türkiye", []],
  ["Dorgeles Nene", "LW", 75, "Fenerbahçe", "Süper Lig", "Mali", ["RW","ST"]],
  ["Levent Mercan", "LB", 72, "Fenerbahçe", "Süper Lig", "Türkiye", ["CM"]],
  ["Mert Hakan Yandaş", "CM", 72, "Fenerbahçe", "Süper Lig", "Türkiye", ["CAM"]],
  ["Ognjen Mimović", "RB", 71, "Fenerbahçe", "Süper Lig", "Sırbistan", []],
  ["Bartuğ Elmaz", "CDM", 69, "Fenerbahçe", "Süper Lig", "Türkiye", ["CM"]],
  ["Kojo Peprah Oppong", "CB", 69, "Fenerbahçe", "Süper Lig", "Gana", []],
  ["Amara Diouf", "RW", 68, "Fenerbahçe", "Süper Lig", "Senegal", ["LW"]],
  ["Tarık Çetin", "GK", 67, "Fenerbahçe", "Süper Lig", "Türkiye", []],
  ["Yiğit Efe Demir", "CB", 65, "Fenerbahçe", "Süper Lig", "Türkiye", []],

  // ===== BEŞİKTAŞ (2026-2027 TRANSFERMARKT) =====
  ["Dušan Vlahović", "ST", 84, "Beşiktaş", "Süper Lig", "Sırbistan", []],
  ["Orkun Kökçü", "CM", 82, "Beşiktaş", "Süper Lig", "Türkiye", ["CAM","CDM"]],
  ["Orkun Kökçü (TOTW)", "CM", 87, "Beşiktaş", "Süper Lig", "Türkiye", ["CAM","CDM"], "totw"],
  ["Leandro Trossard", "LW", 82, "Beşiktaş", "Süper Lig", "Belçika", ["CAM","CF","LM"]],
  ["Alexander Nübel", "GK", 80, "Beşiktaş", "Süper Lig", "Almanya", []],
  ["Wilfred Ndidi", "CDM", 79, "Beşiktaş", "Süper Lig", "Nijerya", ["CM"]],
  ["Emmanuel Agbadou", "CB", 78, "Beşiktaş", "Süper Lig", "Fildişi Sahili", []],
  ["Fabio Miretti", "CAM", 78, "Beşiktaş", "Süper Lig", "İtalya", ["CM"]],
  ["Václav Černý", "RW", 77, "Beşiktaş", "Süper Lig", "Çekya", ["RM"]],
  ["Tiago Djaló", "CB", 77, "Beşiktaş", "Süper Lig", "Portekiz", ["RB"]],
  ["Salih Özcan", "CDM", 76, "Beşiktaş", "Süper Lig", "Türkiye", ["CM"]],
  ["Milot Rashica", "RM", 76, "Beşiktaş", "Süper Lig", "Kosova", ["RW"]],
  ["Semih Kılıçsoy", "ST", 76, "Beşiktaş", "Süper Lig", "Türkiye", ["LW"]],
  ["Emirhan Topçu", "CB", 76, "Beşiktaş", "Süper Lig", "Türkiye", ["LB"]],
  ["Rıdvan Yılmaz", "LB", 75, "Beşiktaş", "Süper Lig", "Türkiye", ["LWB"]],
  ["Amir Murillo", "RB", 75, "Beşiktaş", "Süper Lig", "Panama", ["RWB"]],
  ["Oh Hyeon-gyu", "ST", 75, "Beşiktaş", "Süper Lig", "Güney Kore", []],
  ["Amir Hadžiahmetović", "CDM", 74, "Beşiktaş", "Süper Lig", "Bosna-Hersek", ["CM"]],
  ["Doğan Alemdar", "GK", 73, "Beşiktaş", "Süper Lig", "Türkiye", []],
  ["Ernest Poku", "RW", 73, "Beşiktaş", "Süper Lig", "Hollanda", ["LW","ST"]],
  ["Kassoum Ouattara", "LB", 73, "Beşiktaş", "Süper Lig", "Fransa", []],
  ["Yasin Özcan", "CB", 72, "Beşiktaş", "Süper Lig", "Türkiye", ["LB"]],
  ["Kartal Kayra Yılmaz", "CM", 72, "Beşiktaş", "Süper Lig", "Türkiye", ["CDM"]],
  ["Junior Olaitan", "CAM", 71, "Beşiktaş", "Süper Lig", "Benin", ["RW"]],
  ["Ümit Akdağ", "CB", 69, "Beşiktaş", "Süper Lig", "Türkiye", []],
  ["İlhan Fakılı", "LW", 68, "Beşiktaş", "Süper Lig", "Türkiye", ["CAM"]],
  ["Taylan Bulut", "RB", 67, "Beşiktaş", "Süper Lig", "Almanya", []],
  ["Emir Yaşar", "GK", 64, "Beşiktaş", "Süper Lig", "Türkiye", []],

  // ===== TRABZONSPOR & DİĞER SÜPER LİG (2026-2027 TRANSFERMARKT) =====
  ["Mohamed Salah", "RW", 86, "Trabzonspor", "Süper Lig", "Mısır", ["RM","ST"]],
  ["André Onana", "GK", 80, "Trabzonspor", "Süper Lig", "Kamerun", []],
  ["Fabinho", "CDM", 80, "Trabzonspor", "Süper Lig", "Brezilya", ["CB"]],
  ["Paul Onuachu", "ST", 79, "Trabzonspor", "Süper Lig", "Nijerya", []],
  ["Stefan Savić", "CB", 78, "Trabzonspor", "Süper Lig", "Karadağ", []],
  ["Batista Mendy", "CDM", 77, "Trabzonspor", "Süper Lig", "Fransa", ["CB","CM"]],
  ["Ernest Muçi", "CAM", 77, "Trabzonspor", "Süper Lig", "Arnavutluk", ["LW"]],
  ["Ruslan Malinovskyi", "CAM", 77, "Trabzonspor", "Süper Lig", "Ukrayna", ["CM"]],
  ["Franculino Djú", "ST", 77, "Trabzonspor", "Süper Lig", "Gine-Bissau", ["RW"]],
  ["Arseniy Batagov", "CB", 76, "Trabzonspor", "Süper Lig", "Ukrayna", []],
  ["Aral Şimşir", "LW", 76, "Trabzonspor", "Süper Lig", "Türkiye", ["CAM"]],
  ["Okay Yokuşlu", "CDM", 75, "Trabzonspor", "Süper Lig", "Türkiye", ["CM"]],
  ["Cenk Özkacar", "CB", 75, "Trabzonspor", "Süper Lig", "Türkiye", ["LB"]],
  ["Benjamin Bouchouari", "CM", 74, "Trabzonspor", "Süper Lig", "Fas", []],
  ["Ozan Tufan", "CM", 74, "Trabzonspor", "Süper Lig", "Türkiye", ["RB"]],
  ["Mustafa Eskihellaç", "LB", 74, "Trabzonspor", "Süper Lig", "Türkiye", ["LW"]],
  ["Wagner Pina", "RB", 73, "Trabzonspor", "Süper Lig", "Yeşil Burun", []],
  ["Cihan Çanak", "RW", 73, "Trabzonspor", "Süper Lig", "Türkiye", ["CAM"]],
  ["Samet Akaydin", "CB", 72, "Trabzonspor", "Süper Lig", "Türkiye", []],
  ["Tim Jabol-Folcarelli", "CM", 72, "Trabzonspor", "Süper Lig", "Fransa", []],
  ["Umut Nayir", "ST", 71, "Trabzonspor", "Süper Lig", "Türkiye", []],
  ["Chibuike Nwaiwu", "CB", 70, "Trabzonspor", "Süper Lig", "Nijerya", ["CDM"]],
  ["Melih Kabasakal", "CDM", 69, "Trabzonspor", "Süper Lig", "Türkiye", []],
  ["Onuralp Çevikkan", "GK", 68, "Trabzonspor", "Süper Lig", "Türkiye", []],
  ["Ali Habeşoğlu", "ST", 66, "Trabzonspor", "Süper Lig", "Türkiye", []],

  ["Andreas Skov Olsen", "RW", 78, "Başakşehir", "Süper Lig", "Danimarka", ["RM"]],
  ["Eldor Shomurodov", "ST", 76, "Başakşehir", "Süper Lig", "Özbekistan", []],
  ["Edin Višća", "RW", 75, "Başakşehir", "Süper Lig", "Bosna-Hersek", ["RM"]],
  ["Emin Bayram", "CB", 75, "Başakşehir", "Süper Lig", "Türkiye", []],
  ["Miguel Crespo", "CM", 75, "Başakşehir", "Süper Lig", "Portekiz", ["CDM"]],
  ["Olivier Kemen", "CM", 75, "Başakşehir", "Süper Lig", "Kamerun", ["CAM"]],
  ["Léo Duarte", "CB", 75, "Başakşehir", "Süper Lig", "Brezilya", []],
  ["Michał Karbownik", "LB", 73, "Başakşehir", "Süper Lig", "Polonya", ["CM","RB"]],
  ["Deniz Türüç", "RW", 73, "Başakşehir", "Süper Lig", "Türkiye", ["RM"]],
  ["Berat Özdemir", "CDM", 73, "Başakşehir", "Süper Lig", "Türkiye", ["CM"]],
  ["Umut Bozok", "ST", 72, "Başakşehir", "Süper Lig", "Türkiye", []],
  ["Bertuğ Yıldırım", "ST", 71, "Başakşehir", "Süper Lig", "Türkiye", []],
  ["Saba Kharebashvili", "LB", 68, "Başakşehir", "Süper Lig", "Gürcistan", []],

  ["Carlo Holse", "CAM", 76, "Samsunspor", "Süper Lig", "Danimarka", ["RW"]],
  ["Marius Mouandilmadji", "ST", 75, "Samsunspor", "Süper Lig", "Çad", []],
  ["Okan Kocuk", "GK", 74, "Samsunspor", "Süper Lig", "Türkiye", []],
  ["Rick van Drongelen", "CB", 74, "Samsunspor", "Süper Lig", "Hollanda", []],
  ["Bilal Bayazıt", "GK", 73, "Samsunspor", "Süper Lig", "Türkiye", []],
  ["Kingsley Schindler", "RB", 72, "Samsunspor", "Süper Lig", "Gana", ["RM"]],
  ["Fatih Kaya", "ST", 70, "Samsunspor", "Süper Lig", "Almanya", []],
  ["Samed Onur", "CAM", 67, "Samsunspor", "Süper Lig", "Türkiye", ["CM"]],
  ["Antoine Sekongo", "CM", 65, "Samsunspor", "Süper Lig", "Fildişi Sahili", []],

  ["Rômulo", "ST", 76, "Göztepe", "Süper Lig", "Brezilya", []],
  ["Tino Anjorin", "CAM", 75, "Göztepe", "Süper Lig", "İngiltere", ["CM"]],
  ["Noah Sonko Sundberg", "CB", 73, "Göztepe", "Süper Lig", "Gambiya", []],
  ["Luka Gugeshashvili", "GK", 72, "Göztepe", "Süper Lig", "Gürcistan", []],
  ["Sinclair Armstrong", "ST", 71, "Göztepe", "Süper Lig", "İrlanda", []],
  ["Alex Matos", "CM", 70, "Göztepe", "Süper Lig", "İngiltere", ["CDM"]],
  ["Gökdeniz Bayrakdar", "RW", 69, "Göztepe", "Süper Lig", "Türkiye", ["ST"]],
  ["Bekir Turaç Böke", "ST", 67, "Göztepe", "Süper Lig", "Türkiye", []],

  // ===== REAL MADRID (2026-2027 TRANSFERMARKT) =====
  ["Kylian Mbappé", "ST", 91, "Real Madrid", "LaLiga", "Fransa", ["LW"]],
  ["Jude Bellingham", "CAM", 90, "Real Madrid", "LaLiga", "İngiltere", ["CM"]],
  ["Thibaut Courtois", "GK", 90, "Real Madrid", "LaLiga", "Belçika", []],
  ["Vinícius Júnior", "LW", 89, "Real Madrid", "LaLiga", "Brezilya", ["ST"]],
  ["Federico Valverde", "CM", 88, "Real Madrid", "LaLiga", "Uruguay", ["RM","CDM"]],
  ["Trent Alexander-Arnold", "RB", 87, "Real Madrid", "LaLiga", "İngiltere", ["CM"]],
  ["Antonio Rüdiger", "CB", 86, "Real Madrid", "LaLiga", "Almanya", []],
  ["Bernardo Silva", "CM", 85, "Real Madrid", "LaLiga", "Portekiz", ["CAM","RW"]],
  ["Ibrahima Konaté", "CB", 85, "Real Madrid", "LaLiga", "Fransa", []],
  ["Éder Militão", "CB", 85, "Real Madrid", "LaLiga", "Brezilya", []],
  ["Rodrygo", "RW", 85, "Real Madrid", "LaLiga", "Brezilya", ["LW","ST"]],
  ["Aurélien Tchouaméni", "CDM", 85, "Real Madrid", "LaLiga", "Fransa", ["CB","CM"]],
  ["Arda Güler", "CAM", 85, "Real Madrid", "LaLiga", "Türkiye", ["RW","CM"]],
  ["Arda Güler (TOTW)", "CAM", 89, "Real Madrid", "LaLiga", "Türkiye", ["RW","CM"], "totw"],
  ["Denzel Dumfries", "RB", 84, "Real Madrid", "LaLiga", "Hollanda", ["RWB","RM"]],
  ["Marc Cucurella", "LB", 84, "Real Madrid", "LaLiga", "İspanya", ["LWB"]],
  ["Eduardo Camavinga", "CDM", 84, "Real Madrid", "LaLiga", "Fransa", ["CM","LB"]],
  ["Dean Huijsen", "CB", 84, "Real Madrid", "LaLiga", "İspanya", []],
  ["Brahim Díaz", "CAM", 81, "Real Madrid", "LaLiga", "Fas", ["RW"]],
  ["Ferland Mendy", "LB", 80, "Real Madrid", "LaLiga", "Fransa", []],
  ["Álvaro Carreras", "LB", 80, "Real Madrid", "LaLiga", "İspanya", ["LWB"]],
  ["Andriy Lunin", "GK", 80, "Real Madrid", "LaLiga", "Ukrayna", []],
  ["Endrick", "ST", 80, "Real Madrid", "LaLiga", "Brezilya", ["RW"]],
  ["Raúl Asencio", "CB", 78, "Real Madrid", "LaLiga", "İspanya", []],
  ["Carlos Espí", "ST", 69, "Real Madrid", "LaLiga", "İspanya", []],
  ["Thiago Pitarch", "CM", 66, "Real Madrid", "LaLiga", "İspanya", []],

  // ===== FC BARCELONA (2026-2027 TRANSFERMARKT) =====
  ["Lamine Yamal", "RW", 91, "FC Barcelona", "LaLiga", "İspanya", ["RM"]],
  ["Rodri", "CDM", 90, "FC Barcelona", "LaLiga", "İspanya", ["CM"]],
  ["Pedri", "CM", 90, "FC Barcelona", "LaLiga", "İspanya", ["CAM"]],
  ["Raphinha", "LW", 88, "FC Barcelona", "LaLiga", "Brezilya", ["RW","LM"]],
  ["Jules Koundé", "RB", 86, "FC Barcelona", "LaLiga", "Fransa", ["CB"]],
  ["Pau Cubarsí", "CB", 86, "FC Barcelona", "LaLiga", "İspanya", []],
  ["Frenkie de Jong", "CM", 86, "FC Barcelona", "LaLiga", "Hollanda", ["CDM"]],
  ["Dani Olmo", "CAM", 85, "FC Barcelona", "LaLiga", "İspanya", ["LW","CM"]],
  ["Joan García", "GK", 84, "FC Barcelona", "LaLiga", "İspanya", []],
  ["Alejandro Balde", "LB", 84, "FC Barcelona", "LaLiga", "İspanya", []],
  ["Gavi", "CM", 84, "FC Barcelona", "LaLiga", "İspanya", ["CDM"]],
  ["Anthony Gordon", "LW", 84, "FC Barcelona", "LaLiga", "İngiltere", ["LM","ST"]],
  ["Fermín López", "CAM", 83, "FC Barcelona", "LaLiga", "İspanya", ["CM"]],
  ["João Cancelo", "RB", 83, "FC Barcelona", "LaLiga", "Portekiz", ["LB"]],
  ["Karim Adeyemi", "LW", 82, "FC Barcelona", "LaLiga", "Almanya", ["RW","ST"]],
  ["Gabriel Jesus", "ST", 81, "FC Barcelona", "LaLiga", "Brezilya", ["LW","RW"]],
  ["Dominik Livaković", "GK", 81, "FC Barcelona", "LaLiga", "Hırvatistan", []],
  ["Marc Casadó", "CDM", 80, "FC Barcelona", "LaLiga", "İspanya", ["CM"]],
  ["Eric García", "CB", 79, "FC Barcelona", "LaLiga", "İspanya", ["CDM"]],
  ["Andreas Christensen", "CB", 79, "FC Barcelona", "LaLiga", "Danimarka", []],
  ["Marc Bernal", "CDM", 77, "FC Barcelona", "LaLiga", "İspanya", []],
  ["Gerard Martín", "LB", 75, "FC Barcelona", "LaLiga", "İspanya", []],
  ["Jesse Bisiwu", "LW", 66, "FC Barcelona", "LaLiga", "Belçika", []],

  // ===== ATLÉTICO MADRID & LALIGA (2026-2027 TRANSFERMARKT) =====
  ["Jan Oblak", "GK", 88, "Atlético Madrid", "LaLiga", "Slovenya", []],
  ["Julián Álvarez", "ST", 88, "Atlético Madrid", "LaLiga", "Arjantin", ["CF","CAM"]],
  ["Cristian Romero", "CB", 86, "Atlético Madrid", "LaLiga", "Arjantin", []],
  ["Alejandro Grimaldo", "LB", 86, "Atlético Madrid", "LaLiga", "İspanya", ["LWB","LM"]],
  ["Ademola Lookman", "CF", 85, "Atlético Madrid", "LaLiga", "Nijerya", ["LW","ST"]],
  ["Jonathan David", "ST", 84, "Atlético Madrid", "LaLiga", "Kanada", ["CF"]],
  ["Marcos Llorente", "RB", 84, "Atlético Madrid", "LaLiga", "İspanya", ["RM","CM"]],
  ["Morten Hjulmand", "CDM", 84, "Atlético Madrid", "LaLiga", "Danimarka", ["CM"]],
  ["Robin Le Normand", "CB", 84, "Atlético Madrid", "LaLiga", "İspanya", []],
  ["Álex Baena", "LM", 84, "Atlético Madrid", "LaLiga", "İspanya", ["CAM","LW"]],
  ["Dávid Hancko", "CB", 83, "Atlético Madrid", "LaLiga", "Slovakya", ["LB"]],
  ["Pablo Barrios", "CM", 83, "Atlético Madrid", "LaLiga", "İspanya", ["CDM"]],
  ["José María Giménez", "CB", 82, "Atlético Madrid", "LaLiga", "Uruguay", []],
  ["Alexander Sørloth", "ST", 82, "Atlético Madrid", "LaLiga", "Norveç", []],
  ["Kang-in Lee", "CAM", 81, "Atlético Madrid", "LaLiga", "Güney Kore", ["RW"]],
  ["Thiago Almada", "CAM", 81, "Atlético Madrid", "LaLiga", "Arjantin", ["LW"]],
  ["Johnny Cardoso", "CDM", 80, "Atlético Madrid", "LaLiga", "ABD", ["CM"]],
  ["Giuliano Simeone", "RW", 79, "Atlético Madrid", "LaLiga", "Arjantin", ["RM"]],
  ["Oumar Solet", "CB", 79, "Atlético Madrid", "LaLiga", "Fransa", []],
  ["Juan Musso", "GK", 78, "Atlético Madrid", "LaLiga", "Arjantin", []],
  ["Koke", "CM", 78, "Atlético Madrid", "LaLiga", "İspanya", ["CDM"]],
  ["Clément Lenglet", "CB", 77, "Atlético Madrid", "LaLiga", "Fransa", []],
  ["Marc Pubill", "RB", 76, "Atlético Madrid", "LaLiga", "İspanya", []],
  ["Salvi Esquivel", "GK", 65, "Atlético Madrid", "LaLiga", "İspanya", []],

  ["Nico Williams", "LW", 86, "Athletic Bilbao", "LaLiga", "İspanya", ["LM","RW"]],
  ["Unai Simón", "GK", 85, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Oihan Sancet", "CAM", 84, "Athletic Bilbao", "LaLiga", "İspanya", ["CM"]],
  ["Dani Vivian", "CB", 83, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Aymeric Laporte", "CB", 82, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Iñaki Williams", "RW", 82, "Athletic Bilbao", "LaLiga", "Gana", ["RM","ST"]],
  ["Mikel Jauregizar", "CM", 78, "Athletic Bilbao", "LaLiga", "İspanya", ["CDM"]],
  ["Yuri Berchiche", "LB", 77, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Gorka Guruzeta", "ST", 77, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Beñat Prados", "CDM", 76, "Athletic Bilbao", "LaLiga", "İspanya", ["CM"]],
  ["Jesús Areso", "RB", 76, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Peio Canales", "CAM", 68, "Athletic Bilbao", "LaLiga", "İspanya", []],

  ["Takefusa Kubo", "RW", 83, "Real Sociedad", "LaLiga", "Japonya", ["RM"]],
  ["Mikel Oyarzabal", "ST", 83, "Real Sociedad", "LaLiga", "İspanya", ["LW"]],
  ["Álex Remiro", "GK", 83, "Real Sociedad", "LaLiga", "İspanya", []],
  ["Brais Méndez", "CM", 80, "Real Sociedad", "LaLiga", "İspanya", ["CAM"]],
  ["Luka Sučić", "CM", 79, "Real Sociedad", "LaLiga", "Hırvatistan", ["CAM"]],
  ["Igor Zubeldia", "CB", 79, "Real Sociedad", "LaLiga", "İspanya", []],
  ["Jon Aramburu", "RB", 78, "Real Sociedad", "LaLiga", "Venezuela", []],
  ["Orri Óskarsson", "ST", 76, "Real Sociedad", "LaLiga", "İzlanda", []],
  ["Aihen Muñoz", "LB", 74, "Real Sociedad", "LaLiga", "İspanya", []],

  ["Ayoze Pérez", "ST", 82, "Villarreal", "LaLiga", "İspanya", ["LW"]],
  ["Péter Gulácsi", "GK", 80, "Villarreal", "LaLiga", "Macaristan", []],
  ["Alberto Moleiro", "CAM", 79, "Villarreal", "LaLiga", "İspanya", ["LW"]],
  ["Juan Foyth", "RB", 79, "Villarreal", "LaLiga", "Arjantin", ["CB"]],
  ["Luiz Júnior", "GK", 78, "Villarreal", "LaLiga", "Brezilya", []],
  ["Pape Gueye", "CDM", 78, "Villarreal", "LaLiga", "Senegal", ["CM"]],
  ["Gerard Moreno", "ST", 78, "Villarreal", "LaLiga", "İspanya", ["CF"]],
  ["Logan Costa", "CB", 77, "Villarreal", "LaLiga", "Yeşil Burun", []],
  ["Renato Veiga", "CB", 76, "Villarreal", "LaLiga", "Portekiz", ["LB","CDM"]],
  ["Sergi Cardona", "LB", 76, "Villarreal", "LaLiga", "İspanya", []],
  ["Tajon Buchanan", "RM", 75, "Villarreal", "LaLiga", "Kanada", ["RW","RB"]],
  ["Ilias Akhomach", "RW", 75, "Villarreal", "LaLiga", "Fas", []],

  ["Isco", "CAM", 83, "Real Betis", "LaLiga", "İspanya", ["CM"]],
  ["Antony", "RW", 80, "Real Betis", "LaLiga", "Brezilya", ["RM"]],
  ["Giovani Lo Celso", "CAM", 80, "Real Betis", "LaLiga", "Arjantin", ["CM"]],
  ["Diego Llorente", "CB", 79, "Real Betis", "LaLiga", "İspanya", []],
  ["Dani Ceballos", "CM", 78, "Real Betis", "LaLiga", "İspanya", []],
  ["Pablo Fornals", "CAM", 78, "Real Betis", "LaLiga", "İspanya", ["LM"]],
  ["Cucho Hernández", "ST", 78, "Real Betis", "LaLiga", "Kolombiya", []],
  ["Abde Ezzalzouli", "LW", 78, "Real Betis", "LaLiga", "Fas", ["LM"]],
  ["Álvaro Valles", "GK", 77, "Real Betis", "LaLiga", "İspanya", []],
  ["Fran García", "LB", 77, "Real Betis", "LaLiga", "İspanya", []],
  ["Marc Roca", "CDM", 76, "Real Betis", "LaLiga", "İspanya", ["CM"]],
  ["Marc Bartra", "CB", 76, "Real Betis", "LaLiga", "İspanya", []],
  ["Ángel Ortiz", "RB", 67, "Real Betis", "LaLiga", "İspanya", []],

  // ===== MANCHESTER CITY (2026-2027 TRANSFERMARKT) =====
  ["Erling Haaland", "ST", 91, "Manchester City", "Premier League", "Norveç", []],
  ["Gianluigi Donnarumma", "GK", 89, "Manchester City", "Premier League", "İtalya", []],
  ["Rúben Dias", "CB", 87, "Manchester City", "Premier League", "Portekiz", []],
  ["Phil Foden", "CAM", 87, "Manchester City", "Premier League", "İngiltere", ["RW","LW"]],
  ["Enzo Fernández", "CM", 86, "Manchester City", "Premier League", "Arjantin", ["CDM"]],
  ["Joško Gvardiol", "LB", 86, "Manchester City", "Premier League", "Hırvatistan", ["CB"]],
  ["Marc Guéhi", "CB", 84, "Manchester City", "Premier League", "İngiltere", []],
  ["Elliot Anderson", "CM", 83, "Manchester City", "Premier League", "İngiltere", ["CDM","CAM"]],
  ["Rayan Cherki", "CAM", 83, "Manchester City", "Premier League", "Fransa", ["RW"]],
  ["Jérémy Doku", "LW", 83, "Manchester City", "Premier League", "Belçika", ["RW","LM"]],
  ["Iliman Ndiaye", "LW", 82, "Manchester City", "Premier League", "Senegal", ["CAM","ST"]],
  ["Mateo Kovačić", "CM", 81, "Manchester City", "Premier League", "Hırvatistan", ["CDM"]],
  ["Gerónimo Rulli", "GK", 80, "Manchester City", "Premier League", "Arjantin", []],
  ["Matheus Nunes", "RB", 80, "Manchester City", "Premier League", "Portekiz", ["CM"]],
  ["Rico Lewis", "RB", 80, "Manchester City", "Premier League", "İngiltere", ["CDM"]],
  ["Abdukodir Khusanov", "CB", 79, "Manchester City", "Premier League", "Özbekistan", []],
  ["Ayyoub Bouaddi", "CM", 78, "Manchester City", "Premier League", "Fransa", ["CDM"]],
  ["Oscar Bobb", "RW", 78, "Manchester City", "Premier League", "Norveç", ["CAM"]],
  ["Pierce Charles", "GK", 66, "Manchester City", "Premier League", "Kuzey İrlanda", []],

  // ===== ARSENAL (2026-2027 TRANSFERMARKT) =====
  ["Gabriel Magalhães", "CB", 89, "Arsenal", "Premier League", "Brezilya", []],
  ["William Saliba", "CB", 88, "Arsenal", "Premier League", "Fransa", []],
  ["Declan Rice", "CDM", 88, "Arsenal", "Premier League", "İngiltere", ["CM"]],
  ["Bukayo Saka", "RW", 88, "Arsenal", "Premier League", "İngiltere", ["RM"]],
  ["Martin Ødegaard", "CAM", 87, "Arsenal", "Premier League", "Norveç", ["CM"]],
  ["David Raya", "GK", 87, "Arsenal", "Premier League", "İspanya", []],
  ["Bruno Guimarães", "CDM", 86, "Arsenal", "Premier League", "Brezilya", ["CM"]],
  ["Viktor Gyökeres", "ST", 86, "Arsenal", "Premier League", "İsveç", []],
  ["Martín Zubimendi", "CDM", 85, "Arsenal", "Premier League", "İspanya", ["CM"]],
  ["Eberechi Eze", "LW", 84, "Arsenal", "Premier League", "İngiltere", ["CAM"]],
  ["Jurriën Timber", "RB", 84, "Arsenal", "Premier League", "Hollanda", ["LB","CB"]],
  ["Ezri Konsa", "CB", 84, "Arsenal", "Premier League", "İngiltere", ["RB"]],
  ["Piero Hincapié", "CB", 83, "Arsenal", "Premier League", "Ekvador", ["LB"]],
  ["Riccardo Calafiori", "LB", 83, "Arsenal", "Premier League", "İtalya", ["CB"]],
  ["Ben White", "RB", 82, "Arsenal", "Premier League", "İngiltere", ["CB"]],
  ["Kai Havertz", "ST", 82, "Arsenal", "Premier League", "Almanya", ["CAM"]],
  ["Mikel Merino", "CM", 82, "Arsenal", "Premier League", "İspanya", ["CDM"]],
  ["Noni Madueke", "RW", 80, "Arsenal", "Premier League", "İngiltere", ["RM"]],
  ["Myles Lewis-Skelly", "LB", 80, "Arsenal", "Premier League", "İngiltere", ["CDM"]],
  ["Christos Tzolis", "LW", 79, "Arsenal", "Premier League", "Yunanistan", ["LM"]],
  ["Cristhian Mosquera", "CB", 79, "Arsenal", "Premier League", "İspanya", []],
  ["Illan Meslier", "GK", 77, "Arsenal", "Premier League", "Fransa", []],

  // ===== LIVERPOOL (2026-2027 TRANSFERMARKT) =====
  ["Virgil van Dijk", "CB", 88, "Liverpool", "Premier League", "Hollanda", []],
  ["Alisson Becker", "GK", 88, "Liverpool", "Premier League", "Brezilya", []],
  ["Florian Wirtz", "CAM", 88, "Liverpool", "Premier League", "Almanya", ["RW","LW"]],
  ["Alexander Isak", "ST", 87, "Liverpool", "Premier League", "İsveç", []],
  ["Bradley Barcola", "LW", 86, "Liverpool", "Premier League", "Fransa", ["RW"]],
  ["Alexis Mac Allister", "CM", 86, "Liverpool", "Premier League", "Arjantin", ["CDM","CAM"]],
  ["Ronald Araújo", "CB", 85, "Liverpool", "Premier League", "Uruguay", ["RB"]],
  ["Ryan Gravenberch", "CDM", 85, "Liverpool", "Premier League", "Hollanda", ["CM"]],
  ["Jeremie Frimpong", "RB", 85, "Liverpool", "Premier League", "Hollanda", ["RWB","RM"]],
  ["Dominik Szoboszlai", "CAM", 84, "Liverpool", "Premier League", "Macaristan", ["CM"]],
  ["Cody Gakpo", "LW", 84, "Liverpool", "Premier League", "Hollanda", ["ST","LM"]],
  ["Giorgi Mamardashvili", "GK", 84, "Liverpool", "Premier League", "Gürcistan", []],
  ["Milos Kerkez", "LB", 83, "Liverpool", "Premier League", "Macaristan", ["LWB"]],
  ["Hugo Ekitiké", "ST", 82, "Liverpool", "Premier League", "Fransa", []],
  ["Jérémy Jacquet", "CB", 80, "Liverpool", "Premier League", "Fransa", []],
  ["Conor Bradley", "RB", 80, "Liverpool", "Premier League", "Kuzey İrlanda", []],
  ["Joe Gomez", "CB", 78, "Liverpool", "Premier League", "İngiltere", ["RB","LB"]],
  ["Wataru Endo", "CDM", 76, "Liverpool", "Premier League", "Japonya", []],
  ["Victor Muñoz", "RW", 75, "Liverpool", "Premier League", "İspanya", ["LW"]],

  // ===== CHELSEA, MANCHESTER UNITED, TOTTENHAM, NEWCASTLE, VILLA, BRIGHTON =====
  ["Cole Palmer", "CAM", 88, "Chelsea", "Premier League", "İngiltere", ["RW"]],
  ["Emiliano Martínez", "GK", 87, "Chelsea", "Premier League", "Arjantin", []],
  ["Moisés Caicedo", "CDM", 86, "Chelsea", "Premier League", "Ekvador", ["CM"]],
  ["Morgan Rogers", "CAM", 85, "Chelsea", "Premier League", "İngiltere", ["LW","ST"]],
  ["Reece James", "RB", 83, "Chelsea", "Premier League", "İngiltere", ["RWB"]],
  ["Levi Colwill", "CB", 83, "Chelsea", "Premier League", "İngiltere", []],
  ["Pedro Neto", "LW", 83, "Chelsea", "Premier League", "Portekiz", ["RW","LM"]],
  ["João Pedro", "ST", 83, "Chelsea", "Premier League", "Brezilya", ["CF","CAM"]],
  ["Maxence Lacroix", "CB", 82, "Chelsea", "Premier League", "Fransa", []],
  ["Estêvão", "RW", 82, "Chelsea", "Premier League", "Brezilya", ["CAM"]],
  ["Wesley Fofana", "CB", 81, "Chelsea", "Premier League", "Fransa", []],
  ["Jamie Gittens", "LW", 80, "Chelsea", "Premier League", "İngiltere", ["LM"]],
  ["Liam Delap", "ST", 79, "Chelsea", "Premier League", "İngiltere", []],
  ["Roméo Lavia", "CDM", 79, "Chelsea", "Premier League", "Belçika", ["CM"]],
  ["Geovany Quenda", "RW", 78, "Chelsea", "Premier League", "Portekiz", ["RM","LW"]],
  ["Valentín Barco", "LB", 77, "Chelsea", "Premier League", "Arjantin", ["LWB"]],
  ["Filip Jörgensen", "GK", 77, "Chelsea", "Premier League", "Danimarka", []],
  ["Pep Chavarría", "LB", 76, "Chelsea", "Premier League", "İspanya", []],
  ["Jordan Henderson", "CDM", 75, "Chelsea", "Premier League", "İngiltere", ["CM"]],
  ["Danny Welbeck", "ST", 75, "Chelsea", "Premier League", "İngiltere", []],
  ["Josh Acheampong", "RB", 74, "Chelsea", "Premier League", "İngiltere", ["CB"]],

  ["Bruno Fernandes", "CAM", 88, "Manchester United", "Premier League", "Portekiz", ["CM"]],
  ["Matheus Cunha", "LW", 85, "Manchester United", "Premier League", "Brezilya", ["CAM","ST"]],
  ["Bryan Mbeumo", "RW", 85, "Manchester United", "Premier League", "Kamerun", ["RM","ST"]],
  ["Matthijs de Ligt", "CB", 84, "Manchester United", "Premier League", "Hollanda", []],
  ["Lisandro Martínez", "CB", 84, "Manchester United", "Premier League", "Arjantin", []],
  ["Youri Tielemans", "CM", 84, "Manchester United", "Premier League", "Belçika", ["CDM"]],
  ["Carlos Baleba", "CDM", 83, "Manchester United", "Premier League", "Kamerun", ["CM"]],
  ["Benjamin Šeško", "ST", 83, "Manchester United", "Premier League", "Slovenya", []],
  ["Kobbie Mainoo", "CM", 82, "Manchester United", "Premier League", "İngiltere", ["CDM"]],
  ["Amad Diallo", "RW", 82, "Manchester United", "Premier League", "Fildişi Sahili", ["RM"]],
  ["Leny Yoro", "CB", 82, "Manchester United", "Premier League", "Fransa", []],
  ["Manuel Ugarte", "CDM", 81, "Manchester United", "Premier League", "Uruguay", ["CM"]],
  ["Noussair Mazraoui", "RB", 81, "Manchester United", "Premier League", "Fas", ["CB"]],
  ["Diogo Dalot", "RB", 80, "Manchester United", "Premier League", "Portekiz", ["LB"]],
  ["Senne Lammens", "GK", 80, "Manchester United", "Premier League", "Belçika", []],
  ["Andrey Santos", "CM", 80, "Manchester United", "Premier League", "Brezilya", ["CDM"]],
  ["Luke Shaw", "LB", 79, "Manchester United", "Premier League", "İngiltere", ["CB"]],
  ["Patrick Dorgu", "LB", 79, "Manchester United", "Premier League", "Danimarka", ["LWB"]],
  ["Joshua Zirkzee", "ST", 79, "Manchester United", "Premier League", "Hollanda", ["CF"]],
  ["Harry Maguire", "CB", 78, "Manchester United", "Premier League", "İngiltere", []],
  ["Altay Bayındır", "GK", 76, "Manchester United", "Premier League", "Türkiye", []],
  ["Karl Darlow", "GK", 72, "Manchester United", "Premier League", "Galler", []],

  ["Sandro Tonali", "CDM", 86, "Tottenham Hotspur", "Premier League", "İtalya", ["CM"]],
  ["Micky van de Ven", "CB", 85, "Tottenham Hotspur", "Premier League", "Hollanda", ["LB"]],
  ["Xavi Simons", "CAM", 85, "Tottenham Hotspur", "Premier League", "Hollanda", ["LW","RW"]],
  ["Omar Marmoush", "ST", 85, "Tottenham Hotspur", "Premier League", "Mısır", ["LW","CF"]],
  ["James Maddison", "CAM", 84, "Tottenham Hotspur", "Premier League", "İngiltere", ["CM"]],
  ["Dejan Kulusevski", "RW", 84, "Tottenham Hotspur", "Premier League", "İsveç", ["CAM","RM"]],
  ["Savinho", "RW", 84, "Tottenham Hotspur", "Premier League", "Brezilya", ["LW","RM"]],
  ["Pedro Porro", "RB", 83, "Tottenham Hotspur", "Premier League", "İspanya", ["RWB"]],
  ["Dominic Solanke", "ST", 82, "Tottenham Hotspur", "Premier League", "İngiltere", []],
  ["Mohammed Kudus", "RW", 82, "Tottenham Hotspur", "Premier League", "Gana", ["CAM","LW"]],
  ["Destiny Udogie", "LB", 82, "Tottenham Hotspur", "Premier League", "İtalya", []],
  ["Andrew Robertson", "LB", 81, "Tottenham Hotspur", "Premier League", "İskoçya", []],
  ["Conor Gallagher", "CM", 81, "Tottenham Hotspur", "Premier League", "İngiltere", ["CDM"]],
  ["Jan Paul van Hecke", "CB", 81, "Tottenham Hotspur", "Premier League", "Hollanda", []],
  ["Rodrigo Bentancur", "CM", 81, "Tottenham Hotspur", "Premier League", "Uruguay", ["CDM"]],
  ["Marcos Senesi", "CB", 80, "Tottenham Hotspur", "Premier League", "Arjantin", []],
  ["Mateus Fernandes", "CM", 80, "Tottenham Hotspur", "Premier League", "Portekiz", ["CAM"]],
  ["Lucas Bergvall", "CM", 79, "Tottenham Hotspur", "Premier League", "İsveç", []],
  ["Tosin Adarabioyo", "CB", 78, "Tottenham Hotspur", "Premier League", "İngiltere", []],
  ["Archie Gray", "CDM", 78, "Tottenham Hotspur", "Premier League", "İngiltere", ["RB"]],
  ["Mathys Tel", "ST", 78, "Tottenham Hotspur", "Premier League", "Fransa", ["LW"]],
  ["Antonín Kinský", "GK", 77, "Tottenham Hotspur", "Premier League", "Çekya", []],
  ["Mykhailo Mudryk", "LW", 76, "Tottenham Hotspur", "Premier League", "Ukrayna", ["LM"]],
  ["Wilson Odobert", "LW", 75, "Tottenham Hotspur", "Premier League", "Fransa", ["RW"]],

  ["Sven Botman", "CB", 83, "Newcastle United", "Premier League", "Hollanda", []],
  ["Joelinton", "CM", 82, "Newcastle United", "Premier League", "Brezilya", ["LW"]],
  ["Nico González", "CDM", 82, "Newcastle United", "Premier League", "İspanya", ["CM"]],
  ["Tino Livramento", "RB", 82, "Newcastle United", "Premier League", "İngiltere", ["LB"]],
  ["Lewis Hall", "LB", 81, "Newcastle United", "Premier League", "İngiltere", []],
  ["Harvey Barnes", "LW", 80, "Newcastle United", "Premier League", "İngiltere", ["LM"]],
  ["Fabian Schär", "CB", 79, "Newcastle United", "Premier League", "İsviçre", []],
  ["Matías Fernández-Pardo", "ST", 79, "Newcastle United", "Premier League", "Belçika", ["LW"]],
  ["Amar Dedić", "RB", 78, "Newcastle United", "Premier League", "Bosna-Hersek", ["LB"]],
  ["Jacob Murphy", "RW", 77, "Newcastle United", "Premier League", "İngiltere", []],
  ["Bazoumana Touré", "LW", 76, "Newcastle United", "Premier League", "Fildişi Sahili", []],
  ["Lukáš Horníček", "GK", 75, "Newcastle United", "Premier League", "Çekya", []],
  ["Sean Steur", "CM", 70, "Newcastle United", "Premier League", "Hollanda", []],

  ["Boubacar Kamara", "CDM", 83, "Aston Villa", "Premier League", "Fransa", ["CM"]],
  ["Nicolas Jackson", "ST", 82, "Aston Villa", "Premier League", "Senegal", []],
  ["Leon Goretzka", "CM", 81, "Aston Villa", "Premier League", "Almanya", ["CDM"]],
  ["Alejandro Garnacho", "LW", 81, "Aston Villa", "Premier League", "Arjantin", ["LM"]],
  ["João Gomes", "CDM", 81, "Aston Villa", "Premier League", "Brezilya", ["CM"]],
  ["Pau Torres", "CB", 81, "Aston Villa", "Premier League", "İspanya", []],
  ["John McGinn", "CM", 80, "Aston Villa", "Premier League", "İskoçya", ["RM"]],
  ["Zion Suzuki", "GK", 79, "Aston Villa", "Premier League", "Japonya", []],
  ["Matty Cash", "RB", 79, "Aston Villa", "Premier League", "Polonya", []],
  ["Aaron Wan-Bissaka", "RB", 79, "Aston Villa", "Premier League", "İngiltere", []],
  ["Matteo Ruggeri", "LB", 78, "Aston Villa", "Premier League", "İtalya", ["LWB"]],
  ["Tyrone Mings", "CB", 77, "Aston Villa", "Premier League", "İngiltere", []],
  ["Emiliano Buendía", "CAM", 77, "Aston Villa", "Premier League", "Arjantin", ["RW"]],
  ["Taylor Harwood-Bellis", "CB", 76, "Aston Villa", "Premier League", "İngiltere", []],
  ["Ross Barkley", "CM", 76, "Aston Villa", "Premier League", "İngiltere", []],
  ["Johan Manzambi", "CM", 74, "Aston Villa", "Premier League", "İsviçre", []],
  ["Ibrahim Mbaye", "RW", 73, "Aston Villa", "Premier League", "Fransa", ["LW"]],

  ["Ferdi Kadıoğlu", "LB", 82, "Brighton", "Premier League", "Türkiye", ["RB","LM"]],
  ["Kaoru Mitoma", "LW", 82, "Brighton", "Premier League", "Japonya", ["LM"]],
  ["Bart Verbruggen", "GK", 80, "Brighton", "Premier League", "Hollanda", []],
  ["Georginio Rutter", "CAM", 80, "Brighton", "Premier League", "Fransa", ["ST","CF"]],
  ["Yankuba Minteh", "RW", 79, "Brighton", "Premier League", "Gambiya", ["RM"]],
  ["Pervis Estupiñán", "LB", 79, "Brighton", "Premier League", "Ekvador", []],
  ["Mats Wieffer", "CDM", 79, "Brighton", "Premier League", "Hollanda", ["CM"]],
  ["Matt O'Riley", "CM", 78, "Brighton", "Premier League", "Danimarka", ["CAM"]],
  ["Lewis Dunk", "CB", 78, "Brighton", "Premier League", "İngiltere", []],
  ["Pascal Struijk", "CB", 77, "Brighton", "Premier League", "Hollanda", []],
  ["Simon Adingra", "LW", 77, "Brighton", "Premier League", "Fildişi Sahili", ["RW"]],
  ["Jack Hinshelwood", "RB", 76, "Brighton", "Premier League", "İngiltere", ["CM"]],
  ["Yasin Ayari", "CM", 76, "Brighton", "Premier League", "İsveç", []],
  ["Diego Gómez", "CM", 76, "Brighton", "Premier League", "Paraguay", []],
  ["Luka Vušković", "CB", 75, "Brighton", "Premier League", "Hırvatistan", []],
  ["Chema Andrés", "CDM", 73, "Brighton", "Premier League", "İspanya", []],
  ["Charalampos Kostoulas", "ST", 70, "Brighton", "Premier League", "Yunanistan", []],

  // ===== BAYERN MÜNCHEN & BUNDESLIGA (2026-2027 TRANSFERMARKT) =====
  ["Harry Kane", "ST", 90, "Bayern München", "Bundesliga", "İngiltere", ["CF"]],
  ["Michael Olise", "RW", 90, "Bayern München", "Bundesliga", "Fransa", ["RM","CAM"]],
  ["Jamal Musiala", "CAM", 89, "Bayern München", "Bundesliga", "Almanya", ["LW","CM"]],
  ["Joshua Kimmich", "CDM", 88, "Bayern München", "Bundesliga", "Almanya", ["RB","CM"]],
  ["Luis Díaz", "LW", 88, "Bayern München", "Bundesliga", "Kolombiya", ["LM"]],
  ["Jonathan Tah", "CB", 87, "Bayern München", "Bundesliga", "Almanya", []],
  ["Dayot Upamecano", "CB", 85, "Bayern München", "Bundesliga", "Fransa", []],
  ["Alphonso Davies", "LB", 85, "Bayern München", "Bundesliga", "Kanada", ["LWB"]],
  ["Manuel Neuer", "GK", 84, "Bayern München", "Bundesliga", "Almanya", []],
  ["Kim Min-jae", "CB", 84, "Bayern München", "Bundesliga", "Güney Kore", []],
  ["Aleksandar Pavlović", "CDM", 84, "Bayern München", "Bundesliga", "Almanya", ["CM"]],
  ["Ismael Saibari", "CAM", 82, "Bayern München", "Bundesliga", "Fas", ["CM","LW"]],
  ["Konrad Laimer", "RB", 82, "Bayern München", "Bundesliga", "Avusturya", ["CM"]],
  ["Nick Pope", "GK", 81, "Bayern München", "Bundesliga", "İngiltere", []],
  ["Serge Gnabry", "RW", 80, "Bayern München", "Bundesliga", "Almanya", ["LW"]],
  ["Josip Stanišić", "RB", 80, "Bayern München", "Bundesliga", "Hırvatistan", ["CB"]],
  ["Hiroki Ito", "CB", 79, "Bayern München", "Bundesliga", "Japonya", ["LB"]],
  ["Nathaniel Brown", "LB", 78, "Bayern München", "Bundesliga", "Almanya", ["LWB"]],
  ["Jonas Urbig", "GK", 76, "Bayern München", "Bundesliga", "Almanya", []],
  ["Lennart Karl", "CAM", 68, "Bayern München", "Bundesliga", "Almanya", ["RW"]],

  ["Gregor Kobel", "GK", 87, "Borussia Dortmund", "Bundesliga", "İsviçre", []],
  ["Serhou Guirassy", "ST", 86, "Borussia Dortmund", "Bundesliga", "Gine", []],
  ["Nico Schlotterbeck", "CB", 86, "Borussia Dortmund", "Bundesliga", "Almanya", []],
  ["Joey Veerman", "CM", 82, "Borussia Dortmund", "Bundesliga", "Hollanda", ["CDM"]],
  ["Felix Nmecha", "CM", 81, "Borussia Dortmund", "Bundesliga", "Almanya", ["CDM"]],
  ["Waldemar Anton", "CB", 81, "Borussia Dortmund", "Bundesliga", "Almanya", []],
  ["Marcel Sabitzer", "CM", 80, "Borussia Dortmund", "Bundesliga", "Avusturya", ["CDM"]],
  ["Julian Ryerson", "RB", 80, "Borussia Dortmund", "Bundesliga", "Norveç", ["LB"]],
  ["Maximilian Beier", "ST", 80, "Borussia Dortmund", "Bundesliga", "Almanya", ["LW"]],
  ["Ethan Nwaneri", "CAM", 79, "Borussia Dortmund", "Bundesliga", "İngiltere", ["RW"]],
  ["Carney Chukwuemeka", "CAM", 78, "Borussia Dortmund", "Bundesliga", "İngiltere", ["CM"]],
  ["Jobe Bellingham", "CM", 78, "Borussia Dortmund", "Bundesliga", "İngiltere", ["CAM"]],
  ["Ioannis Konstantelias", "CAM", 78, "Borussia Dortmund", "Bundesliga", "Yunanistan", ["LW"]],
  ["Ramy Bensebaini", "LB", 78, "Borussia Dortmund", "Bundesliga", "Cezayir", []],
  ["Daniel Svensson", "LB", 76, "Borussia Dortmund", "Bundesliga", "İsveç", []],
  ["Fábio Silva", "ST", 76, "Borussia Dortmund", "Bundesliga", "Portekiz", []],
  ["Konstantinos Karetsas", "CAM", 74, "Borussia Dortmund", "Bundesliga", "Yunanistan", ["RW"]],
  ["Kouakou Gadou", "CB", 70, "Borussia Dortmund", "Bundesliga", "Fransa", []],

  ["Edmond Tapsoba", "CB", 83, "Bayer 04 Leverkusen", "Bundesliga", "Burkina Faso", []],
  ["Patrik Schick", "ST", 83, "Bayer 04 Leverkusen", "Bundesliga", "Çekya", []],
  ["Aleix García", "CM", 82, "Bayer 04 Leverkusen", "Bundesliga", "İspanya", ["CDM"]],
  ["Victor Boniface", "ST", 81, "Bayer 04 Leverkusen", "Bundesliga", "Nijerya", []],
  ["Loïc Badé", "CB", 81, "Bayer 04 Leverkusen", "Bundesliga", "Fransa", []],
  ["Facundo Medina", "CB", 81, "Bayer 04 Leverkusen", "Bundesliga", "Arjantin", ["LB"]],
  ["Robert Andrich", "CDM", 80, "Bayer 04 Leverkusen", "Bundesliga", "Almanya", []],
  ["Equi Fernández", "CDM", 80, "Bayer 04 Leverkusen", "Bundesliga", "Arjantin", ["CM"]],
  ["Miguel Gutiérrez", "LB", 80, "Bayer 04 Leverkusen", "Bundesliga", "İspanya", ["LWB"]],
  ["Mark Flekken", "GK", 80, "Bayer 04 Leverkusen", "Bundesliga", "Hollanda", []],
  ["Malik Tillman", "CAM", 80, "Bayer 04 Leverkusen", "Bundesliga", "ABD", ["LW"]],
  ["Jarell Quansah", "CB", 78, "Bayer 04 Leverkusen", "Bundesliga", "İngiltere", ["RB"]],
  ["Jonas Hofmann", "RM", 77, "Bayer 04 Leverkusen", "Bundesliga", "Almanya", ["CAM"]],
  ["Martin Terrier", "LW", 77, "Bayer 04 Leverkusen", "Bundesliga", "Fransa", ["ST"]],
  ["Nathan Tella", "RW", 76, "Bayer 04 Leverkusen", "Bundesliga", "Nijerya", ["RWB"]],
  ["Christian Kofane", "ST", 68, "Bayer 04 Leverkusen", "Bundesliga", "Kamerun", []],

  ["Castello Lukeba", "CB", 83, "RB Leipzig", "Bundesliga", "Fransa", []],
  ["Christopher Nkunku", "CAM", 83, "RB Leipzig", "Bundesliga", "Fransa", ["CF","ST"]],
  ["David Raum", "LB", 81, "RB Leipzig", "Bundesliga", "Almanya", ["LWB"]],
  ["Willi Orbán", "CB", 81, "RB Leipzig", "Bundesliga", "Macaristan", []],
  ["Xaver Schlager", "CM", 81, "RB Leipzig", "Bundesliga", "Avusturya", ["CDM"]],
  ["Christoph Baumgartner", "CAM", 80, "RB Leipzig", "Bundesliga", "Avusturya", ["RW"]],
  ["Antonio Nusa", "LW", 80, "RB Leipzig", "Bundesliga", "Norveç", ["RW"]],
  ["Nicolas Seiwald", "CDM", 79, "RB Leipzig", "Bundesliga", "Avusturya", ["CM"]],
  ["Benjamin Henrichs", "RB", 79, "RB Leipzig", "Bundesliga", "Almanya", ["LB"]],
  ["Maarten Vandevoordt", "GK", 78, "RB Leipzig", "Bundesliga", "Belçika", []],
  ["Brajan Gruda", "RW", 78, "RB Leipzig", "Bundesliga", "Almanya", ["CAM"]],
  ["Amadou Haidara", "CM", 78, "RB Leipzig", "Bundesliga", "Mali", ["CDM"]],
  ["Arthur Vermeeren", "CDM", 77, "RB Leipzig", "Bundesliga", "Belçika", ["CM"]],
  ["Maxime Estève", "CB", 77, "RB Leipzig", "Bundesliga", "Fransa", []],
  ["Assan Ouédraogo", "CM", 74, "RB Leipzig", "Bundesliga", "Almanya", ["CAM"]],
  ["Marc Guiu", "ST", 74, "RB Leipzig", "Bundesliga", "İspanya", []],

  ["Robin Koch", "CB", 80, "Eintracht Frankfurt", "Bundesliga", "Almanya", []],
  ["Hugo Larsson", "CM", 80, "Eintracht Frankfurt", "Bundesliga", "İsveç", ["CDM"]],
  ["Ritsu Doan", "RW", 80, "Eintracht Frankfurt", "Bundesliga", "Japonya", ["RM"]],
  ["Can Uzun", "CAM", 79, "Eintracht Frankfurt", "Bundesliga", "Türkiye", ["ST"]],
  ["Noah Atubolu", "GK", 79, "Eintracht Frankfurt", "Bundesliga", "Almanya", []],
  ["Farès Chaïbi", "CAM", 77, "Eintracht Frankfurt", "Bundesliga", "Cezayir", ["LW"]],
  ["Ansgar Knauff", "RM", 77, "Eintracht Frankfurt", "Bundesliga", "Almanya", ["RW"]],
  ["Mario Götze", "CAM", 77, "Eintracht Frankfurt", "Bundesliga", "Almanya", ["CM"]],
  ["Jean-Mattéo Bahoya", "LW", 75, "Eintracht Frankfurt", "Bundesliga", "Fransa", []],
  ["Elias Baum", "RB", 71, "Eintracht Frankfurt", "Bundesliga", "Almanya", []],

  ["Angelo Stiller", "CDM", 83, "VfB Stuttgart", "Bundesliga", "Almanya", ["CM"]],
  ["Deniz Undav", "ST", 81, "VfB Stuttgart", "Bundesliga", "Almanya", ["CF"]],
  ["Maximilian Mittelstädt", "LB", 81, "VfB Stuttgart", "Bundesliga", "Almanya", ["LWB"]],
  ["Bilal El Khannouss", "CAM", 80, "VfB Stuttgart", "Bundesliga", "Fas", ["CM"]],
  ["Chris Führich", "LW", 79, "VfB Stuttgart", "Bundesliga", "Almanya", ["LM"]],
  ["Ermedin Demirović", "ST", 79, "VfB Stuttgart", "Bundesliga", "Bosna-Hersek", []],
  ["Atakan Karazor", "CDM", 78, "VfB Stuttgart", "Bundesliga", "Türkiye", ["CM"]],
  ["Jeff Chabot", "CB", 78, "VfB Stuttgart", "Bundesliga", "Almanya", []],
  ["Jamie Leweling", "RW", 77, "VfB Stuttgart", "Bundesliga", "Almanya", ["RM"]],
  ["Josha Vagnoman", "RB", 76, "VfB Stuttgart", "Bundesliga", "Almanya", []],
  ["Fabian Bredlow", "GK", 73, "VfB Stuttgart", "Bundesliga", "Almanya", []],
  ["Finn Jeltsch", "CB", 72, "VfB Stuttgart", "Bundesliga", "Almanya", []],
  ["Noah Darvich", "CAM", 68, "VfB Stuttgart", "Bundesliga", "Almanya", ["RW"]],

  // ===== PARIS SAINT-GERMAIN & LIGUE 1 (2026-2027 TRANSFERMARKT) =====
  ["Ousmane Dembélé", "ST", 90, "Paris Saint-Germain", "Ligue 1", "Fransa", ["RW","LW"]],
  ["Vitinha", "CM", 90, "Paris Saint-Germain", "Ligue 1", "Portekiz", ["CDM"]],
  ["Khvicha Kvaratskhelia", "LW", 89, "Paris Saint-Germain", "Ligue 1", "Gürcistan", ["LM","RW"]],
  ["Nuno Mendes", "LB", 89, "Paris Saint-Germain", "Ligue 1", "Portekiz", ["LWB"]],
  ["Willian Pacho", "CB", 88, "Paris Saint-Germain", "Ligue 1", "Ekvador", []],
  ["Achraf Hakimi", "RB", 88, "Paris Saint-Germain", "Ligue 1", "Fas", ["RWB"]],
  ["João Neves", "CM", 88, "Paris Saint-Germain", "Ligue 1", "Portekiz", ["CDM"]],
  ["Marquinhos", "CB", 86, "Paris Saint-Germain", "Ligue 1", "Brezilya", []],
  ["Désiré Doué", "CAM", 86, "Paris Saint-Germain", "Ligue 1", "Fransa", ["RW","LW","CM"]],
  ["Lucas Chevalier", "GK", 85, "Paris Saint-Germain", "Ligue 1", "Fransa", []],
  ["Maghnes Akliouche", "RW", 84, "Paris Saint-Germain", "Ligue 1", "Fransa", ["CAM"]],
  ["Fabián Ruiz", "CM", 84, "Paris Saint-Germain", "Ligue 1", "İspanya", []],
  ["Warren Zaïre-Emery", "CM", 82, "Paris Saint-Germain", "Ligue 1", "Fransa", ["CDM"]],
  ["Ferran Torres", "ST", 82, "Paris Saint-Germain", "Ligue 1", "İspanya", ["LW","RW"]],
  ["Malo Gusto", "RB", 81, "Paris Saint-Germain", "Ligue 1", "Fransa", []],
  ["Lucas Hernández", "CB", 80, "Paris Saint-Germain", "Ligue 1", "Fransa", ["LB"]],
  ["Matvey Safonov", "GK", 79, "Paris Saint-Germain", "Ligue 1", "Rusya", []],
  ["Lucas Digne", "LB", 78, "Paris Saint-Germain", "Ligue 1", "Fransa", []],
  ["Lucas Beraldo", "CB", 78, "Paris Saint-Germain", "Ligue 1", "Brezilya", []],
  ["Mika Godts", "LW", 77, "Paris Saint-Germain", "Ligue 1", "Belçika", []],
  ["Senny Mayulu", "CM", 75, "Paris Saint-Germain", "Ligue 1", "Fransa", ["CAM"]],

  ["Denis Zakaria", "CDM", 82, "AS Monaco", "Ligue 1", "İsviçre", ["CB"]],
  ["Aleksandr Golovin", "CAM", 80, "AS Monaco", "Ligue 1", "Rusya", ["LW"]],
  ["Vanderson", "RB", 80, "AS Monaco", "Ligue 1", "Brezilya", ["RWB"]],
  ["Lukas Hradecky", "GK", 79, "AS Monaco", "Ligue 1", "Finlandiya", []],
  ["Folarin Balogun", "ST", 79, "AS Monaco", "Ligue 1", "ABD", []],
  ["Lamine Camara", "CM", 79, "AS Monaco", "Ligue 1", "Senegal", ["CDM"]],
  ["Christian Mawissa", "CB", 78, "AS Monaco", "Ligue 1", "Fransa", ["LB"]],
  ["Matthis Abline", "ST", 77, "AS Monaco", "Ligue 1", "Fransa", ["LW"]],
  ["Jordan Teze", "RB", 76, "AS Monaco", "Ligue 1", "Hollanda", ["CB"]],
  ["Paris Brunner", "ST", 69, "AS Monaco", "Ligue 1", "Almanya", []],

  ["Pierre-Emile Højbjerg", "CDM", 81, "Olympique de Marseille", "Ligue 1", "Danimarka", ["CM"]],
  ["Amine Gouiri", "ST", 80, "Olympique de Marseille", "Ligue 1", "Cezayir", ["LW","CF"]],
  ["Nayef Aguerd", "CB", 80, "Olympique de Marseille", "Ligue 1", "Fas", []],
  ["Igor Paixão", "LW", 79, "Olympique de Marseille", "Ligue 1", "Brezilya", []],
  ["Angel Gomes", "CAM", 79, "Olympique de Marseille", "Ligue 1", "İngiltere", ["CM"]],
  ["Timothy Weah", "RW", 78, "Olympique de Marseille", "Ligue 1", "ABD", ["RB","RM"]],
  ["Geoffrey Kondogbia", "CDM", 77, "Olympique de Marseille", "Ligue 1", "Orta Afrika", ["CB"]],
  ["Emerson Palmieri", "LB", 76, "Olympique de Marseille", "Ligue 1", "İtalya", []],
  ["Jeffrey de Lange", "GK", 76, "Olympique de Marseille", "Ligue 1", "Hollanda", []],
  ["Derek Cornelius", "CB", 74, "Olympique de Marseille", "Ligue 1", "Kanada", []],
  ["Bamo Meïté", "CB", 73, "Olympique de Marseille", "Ligue 1", "Fildişi Sahili", []],

  ["Edon Zhegrova", "RW", 80, "Lille", "Ligue 1", "Kosova", ["RM"]],
  ["Alexsandro", "CB", 79, "Lille", "Ligue 1", "Brezilya", []],
  ["Berke Özer", "GK", 77, "Lille", "Ligue 1", "Türkiye", []],
  ["Nabil Bentaleb", "CDM", 77, "Lille", "Ligue 1", "Cezayir", ["CM"]],
  ["Dilane Bakwa", "RW", 77, "Lille", "Ligue 1", "Fransa", ["LW"]],
  ["Olivier Giroud", "ST", 76, "Lille", "Ligue 1", "Fransa", []],
  ["Ethan Mbappé", "CM", 73, "Lille", "Ligue 1", "Fransa", ["CDM"]],
  ["Tanguy Nianzou", "CB", 73, "Lille", "Ligue 1", "Fransa", []],
  ["Başar Önal", "LW", 69, "Lille", "Ligue 1", "Türkiye", ["RW"]],

  ["Corentin Tolisso", "CM", 79, "Olympique Lyonnais", "Ligue 1", "Fransa", ["CDM"]],
  ["Nicolás Tagliafico", "LB", 79, "Olympique Lyonnais", "Ligue 1", "Arjantin", []],
  ["Moussa Niakhaté", "CB", 78, "Olympique Lyonnais", "Ligue 1", "Senegal", []],
  ["Keito Nakamura", "LW", 78, "Olympique Lyonnais", "Ligue 1", "Japonya", []],
  ["Ernest Nuamah", "RW", 77, "Olympique Lyonnais", "Ligue 1", "Gana", ["LW"]],
  ["Mads Bidstrup", "CDM", 76, "Olympique Lyonnais", "Ligue 1", "Danimarka", ["CM"]],
  ["Dominik Greif", "GK", 76, "Olympique Lyonnais", "Ligue 1", "Slovakya", []],
  ["Julien Duranville", "RW", 73, "Olympique Lyonnais", "Ligue 1", "Belçika", ["LW"]],

  // ===== SERIE A (INTER, MILAN, JUVENTUS, NAPOLI, ROMA, ATALANTA, LAZIO — 2026-27) =====
  ["Lautaro Martínez", "ST", 88, "Inter", "Serie A", "Arjantin", ["CF"]],
  ["Nicolò Barella", "CM", 87, "Inter", "Serie A", "İtalya", []],
  ["Alessandro Bastoni", "CB", 87, "Inter", "Serie A", "İtalya", []],
  ["Federico Dimarco", "LB", 86, "Inter", "Serie A", "İtalya", ["LWB","LM"]],
  ["Hakan Çalhanoğlu", "CDM", 86, "Inter", "Serie A", "Türkiye", ["CM"]],
  ["Hakan Çalhanoğlu (TOTW)", "CDM", 89, "Inter", "Serie A", "Türkiye", ["CM"], "totw"],
  ["Marcus Thuram", "ST", 85, "Inter", "Serie A", "Fransa", []],
  ["Yann Sommer", "GK", 84, "Inter", "Serie A", "İsviçre", []],
  ["Benjamin Pavard", "CB", 83, "Inter", "Serie A", "Fransa", ["RB"]],
  ["Davide Frattesi", "CM", 82, "Inter", "Serie A", "İtalya", ["CAM"]],
  ["Piotr Zieliński", "CM", 81, "Inter", "Serie A", "Polonya", ["CAM"]],
  ["Carlos Augusto", "LB", 81, "Inter", "Serie A", "Brezilya", ["CB"]],
  ["Yann Bisseck", "CB", 81, "Inter", "Serie A", "Almanya", []],
  ["Curtis Jones", "CM", 80, "Inter", "Serie A", "İngiltere", []],
  ["Stefan de Vrij", "CB", 79, "Inter", "Serie A", "Hollanda", []],
  ["Petar Sučić", "CDM", 79, "Inter", "Serie A", "Hırvatistan", ["CM"]],
  ["Josep Martínez", "GK", 78, "Inter", "Serie A", "İspanya", []],
  ["Djed Spence", "RB", 77, "Inter", "Serie A", "İngiltere", ["RWB"]],
  ["Kristjan Asllani", "CDM", 76, "Inter", "Serie A", "Arnavutluk", ["CM"]],
  ["Ange-Yoan Bonny", "ST", 76, "Inter", "Serie A", "Fransa", []],
  ["Francesco Pio Esposito", "ST", 73, "Inter", "Serie A", "İtalya", []],
  ["Aleksa Stanković", "CDM", 69, "Inter", "Serie A", "Sırbistan", []],

  ["Mike Maignan", "GK", 87, "AC Milan", "Serie A", "Fransa", []],
  ["Christian Pulisic", "RW", 85, "AC Milan", "Serie A", "ABD", ["CAM","LW"]],
  ["Theo Hernández", "LB", 85, "AC Milan", "Serie A", "Fransa", ["LWB"]],
  ["Luka Modrić", "CM", 83, "AC Milan", "Serie A", "Hırvatistan", ["CAM"]],
  ["Adrien Rabiot", "CM", 83, "AC Milan", "Serie A", "Fransa", ["CDM"]],
  ["Gonçalo Ramos", "ST", 82, "AC Milan", "Serie A", "Portekiz", []],
  ["Youssouf Fofana", "CDM", 82, "AC Milan", "Serie A", "Fransa", ["CM"]],
  ["Fikayo Tomori", "CB", 82, "AC Milan", "Serie A", "İngiltere", []],
  ["Samuele Ricci", "CDM", 81, "AC Milan", "Serie A", "İtalya", ["CM"]],
  ["Strahinja Pavlović", "CB", 80, "AC Milan", "Serie A", "Sırbistan", []],
  ["Ruben Loftus-Cheek", "CM", 79, "AC Milan", "Serie A", "İngiltere", ["CAM"]],
  ["Yunus Musah", "CM", 77, "AC Milan", "Serie A", "ABD", ["RM"]],
  ["Diego Moreira", "LW", 77, "AC Milan", "Serie A", "Portekiz", ["LB","LM"]],
  ["Emerson Royal", "RB", 76, "AC Milan", "Serie A", "Brezilya", []],
  ["Davide Bartesaghi", "LB", 71, "AC Milan", "Serie A", "İtalya", ["CB"]],
  ["Alphadjo Cissé", "CAM", 66, "AC Milan", "Serie A", "İtalya", []],

  ["Bremer", "CB", 86, "Juventus", "Serie A", "Brezilya", []],
  ["Kenan Yıldız", "LW", 85, "Juventus", "Serie A", "Türkiye", ["CAM","ST"]],
  ["Kenan Yıldız (TOTW)", "LW", 89, "Juventus", "Serie A", "Türkiye", ["CAM","ST"], "totw"],
  ["Loïs Openda", "ST", 84, "Juventus", "Serie A", "Belçika", []],
  ["Teun Koopmeiners", "CAM", 83, "Juventus", "Serie A", "Hollanda", ["CM"]],
  ["Khéphren Thuram", "CM", 83, "Juventus", "Serie A", "Fransa", ["CDM"]],
  ["Andrea Cambiaso", "LB", 83, "Juventus", "Serie A", "İtalya", ["RB"]],
  ["Guglielmo Vicario", "GK", 83, "Juventus", "Serie A", "İtalya", []],
  ["Randal Kolo Muani", "ST", 82, "Juventus", "Serie A", "Fransa", ["RW"]],
  ["Manuel Locatelli", "CDM", 82, "Juventus", "Serie A", "İtalya", ["CM"]],
  ["Pierre Kalulu", "CB", 81, "Juventus", "Serie A", "Fransa", ["RB"]],
  ["Francisco Conceição", "RW", 81, "Juventus", "Serie A", "Portekiz", ["RM"]],
  ["Nick Woltemade", "ST", 81, "Juventus", "Serie A", "Almanya", ["CF","CAM"]],
  ["Pape Matar Sarr", "CM", 80, "Juventus", "Serie A", "Senegal", []],
  ["Jhon Lucumí", "CB", 80, "Juventus", "Serie A", "Kolombiya", []],
  ["Federico Gatti", "CB", 80, "Juventus", "Serie A", "İtalya", []],
  ["Weston McKennie", "CM", 79, "Juventus", "Serie A", "ABD", ["RB"]],
  ["Kamil Grabara", "GK", 79, "Juventus", "Serie A", "Polonya", []],
  ["Juan Cabal", "LB", 76, "Juventus", "Serie A", "Kolombiya", ["CB"]],
  ["Kerim Alajbegović", "LW", 68, "Juventus", "Serie A", "Bosna-Hersek", []],

  ["Kevin De Bruyne", "CAM", 87, "Napoli", "Serie A", "Belçika", ["CM"]],
  ["Scott McTominay", "CM", 85, "Napoli", "Serie A", "İskoçya", ["CAM","CDM"]],
  ["Alessandro Buongiorno", "CB", 85, "Napoli", "Serie A", "İtalya", []],
  ["Stanislav Lobotka", "CDM", 83, "Napoli", "Serie A", "Slovakya", ["CM"]],
  ["Giovanni Di Lorenzo", "RB", 82, "Napoli", "Serie A", "İtalya", ["CB"]],
  ["Rasmus Højlund", "ST", 82, "Napoli", "Serie A", "Danimarka", []],
  ["Alex Meret", "GK", 82, "Napoli", "Serie A", "İtalya", []],
  ["David Neres", "RW", 81, "Napoli", "Serie A", "Brezilya", ["LW"]],
  ["Frank Anguissa", "CM", 81, "Napoli", "Serie A", "Kamerun", ["CDM"]],
  ["Amir Rrahmani", "CB", 80, "Napoli", "Serie A", "Kosova", []],
  ["Sam Beukema", "CB", 80, "Napoli", "Serie A", "Hollanda", []],
  ["Noa Lang", "LW", 80, "Napoli", "Serie A", "Hollanda", ["CAM"]],
  ["Matteo Politano", "RW", 79, "Napoli", "Serie A", "İtalya", ["RM"]],
  ["Mathías Olivera", "LB", 79, "Napoli", "Serie A", "Uruguay", []],
  ["Benoît Badiashile", "CB", 78, "Napoli", "Serie A", "Fransa", []],
  ["Billy Gilmour", "CDM", 77, "Napoli", "Serie A", "İskoçya", ["CM"]],
  ["Lorenzo Lucca", "ST", 77, "Napoli", "Serie A", "İtalya", []],
  ["Rafa Marín", "CB", 74, "Napoli", "Serie A", "İspanya", []],

  ["Paulo Dybala", "CAM", 84, "AS Roma", "Serie A", "Arjantin", ["CF","RW"]],
  ["Mile Svilar", "GK", 84, "AS Roma", "Serie A", "Sırbistan", []],
  ["Evan Ndicka", "CB", 82, "AS Roma", "Serie A", "Fildişi Sahili", []],
  ["Gianluca Mancini", "CB", 82, "AS Roma", "Serie A", "İtalya", []],
  ["Manu Koné", "CM", 82, "AS Roma", "Serie A", "Fransa", ["CDM"]],
  ["Nahuel Molina", "RB", 81, "AS Roma", "Serie A", "Arjantin", ["RWB"]],
  ["Donyell Malen", "ST", 81, "AS Roma", "Serie A", "Hollanda", ["RW","LW"]],
  ["Lorenzo Pellegrini", "CAM", 80, "AS Roma", "Serie A", "İtalya", ["CM"]],
  ["Leonardo Balerdi", "CB", 80, "AS Roma", "Serie A", "Arjantin", []],
  ["Matías Soulé", "RW", 80, "AS Roma", "Serie A", "Arjantin", ["CAM"]],
  ["Santiago Castro", "ST", 80, "AS Roma", "Serie A", "Arjantin", []],
  ["Konstantinos Koulierakis", "CB", 79, "AS Roma", "Serie A", "Yunanistan", []],
  ["Bryan Cristante", "CDM", 78, "AS Roma", "Serie A", "İtalya", ["CM"]],
  ["Marten de Roon", "CDM", 78, "AS Roma", "Serie A", "Hollanda", ["CM"]],
  ["Niccolò Pisilli", "CM", 77, "AS Roma", "Serie A", "İtalya", []],
  ["Rodrigo Mora", "CAM", 77, "AS Roma", "Serie A", "Portekiz", ["RW"]],
  ["Zeki Çelik", "RB", 76, "AS Roma", "Serie A", "Türkiye", []],
  ["Devyne Rensch", "RB", 76, "AS Roma", "Serie A", "Hollanda", ["LB"]],

  ["Éderson", "CM", 84, "Atalanta", "Serie A", "Brezilya", ["CDM"]],
  ["Charles De Ketelaere", "CAM", 83, "Atalanta", "Serie A", "Belçika", ["CF","RW"]],
  ["Marco Carnesecchi", "GK", 83, "Atalanta", "Serie A", "İtalya", []],
  ["Giorgio Scalvini", "CB", 82, "Atalanta", "Serie A", "İtalya", []],
  ["Gianluca Scamacca", "ST", 82, "Atalanta", "Serie A", "İtalya", []],
  ["Isak Hien", "CB", 81, "Atalanta", "Serie A", "İsveç", []],
  ["Franck Kessié", "CDM", 81, "Atalanta", "Serie A", "Fildişi Sahili", ["CM"]],
  ["Raoul Bellanova", "RB", 80, "Atalanta", "Serie A", "İtalya", ["RWB","RM"]],
  ["Odilon Kossounou", "CB", 80, "Atalanta", "Serie A", "Fildişi Sahili", []],
  ["Giacomo Raspadori", "CF", 79, "Atalanta", "Serie A", "İtalya", ["ST","CAM"]],
  ["Lazar Samardžić", "CAM", 79, "Atalanta", "Serie A", "Sırbistan", ["CM"]],
  ["Mario Pašalić", "CM", 79, "Atalanta", "Serie A", "Hırvatistan", ["CAM"]],
  ["Eljif Elmas", "CAM", 78, "Atalanta", "Serie A", "Kuzey Makedonya", ["LW","CM"]],
  ["Nikola Krstović", "ST", 77, "Atalanta", "Serie A", "Karadağ", []],

  ["Mattia Zaccagni", "LW", 82, "Lazio", "Serie A", "İtalya", ["LM"]],
  ["Alessio Romagnoli", "CB", 80, "Lazio", "Serie A", "İtalya", []],
  ["Nicolò Rovella", "CDM", 80, "Lazio", "Serie A", "İtalya", ["CM"]],
  ["Iván Provedel", "GK", 80, "Lazio", "Serie A", "İtalya", []],
  ["Nuno Tavares", "LB", 78, "Lazio", "Serie A", "Portekiz", ["LWB"]],
  ["Boulaye Dia", "ST", 78, "Lazio", "Serie A", "Senegal", ["CF"]],
  ["Gustav Isaksen", "RW", 78, "Lazio", "Serie A", "Danimarka", []],
  ["Fisayo Dele-Bashiru", "CM", 75, "Lazio", "Serie A", "Nijerya", ["CAM"]],

  // ===== LIGA PORTUGAL, EREDIVISIE, SAUDI PRO LEAGUE, MLS (2026-27) =====
  ["Diogo Costa", "GK", 85, "FC Porto", "Liga Portugal", "Portekiz", []],
  ["Samu Aghehowa", "ST", 82, "FC Porto", "Liga Portugal", "İspanya", []],
  ["Alan Varela", "CDM", 81, "FC Porto", "Liga Portugal", "Arjantin", ["CM"]],
  ["Pepê", "LW", 80, "FC Porto", "Liga Portugal", "Brezilya", ["RW","RB"]],
  ["Jakub Kiwior", "CB", 79, "FC Porto", "Liga Portugal", "Polonya", ["LB"]],
  ["Victor Froholdt", "CM", 77, "FC Porto", "Liga Portugal", "Danimarka", ["CAM"]],
  ["Francisco Moura", "LB", 77, "FC Porto", "Liga Portugal", "Portekiz", []],
  ["Martim Fernandes", "RB", 75, "FC Porto", "Liga Portugal", "Portekiz", []],

  ["Vangelis Pavlidis", "ST", 82, "Benfica", "Liga Portugal", "Yunanistan", []],
  ["Anatoliy Trubin", "GK", 82, "Benfica", "Liga Portugal", "Ukrayna", []],
  ["Jhon Durán", "ST", 81, "Benfica", "Liga Portugal", "Kolombiya", []],
  ["António Silva", "CB", 80, "Benfica", "Liga Portugal", "Portekiz", []],
  ["Fredrik Aursnes", "CM", 80, "Benfica", "Liga Portugal", "Norveç", ["LB"]],
  ["Florentino Luís", "CDM", 79, "Benfica", "Liga Portugal", "Portekiz", []],
  ["Nicolás Otamendi", "CB", 78, "Benfica", "Liga Portugal", "Arjantin", []],
  ["Tomás Araújo", "CB", 78, "Benfica", "Liga Portugal", "Portekiz", ["RB"]],
  ["Claudio Echeverri", "CAM", 76, "Benfica", "Liga Portugal", "Arjantin", ["LW"]],
  ["Andreas Schjelderup", "LW", 76, "Benfica", "Liga Portugal", "Norveç", []],

  ["Pedro Gonçalves", "CAM", 83, "Sporting CP", "Liga Portugal", "Portekiz", ["LW","CM"]],
  ["Gonçalo Inácio", "CB", 82, "Sporting CP", "Liga Portugal", "Portekiz", []],
  ["Francisco Trincão", "RW", 81, "Sporting CP", "Liga Portugal", "Portekiz", ["CAM"]],
  ["Ousmane Diomande", "CB", 81, "Sporting CP", "Liga Portugal", "Fildişi Sahili", []],
  ["Rodrigo Zalazar", "CM", 79, "Sporting CP", "Liga Portugal", "Uruguay", ["CAM"]],
  ["Maxi Araújo", "LM", 78, "Sporting CP", "Liga Portugal", "Uruguay", ["LB","LW"]],
  ["Daniel Bragança", "CM", 78, "Sporting CP", "Liga Portugal", "Portekiz", []],
  ["Sergi Altimira", "CDM", 76, "Sporting CP", "Liga Portugal", "İspanya", ["CM"]],
  ["Franco Israel", "GK", 76, "Sporting CP", "Liga Portugal", "Uruguay", []],
  ["Issa Doumbia", "CM", 70, "Sporting CP", "Liga Portugal", "İtalya", []],

  ["Jerdy Schouten", "CDM", 81, "PSV", "Eredivisie", "Hollanda", ["CB"]],
  ["Lutsharel Geertruida", "RB", 80, "PSV", "Eredivisie", "Hollanda", ["CB"]],
  ["Sergiño Dest", "RB", 79, "PSV", "Eredivisie", "ABD", ["LB"]],
  ["Matěj Kovář", "GK", 78, "PSV", "Eredivisie", "Çekya", []],
  ["Ricardo Pepi", "ST", 78, "PSV", "Eredivisie", "ABD", []],
  ["Filip Kostić", "LM", 78, "PSV", "Eredivisie", "Sırbistan", ["LW","LWB"]],
  ["Sven Mijnans", "CAM", 78, "PSV", "Eredivisie", "Hollanda", ["CM"]],
  ["Dennis Man", "RW", 77, "PSV", "Eredivisie", "Romanya", ["RM"]],
  ["Guus Til", "CAM", 77, "PSV", "Eredivisie", "Hollanda", []],
  ["Paul Wanner", "CAM", 76, "PSV", "Eredivisie", "Almanya", ["RW"]],
  ["Ivan Perišić", "LW", 76, "PSV", "Eredivisie", "Hırvatistan", ["LM","RW"]],
  ["Ruben van Bommel", "LW", 74, "PSV", "Eredivisie", "Hollanda", []],

  ["Marc-André ter Stegen", "GK", 84, "Ajax", "Eredivisie", "Almanya", []],
  ["Julian Brandt", "CAM", 83, "Ajax", "Eredivisie", "Almanya", ["CM"]],
  ["Jorrel Hato", "LB", 80, "Ajax", "Eredivisie", "Hollanda", ["CB"]],
  ["Tolu Arokodare", "ST", 79, "Ajax", "Eredivisie", "Nijerya", []],
  ["Yves Bissouma", "CDM", 79, "Ajax", "Eredivisie", "Mali", ["CM"]],
  ["Brian Brobbey", "ST", 78, "Ajax", "Eredivisie", "Hollanda", []],
  ["Kenneth Taylor", "CM", 78, "Ajax", "Eredivisie", "Hollanda", []],
  ["Josip Šutalo", "CB", 78, "Ajax", "Eredivisie", "Hırvatistan", []],
  ["Marcos Leonardo", "ST", 78, "Ajax", "Eredivisie", "Brezilya", []],
  ["Youri Baas", "CB", 73, "Ajax", "Eredivisie", "Hollanda", ["LB"]],

  ["Quinten Timber", "CM", 80, "Feyenoord", "Eredivisie", "Hollanda", ["CDM"]],
  ["Sem Steijn", "CAM", 78, "Feyenoord", "Eredivisie", "Hollanda", []],
  ["Anis Hadj Moussa", "RW", 77, "Feyenoord", "Eredivisie", "Cezayir", []],
  ["Jakub Moder", "CM", 76, "Feyenoord", "Eredivisie", "Polonya", ["CDM"]],
  ["Reiss Nelson", "LW", 75, "Feyenoord", "Eredivisie", "İngiltere", ["RW"]],
  ["Thomas Beelen", "CB", 75, "Feyenoord", "Eredivisie", "Hollanda", []],
  ["Mika Mármol", "CB", 75, "Feyenoord", "Eredivisie", "İspanya", ["LB"]],
  ["Givairo Read", "RB", 73, "Feyenoord", "Eredivisie", "Hollanda", []],
  ["Nacho Ferri", "ST", 72, "Feyenoord", "Eredivisie", "İspanya", []],
  ["Tjark Ernst", "GK", 72, "Feyenoord", "Eredivisie", "Almanya", []],
  ["Shaqueel van Persie", "ST", 65, "Feyenoord", "Eredivisie", "Hollanda", []],

  ["Cristiano Ronaldo", "ST", 85, "Al-Nassr", "Roshn Saudi League", "Portekiz", []],
  ["Cristiano Ronaldo (TOTW)", "ST", 89, "Al-Nassr", "Roshn Saudi League", "Portekiz", [], "totw"],
  ["Sadio Mané", "LW", 82, "Al-Nassr", "Roshn Saudi League", "Senegal", ["LM","ST"]],
  ["Kingsley Coman", "LW", 82, "Al-Nassr", "Roshn Saudi League", "Fransa", ["RW"]],
  ["João Félix", "CAM", 82, "Al-Nassr", "Roshn Saudi League", "Portekiz", ["CF","LW"]],
  ["Mohamed Simakan", "CB", 81, "Al-Nassr", "Roshn Saudi League", "Fransa", ["RB"]],
  ["Íñigo Martínez", "CB", 81, "Al-Nassr", "Roshn Saudi League", "İspanya", []],
  ["Bento", "GK", 80, "Al-Nassr", "Roshn Saudi League", "Brezilya", []],
  ["Otávio", "CM", 80, "Al-Nassr", "Roshn Saudi League", "Portekiz", ["CAM"]],
  ["Wesley", "LW", 73, "Al-Nassr", "Roshn Saudi League", "Brezilya", []],

  ["Sergej Milinković-Savić", "CM", 85, "Al-Hilal", "Roshn Saudi League", "Sırbistan", ["CAM"]],
  ["Ollie Watkins", "ST", 84, "Al-Hilal", "Roshn Saudi League", "İngiltere", []],
  ["Rúben Neves", "CDM", 84, "Al-Hilal", "Roshn Saudi League", "Portekiz", ["CM"]],
  ["Gabriel Martinelli", "LW", 83, "Al-Hilal", "Roshn Saudi League", "Brezilya", ["LM"]],
  ["Yassine Bounou", "GK", 83, "Al-Hilal", "Roshn Saudi League", "Fas", []],
  ["Kalidou Koulibaly", "CB", 81, "Al-Hilal", "Roshn Saudi League", "Senegal", []],
  ["Malcom", "RW", 81, "Al-Hilal", "Roshn Saudi League", "Brezilya", ["CAM"]],
  ["Crysencio Summerville", "LW", 79, "Al-Hilal", "Roshn Saudi League", "Hollanda", ["RW"]],
  ["Salem Al-Dawsari", "LW", 78, "Al-Hilal", "Roshn Saudi League", "Suudi Arabistan", ["CAM"]],

  ["Moussa Diaby", "RW", 83, "Al-Ittihad", "Roshn Saudi League", "Fransa", ["RM","LW"]],
  ["Houssem Aouar", "CAM", 79, "Al-Ittihad", "Roshn Saudi League", "Cezayir", ["CM"]],
  ["Steven Bergwijn", "LW", 78, "Al-Ittihad", "Roshn Saudi League", "Hollanda", []],
  ["Predrag Rajković", "GK", 78, "Al-Ittihad", "Roshn Saudi League", "Sırbistan", []],
  ["Danilo Pereira", "CB", 78, "Al-Ittihad", "Roshn Saudi League", "Portekiz", ["CDM"]],

  ["Riyad Mahrez", "RW", 82, "Al-Ahli", "Roshn Saudi League", "Cezayir", ["RM"]],
  ["Ivan Toney", "ST", 82, "Al-Ahli", "Roshn Saudi League", "İngiltere", []],
  ["Merih Demiral", "CB", 79, "Al-Ahli", "Roshn Saudi League", "Türkiye", []],
  ["Roger Ibañez", "CB", 79, "Al-Ahli", "Roshn Saudi League", "Brezilya", []],
  ["Édouard Mendy", "GK", 79, "Al-Ahli", "Roshn Saudi League", "Senegal", []],
  ["Gabri Veiga", "CAM", 78, "Al-Ahli", "Roshn Saudi League", "İspanya", ["CM"]],

  ["Lionel Messi", "CAM", 88, "Inter Miami", "MLS", "Arjantin", ["RW","CF"]],
  ["Rodrigo De Paul", "CM", 82, "Inter Miami", "MLS", "Arjantin", ["CDM"]],
  ["Casemiro", "CDM", 80, "Inter Miami", "MLS", "Brezilya", []],
  ["Luis Suárez", "ST", 80, "Inter Miami", "MLS", "Uruguay", []],
  ["Jordi Alba", "LB", 78, "Inter Miami", "MLS", "İspanya", []],
  ["Sergio Busquets", "CDM", 78, "Inter Miami", "MLS", "İspanya", []],
  ["Drake Callender", "GK", 73, "Inter Miami", "MLS", "ABD", []],
  ["Benjamín Cremaschi", "CM", 70, "Inter Miami", "MLS", "ABD", ["CAM"]],

  // ===== EK 2026-2027 ROTASYON & GENÇ KADRO OYUNCULARI (63-75 OVR DENGESİ) =====
  ["Ada Yüzgeç", "ST", 64, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Enes Emre Büyük", "GK", 63, "Galatasaray", "Süper Lig", "Türkiye", []],
  ["Kuzey Sapaz", "GK", 63, "Fenerbahçe", "Süper Lig", "Türkiye", []],
  ["Ben Davies", "LB", 75, "Tottenham Hotspur", "Premier League", "Galler", ["CB"]],
  ["Brandon Austin", "GK", 68, "Tottenham Hotspur", "Premier League", "İngiltere", []],
  ["Luca Williams-Barnett", "CAM", 66, "Tottenham Hotspur", "Premier League", "İngiltere", ["RW"]],
  ["Kauã Prates", "LB", 68, "Borussia Dortmund", "Bundesliga", "Brezilya", []],
  ["Alexander Meyer", "GK", 73, "Borussia Dortmund", "Bundesliga", "Almanya", []],
  ["Lukas Klostermann", "RB", 76, "RB Leipzig", "Bundesliga", "Almanya", ["CB"]],
  ["Leopold Zingerle", "GK", 69, "RB Leipzig", "Bundesliga", "Almanya", []],
  ["Abdoul Koné", "CB", 68, "RB Leipzig", "Bundesliga", "Fransa", ["RB"]],
  ["Janis Blaswich", "GK", 74, "Bayer 04 Leverkusen", "Bundesliga", "Almanya", []],
  ["Afonso Moreira", "RW", 69, "Bayer 04 Leverkusen", "Bundesliga", "Portekiz", ["LW"]],
  ["Oscar Højlund", "CM", 73, "Eintracht Frankfurt", "Bundesliga", "Danimarka", ["CDM"]],
  ["Noel Aseko", "CDM", 67, "Eintracht Frankfurt", "Bundesliga", "Almanya", ["CM"]],
  ["Younes Ebnoutalib", "ST", 68, "Eintracht Frankfurt", "Bundesliga", "Almanya", []],
  ["Ramon Hendriks", "LB", 72, "VfB Stuttgart", "Bundesliga", "Hollanda", ["CB"]],
  ["Badredine Bouanani", "RW", 74, "VfB Stuttgart", "Bundesliga", "Cezayir", ["CAM"]],
  ["Nikolas Nartey", "CM", 71, "VfB Stuttgart", "Bundesliga", "Danimarka", ["LB"]],
  ["Luca Jaquez", "CB", 69, "VfB Stuttgart", "Bundesliga", "İsviçre", []],
  ["Lazar Jovanović", "RW", 68, "VfB Stuttgart", "Bundesliga", "Sırbistan", ["RM"]],
  ["Antonio Vergara", "CM", 68, "Napoli", "Serie A", "İtalya", ["CAM"]],
  ["Costantino Favasuli", "RB", 67, "Napoli", "Serie A", "İtalya", ["LB","RM"]],
  ["Luca Marianucci", "CB", 68, "Napoli", "Serie A", "İtalya", []],
  ["Pierluigi Gollini", "GK", 74, "AS Roma", "Serie A", "İtalya", []],
  ["Daniele Ghilardi", "CB", 71, "AS Roma", "Serie A", "İtalya", []],
  ["Emanuele Lulli", "RB", 65, "AS Roma", "Serie A", "İtalya", []],
  ["Marco Sportiello", "GK", 74, "Atalanta", "Serie A", "İtalya", []],
  ["Lorenzo Bernasconi", "LB", 67, "Atalanta", "Serie A", "İtalya", ["LWB"]],
  ["Relja Obrić", "CB", 66, "Atalanta", "Serie A", "Slovenya", []],
  ["Pau Navarro", "CB", 71, "Villarreal", "LaLiga", "İspanya", ["RB"]],
  ["Carlos Romero", "LB", 73, "Villarreal", "LaLiga", "İspanya", []],
  ["Alex Freeman", "RB", 68, "Villarreal", "LaLiga", "ABD", []],
  ["Carlos Macià", "CM", 66, "Villarreal", "LaLiga", "İspanya", ["CDM"]],
  ["Alejandro Padilla", "GK", 71, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Hugo Rincón", "RB", 71, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Alejandro Rego", "CM", 68, "Athletic Bilbao", "LaLiga", "İspanya", ["CDM"]],
  ["Nico Serrano", "LW", 71, "Athletic Bilbao", "LaLiga", "İspanya", ["RW"]],
  ["Maroan Sannadi", "ST", 72, "Athletic Bilbao", "LaLiga", "İspanya", []],
  ["Ulisses Garcia", "LB", 72, "Olympique de Marseille", "Ligue 1", "İsviçre", []],
  ["Himad Abdelli", "CAM", 74, "Olympique de Marseille", "Ligue 1", "Cezayir", ["CM"]],
  ["Tochukwu Nnadi", "CDM", 69, "Olympique de Marseille", "Ligue 1", "Nijerya", []],
  ["Mathys Detourbet", "LW", 66, "AS Monaco", "Ligue 1", "Fransa", []],
  ["Gijs Smal", "LB", 73, "Feyenoord", "Eredivisie", "Hollanda", []],
  ["Jordan Bos", "LB", 72, "Feyenoord", "Eredivisie", "Avustralya", []],
  ["Luciano Valente", "CAM", 72, "Feyenoord", "Eredivisie", "İtalya", ["LW"]],
  ["Gonçalo Borges", "RW", 72, "Feyenoord", "Eredivisie", "Portekiz", ["LW"]],
  ["Gjivai Zechiël", "CM", 69, "Feyenoord", "Eredivisie", "Hollanda", ["CDM"]],
  ["Kiliann Sildillia", "RB", 75, "PSV", "Eredivisie", "Fransa", ["CB"]],
  ["Mauro Júnior", "LB", 75, "PSV", "Eredivisie", "Brezilya", ["CDM"]],
  ["Adamo Nagalo", "CB", 73, "PSV", "Eredivisie", "Burkina Faso", []],
  ["Esmir Bajraktarević", "RW", 69, "PSV", "Eredivisie", "Bosna-Hersek", ["RM"]],
  ["Noah Fernandez", "CM", 66, "PSV", "Eredivisie", "Belçika", ["CAM"]]
];

let PLAYERS = RAW_FC27_PLAYERS.map((row, index) => {
  const [name, pos, rating, club, league, nation, alt, explicitRarity] = row;
  const baseName = name.replace(/\s*\((TOTY|TOTS|TOTW|ICON|HERO)\)\s*/gi, '').trim();
  const base = rating - 3;
  const boost = pos === "GK" ? {pac:-22,sho:-32,pas:0,dri:-6,def:8,phy:4}
    : ["CB","LB","RB","CDM"].includes(pos) ? {pac:-1,sho:-11,pas:0,dri:-2,def:7,phy:5}
    : ["ST","CF","LW","RW"].includes(pos) ? {pac:6,sho:6,pas:0,dri:5,def:-18,phy:2}
    : {pac:1,sho:1,pas:6,dri:4,def:-2,phy:1};
  const stat = (key, off) => Math.max(38, Math.min(99, base + boost[key] + ((index * off) % 7) - 3));
  const rarity = explicitRarity || (rating >= 75 ? "gold" : rating >= 65 ? "silver" : "bronze");
  const isSpecial = Boolean(explicitRarity);
  return {
    id: index + 1, name, baseName, pos, rating, club, league, nation, alt: alt || [], rarity, isSpecial,
    pac: stat("pac", 3), sho: stat("sho", 5), pas: stat("pas", 7),
    dri: stat("dri", 2), def: stat("def", 4), phy: stat("phy", 6)
  };
});

const MANAGERS = [
  { id: "m1", idx: 0, name: "Hansi Flick", league: "LaLiga", nation: "Almanya" },
  { id: "m2", idx: 1, name: "Enzo Maresca", league: "Premier League", nation: "İtalya" },
  { id: "m3", idx: 2, name: "Xabi Alonso", league: "Premier League", nation: "İspanya" },
  { id: "m4", idx: 3, name: "Simone Inzaghi", league: "Roshn Saudi League", nation: "İtalya" },
  { id: "m5", idx: 4, name: "Luis Enrique", league: "Ligue 1", nation: "İspanya" },
  { id: "m6", idx: 5, name: "Mikel Arteta", league: "Premier League", nation: "İspanya" },
  { id: "m7", idx: 6, name: "Vincent Kompany", league: "Bundesliga", nation: "Belçika" },
  { id: "m8", idx: 7, name: "Okan Buruk", league: "Süper Lig", nation: "Türkiye" },
  { id: "m9", idx: 8, name: "Vincenzo Italiano", league: "Süper Lig", nation: "İtalya" },
  { id: "m10", idx: 9, name: "Nuri Şahin", league: "Süper Lig", nation: "Türkiye" },
  { id: "m11", idx: 10, name: "Diego Simeone", league: "LaLiga", nation: "Arjantin" },
  { id: "m12", idx: 11, name: "Cristian Chivu", league: "Serie A", nation: "Romanya" },
  { id: "m13", idx: 12, name: "Luciano Spalletti", league: "Serie A", nation: "İtalya" },
  { id: "m14", idx: 13, name: "Rúben Amorim", league: "Serie A", nation: "Portekiz" },
  { id: "m15", idx: 14, name: "Mauricio Pochettino", league: "Premier League", nation: "Arjantin" }
];

const FORMATIONS = [
  { name: "4-3-3 (4) Atak", slots: [
    { pos: "GK", x: 50, y: 89 },
    { pos: "LB", x: 15, y: 69 }, { pos: "CB", x: 38, y: 72 }, { pos: "CB", x: 62, y: 72 }, { pos: "RB", x: 85, y: 69 },
    { pos: "CM", x: 28, y: 48 }, { pos: "CAM", x: 50, y: 37 }, { pos: "CM", x: 72, y: 48 },
    { pos: "LW", x: 18, y: 18 }, { pos: "ST", x: 50, y: 13 }, { pos: "RW", x: 82, y: 18 }
  ]},
  { name: "4-2-3-1 Geniş", slots: [
    { pos: "GK", x: 50, y: 89 },
    { pos: "LB", x: 15, y: 69 }, { pos: "CB", x: 38, y: 72 }, { pos: "CB", x: 62, y: 72 }, { pos: "RB", x: 85, y: 69 },
    { pos: "CDM", x: 36, y: 52 }, { pos: "CDM", x: 64, y: 52 },
    { pos: "LM", x: 17, y: 33 }, { pos: "CAM", x: 50, y: 33 }, { pos: "RM", x: 83, y: 33 },
    { pos: "ST", x: 50, y: 13 }
  ]},
  { name: "4-1-2-1-2 (2) Dar", slots: [
    { pos: "GK", x: 50, y: 89 },
    { pos: "LB", x: 15, y: 69 }, { pos: "CB", x: 38, y: 72 }, { pos: "CB", x: 62, y: 72 }, { pos: "RB", x: 85, y: 69 },
    { pos: "CDM", x: 50, y: 54 }, { pos: "CM", x: 28, y: 41 }, { pos: "CM", x: 72, y: 41 },
    { pos: "CAM", x: 50, y: 27 }, { pos: "ST", x: 35, y: 13 }, { pos: "ST", x: 65, y: 13 }
  ]},
  { name: "4-4-2 Düz", slots: [
    { pos: "GK", x: 50, y: 89 },
    { pos: "LB", x: 15, y: 69 }, { pos: "CB", x: 38, y: 72 }, { pos: "CB", x: 62, y: 72 }, { pos: "RB", x: 85, y: 69 },
    { pos: "LM", x: 15, y: 44 }, { pos: "CM", x: 38, y: 46 }, { pos: "CM", x: 62, y: 46 }, { pos: "RM", x: 85, y: 44 },
    { pos: "ST", x: 36, y: 15 }, { pos: "ST", x: 64, y: 15 }
  ]},
  { name: "3-4-2-1", slots: [
    { pos: "GK", x: 50, y: 89 },
    { pos: "CB", x: 24, y: 70 }, { pos: "CB", x: 50, y: 69 }, { pos: "CB", x: 76, y: 70 },
    { pos: "LM", x: 15, y: 46 }, { pos: "CM", x: 38, y: 48 }, { pos: "CM", x: 62, y: 48 }, { pos: "RM", x: 85, y: 46 },
    { pos: "CAM", x: 34, y: 27 }, { pos: "CAM", x: 66, y: 27 }, { pos: "ST", x: 50, y: 13 }
  ]}
];

// 2026-2027 Transfermarkt Verified Positional 11-man AI Lineups
const OPPONENT_POOLS = [
  [
    { name: "Galatasaray", rating: 82, chem: 29, lineup: [
      {n:"Uğurcan Çakır",p:"GK"}, {n:"Jakobs",p:"LB"}, {n:"Abdülkerim",p:"CB"}, {n:"Davinson",p:"CB"}, {n:"Singo",p:"RB"},
      {n:"Torreira",p:"CDM"}, {n:"İlkay Gündoğan",p:"CM"}, {n:"Gabriel Sara",p:"CAM"},
      {n:"Rafael Leão",p:"LW"}, {n:"Victor Osimhen",p:"ST"}, {n:"Leroy Sané",p:"RW"}
    ]},
    { name: "Fenerbahçe", rating: 82, chem: 28, lineup: [
      {n:"Ederson",p:"GK"}, {n:"Oosterwolde",p:"LB"}, {n:"Nathan Aké",p:"CB"}, {n:"Škriniar",p:"CB"}, {n:"Nélson Semedo",p:"RB"},
      {n:"Kanté",p:"CDM"}, {n:"Guendouzi",p:"CM"}, {n:"Asensio",p:"CAM"},
      {n:"Kerem Aktürkoğlu",p:"LW"}, {n:"Romelu Lukaku",p:"ST"}, {n:"Mason Greenwood",p:"RW"}
    ]},
    { name: "Beşiktaş", rating: 80, chem: 27, lineup: [
      {n:"Nübel",p:"GK"}, {n:"Rıdvan Yılmaz",p:"LB"}, {n:"Agbadou",p:"CB"}, {n:"Tiago Djaló",p:"CB"}, {n:"Amir Murillo",p:"RB"},
      {n:"Wilfred Ndidi",p:"CDM"}, {n:"Orkun Kökçü",p:"CM"}, {n:"Fabio Miretti",p:"CAM"},
      {n:"Leandro Trossard",p:"LW"}, {n:"Dušan Vlahović",p:"ST"}, {n:"Václav Černý",p:"RW"}
    ]},
    { name: "Trabzonspor", rating: 79, chem: 27, lineup: [
      {n:"André Onana",p:"GK"}, {n:"Eskihellaç",p:"LB"}, {n:"Stefan Savić",p:"CB"}, {n:"Batagov",p:"CB"}, {n:"Wagner Pina",p:"RB"},
      {n:"Fabinho",p:"CDM"}, {n:"Batista Mendy",p:"CM"}, {n:"Ernest Muçi",p:"CAM"},
      {n:"Aral Şimşir",p:"LW"}, {n:"Paul Onuachu",p:"ST"}, {n:"Mohamed Salah",p:"RW"}
    ]}
  ],
  [
    { name: "Atlético Madrid", rating: 85, chem: 30, lineup: [
      {n:"Jan Oblak",p:"GK"}, {n:"Grimaldo",p:"LB"}, {n:"Cristian Romero",p:"CB"}, {n:"Le Normand",p:"CB"}, {n:"Marcos Llorente",p:"RB"},
      {n:"Hjulmand",p:"CDM"}, {n:"Pablo Barrios",p:"CM"}, {n:"Álex Baena",p:"CAM"},
      {n:"Lookman",p:"LW"}, {n:"Julián Álvarez",p:"ST"}, {n:"Jonathan David",p:"RW"}
    ]},
    { name: "Inter", rating: 86, chem: 31, lineup: [
      {n:"Sommer",p:"GK"}, {n:"Dimarco",p:"LB"}, {n:"Bastoni",p:"CB"}, {n:"Pavard",p:"CB"}, {n:"Djed Spence",p:"RB"},
      {n:"Çalhanoğlu",p:"CDM"}, {n:"Barella",p:"CM"}, {n:"Frattesi",p:"CAM"},
      {n:"Carlos Augusto",p:"LW"}, {n:"Lautaro",p:"ST"}, {n:"Marcus Thuram",p:"RW"}
    ]},
    { name: "Juventus", rating: 84, chem: 29, lineup: [
      {n:"Vicario",p:"GK"}, {n:"Cambiaso",p:"LB"}, {n:"Bremer",p:"CB"}, {n:"Kalulu",p:"CB"}, {n:"Federico Gatti",p:"RB"},
      {n:"Locatelli",p:"CDM"}, {n:"K. Thuram",p:"CM"}, {n:"Koopmeiners",p:"CAM"},
      {n:"Kenan Yıldız",p:"LW"}, {n:"Loïs Openda",p:"ST"}, {n:"Conceição",p:"RW"}
    ]},
    { name: "Chelsea", rating: 85, chem: 30, lineup: [
      {n:"Emi Martínez",p:"GK"}, {n:"Pep Chavarría",p:"LB"}, {n:"Levi Colwill",p:"CB"}, {n:"Lacroix",p:"CB"}, {n:"Reece James",p:"RB"},
      {n:"Caicedo",p:"CDM"}, {n:"Roméo Lavia",p:"CM"}, {n:"Cole Palmer",p:"CAM"},
      {n:"Pedro Neto",p:"LW"}, {n:"João Pedro",p:"ST"}, {n:"Estêvão",p:"RW"}
    ]}
  ],
  [
    { name: "Bayern München", rating: 88, chem: 31, lineup: [
      {n:"Neuer",p:"GK"}, {n:"Davies",p:"LB"}, {n:"Jonathan Tah",p:"CB"}, {n:"Upamecano",p:"CB"}, {n:"Laimer",p:"RB"},
      {n:"Kimmich",p:"CDM"}, {n:"Pavlović",p:"CM"}, {n:"Musiala",p:"CAM"},
      {n:"Luis Díaz",p:"LW"}, {n:"Harry Kane",p:"ST"}, {n:"Michael Olise",p:"RW"}
    ]},
    { name: "Arsenal", rating: 88, chem: 32, lineup: [
      {n:"David Raya",p:"GK"}, {n:"Lewis-Skelly",p:"LB"}, {n:"Gabriel",p:"CB"}, {n:"Saliba",p:"CB"}, {n:"Timber",p:"RB"},
      {n:"Zubimendi",p:"CDM"}, {n:"Declan Rice",p:"CM"}, {n:"Ødegaard",p:"CAM"},
      {n:"Eberechi Eze",p:"LW"}, {n:"Gyökeres",p:"ST"}, {n:"Bukayo Saka",p:"RW"}
    ]},
    { name: "Liverpool", rating: 87, chem: 31, lineup: [
      {n:"Alisson",p:"GK"}, {n:"Kerkez",p:"LB"}, {n:"van Dijk",p:"CB"}, {n:"Ronald Araújo",p:"CB"}, {n:"Frimpong",p:"RB"},
      {n:"Gravenberch",p:"CDM"}, {n:"Mac Allister",p:"CM"}, {n:"Szoboszlai",p:"CAM"},
      {n:"Bradley Barcola",p:"LW"}, {n:"Alexander Isak",p:"ST"}, {n:"Florian Wirtz",p:"RW"}
    ]}
  ],
  [
    { name: "Real Madrid", rating: 90, chem: 33, lineup: [
      {n:"Courtois",p:"GK"}, {n:"Cucurella",p:"LB"}, {n:"Rüdiger",p:"CB"}, {n:"Konaté",p:"CB"}, {n:"Trent",p:"RB"},
      {n:"Tchouaméni",p:"CDM"}, {n:"Valverde",p:"CM"}, {n:"Bellingham",p:"CAM"},
      {n:"Vinícius Jr",p:"LW"}, {n:"Mbappé",p:"ST"}, {n:"Arda Güler",p:"RW"}
    ]},
    { name: "FC Barcelona", rating: 89, chem: 33, lineup: [
      {n:"Joan García",p:"GK"}, {n:"Balde",p:"LB"}, {n:"Cubarsí",p:"CB"}, {n:"Christensen",p:"CB"}, {n:"Koundé",p:"RB"},
      {n:"Rodri",p:"CDM"}, {n:"Pedri",p:"CM"}, {n:"Dani Olmo",p:"CAM"},
      {n:"Anthony Gordon",p:"LW"}, {n:"Raphinha",p:"ST"}, {n:"Lamine Yamal",p:"RW"}
    ]},
    { name: "Paris Saint-Germain", rating: 89, chem: 33, lineup: [
      {n:"Chevalier",p:"GK"}, {n:"Nuno Mendes",p:"LB"}, {n:"Pacho",p:"CB"}, {n:"Marquinhos",p:"CB"}, {n:"Hakimi",p:"RB"},
      {n:"João Neves",p:"CDM"}, {n:"Vitinha",p:"CM"}, {n:"Désiré Doué",p:"CAM"},
      {n:"Kvaratskhelia",p:"LW"}, {n:"Dembélé",p:"ST"}, {n:"Akliouche",p:"RW"}
    ]},
    { name: "Manchester City", rating: 88, chem: 32, lineup: [
      {n:"Donnarumma",p:"GK"}, {n:"Gvardiol",p:"LB"}, {n:"Rúben Dias",p:"CB"}, {n:"Marc Guéhi",p:"CB"}, {n:"Matheus Nunes",p:"RB"},
      {n:"Enzo Fernández",p:"CDM"}, {n:"Elliot Anderson",p:"CM"}, {n:"Phil Foden",p:"CAM"},
      {n:"Iliman Ndiaye",p:"LW"}, {n:"Haaland",p:"ST"}, {n:"Jérémy Doku",p:"RW"}
    ]}
  ]
];

// ==================== GAME STATE ====================
let state = {
  formation: null,
  xi: Array(11).fill(null),
  bench: Array(10).fill(null),
  reserves: Array(5).fill(null),
  manager: null,
  captainId: null,
  pickedPlayerIds: new Set(),
  pickedBaseNames: new Set(),
  shownPlayerIds: new Set(),
  shownBaseNames: new Set(),
  activePicker: null,
  swapSelection: null,
  dragSource: null,
  currentRound: 0,
  roundResults: ["pending", "pending", "pending", "pending"],
  tournamentOpponents: [],
  wins: 0,
  matchRunning: false,
  is3DView: true,
  watchMode: 'normal', // 'slow' | 'normal' | 'fast'
  highlights: [],
  isOnlineMatch: false
};

// Strips all promo/card-type tags so TOTS/TOTY/ICON/HERO never appear next to names or in match commentary
function cleanPlayerDisplayName(rawName) {
  if (!rawName) return 'Oyuncu';
  return String(rawName).replace(/\s*\((TOTY|TOTS|TOTW|ICON|HERO|BL|L1|ATA|LAZ)\)\s*/gi, '').trim();
}

// ==================== TOP SLIDE-DOWN WARNING TOAST & MANDATORY TEAM NAME ====================
let warningToastTimer = null;

function showTopWarning(message, focusTargetId = null) {
  const toast = document.getElementById('top-warning-toast');
  const txt = document.getElementById('top-warning-text');
  if (txt) txt.textContent = message;
  if (toast) {
    toast.classList.add('visible');
    if (warningToastTimer) clearTimeout(warningToastTimer);
    warningToastTimer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 3600);
  }
  const targetId = focusTargetId || (document.getElementById('screen-online')?.classList.contains('active') ? 'online-team-name-input' : 'main-team-name');
  const inp = document.getElementById(targetId);
  if (inp) {
    inp.classList.remove('input-error-shake');
    void inp.offsetWidth;
    inp.classList.add('input-error-shake');
    inp.focus();
    setTimeout(() => inp.classList.remove('input-error-shake'), 450);
  }
}

function getRawTeamNameInput() {
  const mainVal = (document.getElementById('main-team-name')?.value || '').trim();
  const onlineVal = (document.getElementById('online-team-name-input')?.value || '').trim();
  return mainVal || onlineVal;
}

function requireTeamName(customMsg = null) {
  const name = getRawTeamNameInput();
  if (!name) {
    showTopWarning(customMsg || "Draft'a başlamak için lütfen önce bir Takım Adı girin!");
    return false;
  }
  return true;
}

function getMyTeamName() {
  return getRawTeamNameInput() || 'Takımım';
}

function syncTeamNameInput(val) {
  const mainInp = document.getElementById('main-team-name');
  const onlineInp = document.getElementById('online-team-name-input');
  if (mainInp && mainInp.value !== val) mainInp.value = val;
  if (onlineInp && onlineInp.value !== val) onlineInp.value = val;
  try { localStorage.setItem('o1_team_name', val); } catch {}
  const lbl = document.getElementById('online-lobby-team-label');
  if (lbl) lbl.textContent = (val || '').trim();
  if (typeof onlineRoomCode !== 'undefined' && onlineRoomCode && onlineMembers[mySenderId]) {
    const clean = (val || '').trim();
    if (clean) {
      onlineMembers[mySenderId].name = clean;
      renderOnlineMembers();
      saveOnlineSessionState();
      broadcastRoomMessage({ type: 'name_update', name: clean });
    }
  }
}

function loadSavedTeamName() {
  try {
    const saved = localStorage.getItem('o1_team_name');
    if (saved) syncTeamNameInput(saved);
  } catch {}
}

// ==================== MAIN MENU COMPACT SLOWER GOAL ANIMATION + 4-CARD FUT SHOWCASE ====================
const menuShowcase = {
  rafId: null,
  sceneIdx: 0,
  t: 0,
  particles: [],
  lastVitrinNames: new Set()
};

const MENU_SCENES = [
  { tag: '🚲 RÖVAŞATA GOLÜ', scorer: 'Osimhen', passer: 'Leroy Sané', type: 'bicycle' },
  { tag: '💥 YÜKSELİP KAFA GOLÜ', scorer: 'Haaland', passer: 'Foden', type: 'header' },
  { tag: '🎯 90\'A FRİKİK GOLÜ', scorer: 'Arda Güler', passer: 'Serbest Vuruş', type: 'freekick' }
];

function refreshMenuCardShowcase() {
  const grid = document.getElementById('menu-vitrin-cards');
  if (!grid || !Array.isArray(PLAYERS) || !PLAYERS.length) return;

  const pool = PLAYERS.filter(p => !menuShowcase.lastVitrinNames.has(p.baseName));
  const source = pool.length >= 12 ? pool : PLAYERS;

  // Pick 4 visually varied, exciting cards (e.g. mix of Special/ICON/Stars/Solid club cards)
  const specials = source.filter(p => p.isSpecial);
  const stars = source.filter(p => !p.isSpecial && p.rating >= 84);
  const clubCards = source.filter(p => !p.isSpecial && p.rating >= 76 && p.rating <= 83);

  const shuffle = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const chosen = [];
  const chosenNames = new Set();
  const tryPick = list => {
    for (const p of shuffle(list)) {
      if (chosen.length >= 4) break;
      if (!chosenNames.has(p.baseName)) {
        chosen.push(p);
        chosenNames.add(p.baseName);
        break;
      }
    }
  };

  tryPick(specials);
  tryPick(stars);
  tryPick(stars);
  tryPick(clubCards);
  for (const p of shuffle(source)) {
    if (chosen.length >= 4) break;
    if (!chosenNames.has(p.baseName)) {
      chosen.push(p);
      chosenNames.add(p.baseName);
    }
  }

  const finalFour = shuffle(chosen.slice(0, 4));
  menuShowcase.lastVitrinNames = new Set(finalFour.map(p => p.baseName));

  grid.innerHTML = finalFour.map((p, i) => `
    <div class="vitrin-card-slot seq-item" style="animation-delay:${i * 95}ms;">
      ${createMiniCardHTML(p, null, false, 44, 12)}
    </div>
  `).join('');
}

function startMenuGoalAnimation() {
  if (menuShowcase.rafId) return;
  const loop = () => {
    if (!document.getElementById('screen-entry').classList.contains('active')) {
      menuShowcase.rafId = null;
      return;
    }
    drawMenuGoalScene();
    menuShowcase.rafId = requestAnimationFrame(loop);
  };
  menuShowcase.rafId = requestAnimationFrame(loop);
}

function drawMenuGoalScene() {
  const canvas = document.getElementById('menu-goal-canvas');
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(240, Math.round(rect.width));
  const h = Math.max(134, Math.round(rect.height));
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr; canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Slower, smoother main-menu showcase tempo (reduced from 0.0085 to 0.0050)
  menuShowcase.t += 0.0050;
  if (menuShowcase.t >= 1) {
    menuShowcase.t = 0;
    menuShowcase.sceneIdx = (menuShowcase.sceneIdx + 1) % MENU_SCENES.length;
    menuShowcase.particles = [];
  }
  const sc = MENU_SCENES[menuShowcase.sceneIdx];
  const t = menuShowcase.t;

  const tagEl = document.getElementById('menu-goal-tag');
  const capEl = document.getElementById('menu-goal-caption');
  if (tagEl) tagEl.textContent = sc.tag;

  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1e8244' : '#176e38';
    ctx.fillRect(i * (w / 10), 0, w / 10 + 1, h);
  }
  ctx.fillStyle = '#071324';
  ctx.fillRect(0, 0, w, 24);
  for (let i = 0; i < 32; i++) {
    ctx.fillStyle = ['#facc15','#38bdf8','#ef4444','#ffffff'][i % 4];
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc((i + 0.5) * (w / 32), 12 + Math.sin(Date.now() * 0.004 + i) * 2.2, 2.0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const gx = w - 28, gy = h * 0.30, gh = h * 0.40;
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 1.9;
  ctx.strokeRect(w * 0.45, h * 0.14, gx - w * 0.45, h * 0.72);
  ctx.strokeRect(w * 0.79, h * 0.25, gx - w * 0.79, h * 0.50);
  ctx.beginPath(); ctx.arc(w * 0.45, h * 0.5, 30, Math.PI * 0.68, Math.PI * 1.32); ctx.stroke();

  const isGoalMoment = t >= 0.66;
  const netBulge = isGoalMoment ? Math.sin((t - 0.66) * 24) * 8 * (1 - (t - 0.66) * 2.2) : 0;
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(gx, gy, 20 + Math.max(0, netBulge), gh);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(gx, gy, 18, gh);

  let ballX, ballY, ballZ = 0;
  let scorerX = w * 0.67, scorerY = h * 0.52, scorerZ = 0, flipRot = 0;
  let gkX = gx - 7, gkY = h * 0.5, gkDive = 0;

  if (sc.type === 'bicycle') {
    const passerX = w * 0.33, passerY = h * 0.82;
    drawMiniPlayer(ctx, passerX, passerY, 0, '#eab308', sc.passer);
    drawMiniPlayer(ctx, w * 0.62, h * 0.42, 0, '#0284c7', 'Stoper');
    if (t < 0.42) {
      const p = t / 0.42;
      ballX = passerX + (scorerX - 6 - passerX) * p;
      ballY = passerY + (scorerY - passerY) * p;
      ballZ = Math.sin(p * Math.PI) * 1.2;
      if (capEl) capEl.textContent = `${sc.passer} kanattan ortasını kesiyor...`;
    } else if (t < 0.66) {
      const p = (t - 0.42) / 0.24;
      scorerZ = Math.sin(p * Math.PI) * 14;
      flipRot = -Math.PI * 1.15 * Math.sin(p * Math.PI * 0.85);
      ballX = (scorerX - 6) + (gx + 10 - (scorerX - 6)) * p;
      ballY = scorerY + (gy + gh * 0.24 - scorerY) * p;
      ballZ = 0.75 * (1 - p * 0.5);
      gkDive = -p;
      gkY = h * 0.5 - p * 18;
      if (capEl) capEl.textContent = `🚲 ${sc.scorer} HAVADA RÖVAŞATAYA KALKTI!`;
    } else {
      ballX = gx + 11; ballY = gy + gh * 0.24;
      scorerX += (t - 0.66) * 28; scorerY -= (t - 0.66) * 38;
      gkY = h * 0.5 - 18; gkDive = -0.8;
      if (capEl) capEl.textContent = `⚽ GOOOOOL! ${sc.scorer} rövaşata golü attı!`;
    }
  } else if (sc.type === 'header') {
    const passerX = w * 0.28, passerY = h * 0.18;
    drawMiniPlayer(ctx, passerX, passerY, 0, '#eab308', sc.passer);
    drawMiniPlayer(ctx, w * 0.70, h * 0.57, 0, '#0284c7', 'Stoper');
    scorerX = w * 0.72; scorerY = h * 0.48;
    if (t < 0.44) {
      const p = t / 0.44;
      ballX = passerX + (scorerX - passerX) * p;
      ballY = passerY + (scorerY - passerY) * p;
      ballZ = Math.sin(p * Math.PI) * 1.35;
      scorerZ = p > 0.6 ? (p - 0.6) * 34 : 0;
      if (capEl) capEl.textContent = `${sc.passer} ceza sahasına ortaladı...`;
    } else if (t < 0.66) {
      const p = (t - 0.44) / 0.22;
      scorerZ = (1 - p) * 14;
      ballX = scorerX + (gx + 11 - scorerX) * p;
      ballY = scorerY + (gy + gh * 0.76 - scorerY) * p;
      ballZ = (1 - p) * 0.8;
      gkDive = p; gkY = h * 0.5 + p * 17;
      if (capEl) capEl.textContent = `💥 ${sc.scorer} YÜKSELİP KAFAYI VURDU!`;
    } else {
      ballX = gx + 11; ballY = gy + gh * 0.76;
      if (capEl) capEl.textContent = `⚽ GOOOOOL! ${sc.scorer} kafa golünü attı!`;
    }
  } else {
    scorerX = w * 0.26; scorerY = h * 0.62;
    [0, 1, 2].forEach(k => {
      const jump = t > 0.35 && t < 0.7 ? Math.sin(((t - 0.35) / 0.35) * Math.PI) * 7 : 0;
      drawMiniPlayer(ctx, w * 0.50, h * 0.46 + k * 14, jump, '#0284c7', k === 1 ? 'Baraj' : '');
    });
    if (t < 0.30) {
      scorerX = w * 0.18 + (t / 0.30) * (w * 0.08);
      ballX = w * 0.28; ballY = h * 0.62;
      if (capEl) capEl.textContent = `${sc.scorer} topun başında, baraj kuruldu...`;
    } else if (t < 0.66) {
      const p = (t - 0.30) / 0.36;
      ballX = w * 0.28 + (gx + 11 - w * 0.28) * p;
      ballY = h * 0.62 + (gy + gh * 0.20 - h * 0.62) * p - Math.sin(p * Math.PI) * 32;
      ballZ = Math.sin(p * Math.PI) * 1.1;
      gkDive = -p; gkY = h * 0.5 - p * 18;
      if (capEl) capEl.textContent = `🎯 ${sc.scorer} BARAJIN ÜSTÜNDEN GÖNDERDİ!`;
    } else {
      ballX = gx + 11; ballY = gy + gh * 0.20;
      if (capEl) capEl.textContent = `⚽ GOOOOOL! ${sc.scorer} doksana astı!`;
    }
  }

  if (isGoalMoment && menuShowcase.particles.length === 0) {
    for (let i = 0; i < 24; i++) {
      menuShowcase.particles.push({
        x: gx, y: ballY,
        vx: -1.2 - Math.random() * 2.8, vy: (Math.random() - 0.5) * 3.6,
        c: ['#facc15','#22c55e','#38bdf8','#ffffff'][i % 4]
      });
    }
  }
  menuShowcase.particles.forEach(pt => {
    pt.x += pt.vx; pt.y += pt.vy;
    ctx.fillStyle = pt.c;
    ctx.fillRect(pt.x, pt.y, 3.5, 3.5);
  });

  drawMiniPlayer(ctx, gkX, gkY, 0, '#10b981', 'Kaleci', gkDive);
  drawMiniPlayer(ctx, scorerX, scorerY, scorerZ, '#eab308', sc.scorer, flipRot, true);

  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath(); ctx.ellipse(ballX, ballY + 4, 4.5, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.arc(ballX, ballY - ballZ * 14, 5.0 + ballZ * 1.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

function drawMiniPlayer(ctx, x, y, zLift, color, label, rot = 0, highlight = false) {
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath(); ctx.ellipse(x, y + 7, 7, 3.0, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(x, y - zLift);
  ctx.rotate(rot);
  if (highlight) {
    ctx.strokeStyle = 'rgba(250,204,21,0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.ellipse(0, 0, 5.6, 7.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f1c4a3';
  ctx.beginPath(); ctx.arc(1, 0, 3.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (label) {
    ctx.font = '800 8.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width + 7;
    ctx.fillStyle = 'rgba(4,10,20,0.82)';
    ctx.fillRect(x - tw / 2, y + 9, tw, 11);
    ctx.fillStyle = highlight ? '#fde047' : '#e2e8f0';
    ctx.fillText(label, x, y + 17.5);
  }
}

// ==================== SCREEN NAVIGATION & DRAFT LIFECYCLE ====================
function showScreen(id) {
  document.title = 'O1 Draft';
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'screen-entry') {
    refreshMenuCardShowcase();
    startMenuGoalAnimation();
  }
}

function clearDraftTrackingState() {
  state.formation = null;
  state.xi = Array(11).fill(null);
  state.bench = Array(10).fill(null);
  state.reserves = Array(5).fill(null);
  state.manager = null;
  state.captainId = null;
  state.pickedPlayerIds = new Set();
  state.pickedBaseNames = new Set();
  state.shownPlayerIds = new Set();
  state.shownBaseNames = new Set();
  state.swapSelection = null;
  state.dragSource = null;
  state.currentRound = 0;
  state.roundResults = ["pending", "pending", "pending", "pending"];
  state.wins = 0;
  state.matchRunning = false;
  state.highlights = [];
}

function resetToEntry() {
  if (typeof stopHeadballGame === 'function') stopHeadballGame();
  if (onlineRoomCode) {
    clearRoomUrlAndSession();
    cleanupOnlineConnections();
  }
  onlineRoomCode = '';
  onlineRole = null;
  onlinePhase = 'lobby';
  onlineSent = false;
  onlineMembers = {};
  toggleOnlineLobbyViews(false);
  clearDraftTrackingState();
  state.isOnlineMatch = false;
  const draftBar = document.getElementById('online-draft-bar');
  if (draftBar) draftBar.style.display = 'none';
  document.getElementById('picker-modal')?.classList.remove('open');
  document.getElementById('halftime-sub-modal')?.classList.remove('open');
  updateHeaderStats();
  showScreen('screen-entry');
}

function startDraftCore(isOnline = false) {
  if (!requireTeamName()) return;
  clearDraftTrackingState();
  state.tournamentOpponents = OPPONENT_POOLS.map((pool, i) => ({
    round: `${i + 1}. Maç`, ...pool[Math.floor(Math.random() * pool.length)]
  }));
  state.isOnlineMatch = isOnline;
  onlineSent = false;

  const draftBar = document.getElementById('online-draft-bar');
  if (draftBar) {
    draftBar.style.display = isOnline ? 'flex' : 'none';
    const rc = document.getElementById('draft-room-code');
    if (rc) rc.textContent = onlineRoomCode || '-';
  }

  updateHeaderStats();
  renderFormationsSequentially();
  showScreen('screen-formation');
}

function startSingleDraft() {
  if (!requireTeamName()) return;
  if (onlineRoomCode) clearRoomUrlAndSession();
  cleanupOnlineConnections();
  onlineRoomCode = '';
  onlineRole = null;
  onlinePhase = 'lobby';
  onlineMembers = {};
  startDraftCore(false);
}

function openOnlineScreen(skipTeamNameCheck = false) {
  if (!skipTeamNameCheck && !requireTeamName()) return;
  const mainVal = getRawTeamNameInput();
  const onlineInp = document.getElementById('online-team-name-input');
  if (onlineInp && mainVal) onlineInp.value = mainVal;
  toggleOnlineLobbyViews(Boolean(onlineRoomCode));
  renderOnlineMembers();
  showScreen('screen-online');
}

function renderFormationsSequentially() {
  const container = document.getElementById('formation-list');
  container.innerHTML = '';
  const shuffled = [...FORMATIONS].sort(() => Math.random() - 0.5);
  shuffled.forEach((f, idx) => {
    const card = document.createElement('div');
    card.className = 'formation-card seq-item';
    card.style.animationDelay = `${idx * 80}ms`;
    const dots = f.slots.map(s => `<div class="mini-dot" style="left:${s.x}%; top:${s.y}%;">${s.pos}</div>`).join('');
    card.innerHTML = `<h3 style="color:var(--neon-turf); font-size:1.15rem;">${f.name}</h3><div class="mini-pitch">${dots}</div><button class="btn" style="width:100%;">Dizilişi Seç</button>`;
    card.onclick = () => selectFormation(f);
    container.appendChild(card);
  });
}

function selectFormation(f) {
  state.formation = f;
  showScreen('screen-draft');
  renderDraftBoard();
  openPlayerPicker('xi', 0, true);
}

// ==================== CHEMISTRY ENGINE (0–33) ====================
const WING_POSITIONS = ["LW", "RW", "LM", "RM"];
const STRIKER_POSITIONS = ["ST", "CF"];

function getPlayerAllowedPositions(player) {
  if (!player || !player.pos) return [];
  const p = player.pos;
  // Kaleci yalnızca GK oynar
  if (p === "GK") return ["GK"];
  // Santrafor oyuncuları yalnızca ST oynayabilir!
  if (STRIKER_POSITIONS.includes(p)) return ["ST", "CF"];
  // Kanat oyuncuları yalnızca kendi kanadında ve diğer kanatta oynayabilir!
  if (WING_POSITIONS.includes(p)) return ["LW", "RW", "LM", "RM"];

  const baseGroups = {
    CB: ["CB"],
    LB: ["LB", "LWB"],
    LWB: ["LWB", "LB"],
    RB: ["RB", "RWB"],
    RWB: ["RWB", "RB"],
    CDM: ["CDM", "CM"],
    CM: ["CM", "CDM", "CAM"],
    CAM: ["CAM", "CM"]
  };
  const validAltFilter = {
    CB: ["LB", "RB", "CDM"],
    LB: ["RB", "RWB", "CB"],
    LWB: ["LB", "RB", "RWB"],
    RB: ["LB", "LWB", "CB"],
    RWB: ["RB", "LB", "LWB"],
    CDM: ["CM", "CB"],
    CM: ["CDM", "CAM"],
    CAM: ["CM"]
  };
  const base = baseGroups[p] ? [...baseGroups[p]] : [p];
  const allowedAlts = validAltFilter[p] || [];
  if (Array.isArray(player.alt)) {
    player.alt.forEach(a => {
      if (allowedAlts.includes(a) && !base.includes(a)) base.push(a);
    });
  }
  return base;
}

function canPlayerPlayInSlot(player, slotPos) {
  if (!player || !slotPos) return false;
  return getPlayerAllowedPositions(player).includes(slotPos);
}

function getPositionMismatchMessage(player, slotPos) {
  if (!player) return 'Bu oyuncu seçilen mevkide oynayamaz!';
  if (STRIKER_POSITIONS.includes(player.pos)) {
    return 'Santrafor (ST) oyuncuları sahada yalnızca ST mevkisinde oynayabilir!';
  }
  if (WING_POSITIONS.includes(player.pos)) {
    return 'Kanat oyuncuları sahada yalnızca kendi kanadında veya diğer kanatta oynayabilir!';
  }
  if (player.pos === 'GK' || slotPos === 'GK') {
    return 'Kaleci mevkisinde yalnızca Kaleci (GK) oynayabilir!';
  }
  const clean = cleanPlayerDisplayName(player.baseName || player.name);
  return `${clean} (${player.pos}), ${slotPos} mevkisinde oynayamaz!`;
}

function isPreferredPosition(player, slotPos) {
  return canPlayerPlayInSlot(player, slotPos);
}

function computeStatsForArrays(xiArr, benchArr, formationObj, managerObj) {
  if (!formationObj) return { squadRating: 0, totalChem: 0, chemMap: {} };
  const activeXI = [];
  xiArr.forEach((player, idx) => {
    if (player) activeXI.push({ player, idx, slotPos: formationObj.slots[idx].pos, inPos: isPreferredPosition(player, formationObj.slots[idx].pos), chem: 0 });
  });
  const eligible = activeXI.filter(x => x.inPos);
  const counts = { club: {}, nation: {}, league: {} };
  eligible.forEach(({ player: p }) => {
    if (p.rarity === 'icon' || p.rarity === 'hero') return;
    for (const [kind, key] of [['club', p.club], ['nation', p.nation], ['league', p.league]]) {
      counts[kind][key] = (counts[kind][key] || 0) + 1;
    }
  });
  const tier = (n, thresholds) => n >= thresholds[2] ? 3 : n >= thresholds[1] ? 2 : n >= thresholds[0] ? 1 : 0;
  let totalChem = 0;
  activeXI.forEach(item => {
    const p = item.player;
    if (!item.inPos) { item.chem = 0; return; }
    if (p.rarity === 'icon' || p.rarity === 'hero') { item.chem = 3; totalChem += 3; return; }
    const club = tier(counts.club[p.club] || 0, [2, 4, 7]);
    const nation = tier(counts.nation[p.nation] || 0, [2, 5, 8]);
    const league = tier(counts.league[p.league] || 0, [3, 5, 8]);
    const managerBoost = managerObj && (managerObj.nation === p.nation || managerObj.league === p.league) ? 1 : 0;
    item.chem = Math.min(3, club + nation + league + managerBoost);
    totalChem += item.chem;
  });
  const allPicked = [...xiArr, ...benchArr].filter(Boolean);
  const squadRating = allPicked.length ? Math.round(allPicked.reduce((a, p) => a + p.rating, 0) / allPicked.length) : 0;
  const chemMap = {};
  activeXI.forEach(item => chemMap[item.idx] = { chem: item.chem, inPos: item.inPos });
  return { squadRating, totalChem, chemMap };
}

function calculateSquadStats() {
  return computeStatsForArrays(state.xi, state.bench, state.formation, state.manager);
}

function updateHeaderStats() {
  if (!state.formation) {
    document.getElementById('ui-rating').textContent = '0';
    document.getElementById('ui-chem').textContent = '0 / 33';
    document.getElementById('ui-total-score').textContent = '0';
    return;
  }
  const { squadRating, totalChem } = calculateSquadStats();
  document.getElementById('ui-rating').textContent = squadRating;
  document.getElementById('ui-chem').textContent = `${totalChem} / 33`;
  document.getElementById('ui-total-score').textContent = squadRating + totalChem;

  const filledCount = [...state.xi, ...state.bench, ...state.reserves].filter(Boolean).length + (state.manager ? 1 : 0);
  const startBtn = document.getElementById('btn-start-tournament');
  startBtn.textContent = state.isOnlineMatch
    ? `Kadroyu Tamamla & Odaya Dön (${filledCount}/27)`
    : `Turnuvaya Başla (${filledCount}/27)`;
  startBtn.disabled = filledCount < 27;

  if (!state.captainId) document.getElementById('draft-step-title').textContent = "1. Adım: Kaptanınızı Seçin";
  else if (filledCount < 27) document.getElementById('draft-step-title').textContent = `Kadro Kurulumu (${filledCount}/27 Tamamlandı)`;
  else document.getElementById('draft-step-title').textContent = state.isOnlineMatch
    ? "✅ Kadro Hazır! Odaya Dönüp Kurucunun Başlatmasını Bekle"
    : "✅ Kadro Hazır! Sürükleyip Diz veya Turnuvaya Başla";
}

// ==================== BOARD, DRAG & DROP (BENCH #1 = MANDATORY GK), CLEAN CARD RENDERING ====================
function createMiniCardHTML(player, chemInfo = null, isCaptain = false, figSize = 50, badgeSize = 13) {
  let diamondsHTML = '';
  if (chemInfo) {
    if (!chemInfo.inPos) diamondsHTML = `<div class="diamond oop" title="Yanlış Mevki (0 Kimya)"></div>`;
    else for (let i = 1; i <= 3; i++) diamondsHTML += `<div class="diamond ${i <= chemInfo.chem ? 'active' : ''}"></div>`;
  }
  const cleanName = cleanPlayerDisplayName(player.baseName || player.name);
  // Never display card-type strings (ICON/Hero/TOTY/TOTS) next to or under player names on mini cards
  const subLabel = (player.club === 'ICON' || player.club === 'Hero') ? player.nation : player.club;
  return `
    <div class="o1-card card-${player.rarity}">
      ${isCaptain ? '<div class="captain-armband">C</div>' : ''}
      <div class="card-chem-diamonds">${diamondsHTML}</div>
      <div class="fc-card-upper">
        <div class="fc-card-left">
          <div class="card-ovr">${player.rating}</div>
          <div class="card-pos">${player.pos}</div>
          ${getClubBadgeSVG(player.club, player.rarity, badgeSize)}
        </div>
        <div class="fc-face-wrap">${getPlayerPortraitSVG(player, figSize)}</div>
      </div>
      <div class="fc-namebar">
        <div class="card-name">${cleanName}</div>
        <div class="card-meta-sub">${subLabel}</div>
      </div>
    </div>
  `;
}

function getZoneArray(zone) {
  return zone === 'xi' ? state.xi : (zone === 'bench' ? state.bench : state.reserves);
}

function swapOrMoveSlots(srcZone, srcIdx, dstZone, dstIdx) {
  if (srcZone === dstZone && srcIdx === dstIdx) return;
  const arrA = getZoneArray(srcZone), arrB = getZoneArray(dstZone);
  const playerA = arrA[srcIdx], playerB = arrB[dstIdx];

  // Enforce: 1st Bench Slot (bench[0]) MUST ALWAYS be a Goalkeeper (GK)!
  if (dstZone === 'bench' && dstIdx === 0 && playerA && playerA.pos !== 'GK') {
    showTopWarning('Yedek listesinin ilk sırasında mutlaka bir Kaleci (GK) bulunmalıdır!');
    state.swapSelection = null;
    state.dragSource = null;
    renderDraftBoard();
    return;
  }
  if (srcZone === 'bench' && srcIdx === 0 && (!playerB || playerB.pos !== 'GK')) {
    showTopWarning('1. yedek sırasındaki kaleci yalnızca başka bir Kaleci (GK) ile yer değiştirebilir!');
    state.swapSelection = null;
    state.dragSource = null;
    renderDraftBoard();
    return;
  }

  // Enforce strict positional rules on starting XI slots (ST only at ST, Wingers only at wings, no ST/LW at CB!)
  if (dstZone === 'xi' && playerA && state.formation) {
    const dstSlotPos = state.formation.slots[dstIdx].pos;
    if (!canPlayerPlayInSlot(playerA, dstSlotPos)) {
      showTopWarning(getPositionMismatchMessage(playerA, dstSlotPos));
      state.swapSelection = null;
      state.dragSource = null;
      renderDraftBoard();
      return;
    }
  }
  if (srcZone === 'xi' && playerB && state.formation) {
    const srcSlotPos = state.formation.slots[srcIdx].pos;
    if (!canPlayerPlayInSlot(playerB, srcSlotPos)) {
      showTopWarning(getPositionMismatchMessage(playerB, srcSlotPos));
      state.swapSelection = null;
      state.dragSource = null;
      renderDraftBoard();
      return;
    }
  }

  arrA[srcIdx] = playerB;
  arrB[dstIdx] = playerA;
  state.swapSelection = null;
  state.dragSource = null;
  renderDraftBoard();
  if (state.isOnlineMatch && onlineSent) {
    onlineSent = false;
    sendOnlineTeam();
  }
}

function attachDropTarget(el, zone, idx, hasPlayer) {
  if (hasPlayer) {
    el.setAttribute('draggable', 'true');
    el.addEventListener('dragstart', e => {
      state.dragSource = { zone, index: idx };
      el.classList.add('dragging-card');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', `${zone}:${idx}`);
      }
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('dragging-card');
      document.querySelectorAll('.drag-over').forEach(x => x.classList.remove('drag-over'));
      state.dragSource = null;
    });
  }
  el.addEventListener('dragover', e => {
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    el.classList.add('drag-over');
  });
  el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
  el.addEventListener('drop', e => {
    e.preventDefault();
    el.classList.remove('drag-over');
    let src = state.dragSource;
    if (!src && e.dataTransfer) {
      const raw = e.dataTransfer.getData('text/plain');
      if (raw && raw.includes(':')) {
        const [z, i] = raw.split(':');
        src = { zone: z, index: Number(i) };
      }
    }
    if (src && !Number.isNaN(src.index)) swapOrMoveSlots(src.zone, src.index, zone, idx);
  });
}

function renderDraftBoard() {
  if (!state.formation) return;
  const { chemMap } = calculateSquadStats();
  const pitch = document.getElementById('pitch');
  pitch.querySelectorAll('.pitch-slot').forEach(el => el.remove());

  state.formation.slots.forEach((slot, idx) => {
    const div = document.createElement('div');
    div.className = 'pitch-slot';
    if (state.swapSelection && state.swapSelection.zone === 'xi' && state.swapSelection.index === idx) div.classList.add('selected-swap');
    div.style.left = `${slot.x}%`;
    div.style.top = `${slot.y}%`;
    const player = state.xi[idx];
    if (player) {
      div.innerHTML = createMiniCardHTML(player, chemMap[idx], player.id === state.captainId, 46, 13);
      div.onclick = () => handleSlotClick('xi', idx);
    } else {
      div.innerHTML = `<div class="empty-slot-card"><span class="empty-slot-pos">${slot.pos}</span><span class="empty-slot-plus">+</span></div>`;
      div.onclick = () => {
        if (state.swapSelection) swapOrMoveSlots(state.swapSelection.zone, state.swapSelection.index, 'xi', idx);
        else openPlayerPicker('xi', idx, !state.captainId);
      };
    }
    attachDropTarget(div, 'xi', idx, Boolean(player));
    pitch.appendChild(div);
  });

  const renderSideGrid = (gridId, countId, arr, zone, tag, fSize, bSize) => {
    const g = document.getElementById(gridId);
    g.innerHTML = '';
    let cnt = 0;
    arr.forEach((p, idx) => {
      if (p) cnt++;
      const slot = document.createElement('div');
      slot.className = 'bench-slot';
      if (state.swapSelection && state.swapSelection.zone === zone && state.swapSelection.index === idx) slot.classList.add('selected-swap');
      if (p) {
        slot.innerHTML = createMiniCardHTML(p, null, p.id === state.captainId, fSize, bSize);
        slot.onclick = () => handleSlotClick(zone, idx);
      } else {
        const isMandatoryGk = zone === 'bench' && idx === 0;
        slot.innerHTML = isMandatoryGk
          ? `<div class="empty-slot-card" style="border-color:rgba(250,204,21,0.55);"><span class="empty-slot-pos" style="font-size:0.76rem;">GK</span><span style="font-size:0.54rem; color:var(--sky-line); font-weight:800;">1. YDK</span><span class="empty-slot-plus">+</span></div>`
          : `<div class="empty-slot-card"><span style="font-size:0.62rem; color:var(--text-muted);">${tag}</span><span class="empty-slot-plus">+</span></div>`;
        slot.onclick = () => {
          if (state.swapSelection) swapOrMoveSlots(state.swapSelection.zone, state.swapSelection.index, zone, idx);
          else openPlayerPicker(zone, idx, false);
        };
      }
      attachDropTarget(slot, zone, idx, Boolean(p));
      g.appendChild(slot);
    });
    document.getElementById(countId).textContent = `${cnt}/${arr.length}`;
  };

  renderSideGrid('bench-grid', 'bench-count', state.bench, 'bench', 'YDK', 34, 11);
  renderSideGrid('res-grid', 'res-count', state.reserves, 'res', 'RZV', 30, 10);

  const mgrBox = document.getElementById('manager-slot');
  if (state.manager) {
    document.getElementById('mgr-status').textContent = '';
    mgrBox.classList.add('locked');
    mgrBox.onclick = null;
    mgrBox.innerHTML = `
      <div style="display:flex; align-items:center; gap:9px;">
        ${getManagerPortraitSVG(state.manager, 34)}
        <div>
          <div style="font-weight:800; font-size:0.82rem;">${state.manager.name}</div>
          <div style="font-size:0.68rem; color:var(--neon-turf);">${state.manager.league} · ${state.manager.nation}</div>
        </div>
      </div>
    `;
  } else {
    document.getElementById('mgr-status').textContent = '';
    mgrBox.classList.remove('locked');
    mgrBox.onclick = openManagerPicker;
    mgrBox.innerHTML = `<span style="color:var(--text-muted); font-size:0.78rem;">+ Teknik Direktör Seç</span>`;
  }

  updateHeaderStats();
  if (state.isOnlineMatch && typeof saveOnlineSessionState === 'function') {
    saveOnlineSessionState();
  }
}

// ==================== ZERO-REPEAT DRAFT TRACKER & MULTI-ARCHETYPE VARIED PACK ENGINE ====================
function markCandidatesAsShown(candidates) {
  candidates.forEach(p => {
    if (!p) return;
    state.shownPlayerIds.add(p.id);
    state.shownBaseNames.add(p.baseName);
  });
}

function markPlayerAsPicked(player) {
  if (!player) return;
  state.pickedPlayerIds.add(player.id);
  state.pickedBaseNames.add(player.baseName);
  state.shownPlayerIds.add(player.id);
  state.shownBaseNames.add(player.baseName);
}

function isPlayerUnseenInDraft(player) {
  return !state.pickedPlayerIds.has(player.id)
    && !state.pickedBaseNames.has(player.baseName)
    && !state.shownPlayerIds.has(player.id)
    && !state.shownBaseNames.has(player.baseName);
}

function pickVariedFive(pool, isCaptain = false) {
  const shuffle = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Buckets cleanly separated at the 80 OVR threshold:
  // - Under 80 (60-79 band): low60_69 (60-69), mid70_79 (70-79)
  // - 80 and above (80+ band): high80_83 (80-83), high84Plus (84+), special80Plus (TOTY/TOTS/ICON/HERO/TOTW)
  const buckets = {
    low60_69: shuffle(pool.filter(p => !p.isSpecial && p.rating < 70)),
    mid70_79: shuffle(pool.filter(p => !p.isSpecial && p.rating >= 70 && p.rating <= 79)),
    high80_84: shuffle(pool.filter(p => !p.isSpecial && p.rating >= 80 && p.rating <= 84)),
    star85Plus: shuffle(pool.filter(p => !p.isSpecial && p.rating >= 85)),
    special85Plus: shuffle(pool.filter(p => p.isSpecial && p.rating >= 85))
  };

  const picked = [];
  const localNames = new Set();
  const canTake = p => p && !picked.some(x => x.id === p.id) && !localNames.has(p.baseName);
  const takeOrder = order => {
    for (const key of order) {
      const arr = buckets[key];
      while (arr && arr.length) {
        const cand = arr.pop();
        if (canTake(cand)) {
          picked.push(cand);
          localNames.add(cand.baseName);
          return true;
        }
      }
    }
    return false;
  };

  const fallbackOrder = {
    low60_69: ['low60_69', 'mid70_79', 'high80_84', 'star85Plus'],
    mid70_79: ['mid70_79', 'low60_69', 'high80_84', 'star85Plus'],
    high80_84: ['high80_84', 'star85Plus', 'mid70_79', 'low60_69'],
    star85Plus: ['star85Plus', 'special85Plus', 'high80_84', 'mid70_79', 'low60_69'],
    special85Plus: ['special85Plus', 'star85Plus', 'high80_84', 'mid70_79', 'low60_69']
  };

  // Captain Pick: ALWAYS 90+ OVR stars!
  if (isCaptain) {
    const capPool = shuffle(pool.filter(p => p.rating >= 90));
    for (const cand of capPool) {
      if (picked.length >= 5) break;
      if (canTake(cand)) {
        picked.push(cand);
        localNames.add(cand.baseName);
      }
    }
    if (picked.length >= 5) return shuffle(picked.slice(0, 5));
  }

  // Non-Captain Picks: EXACT 72% from 85+ OVR (62% base 85+ + 10% special 85+), 28% from under 85!
  const weights = [['low60_69', 5], ['mid70_79', 9], ['high80_84', 14], ['star85Plus', 62], ['special85Plus', 10]];

  const totalW = weights.reduce((s, w) => s + w[1], 0);
  let specialsInPack = 0;
  for (let slot = 0; slot < 5; slot++) {
    let r = Math.random() * totalW;
    let tier = weights[weights.length - 1][0];
    for (const [k, w] of weights) {
      if (r < w) { tier = k; break; }
      r -= w;
    }
    if (tier === 'special85Plus' && specialsInPack >= 1) tier = 'star85Plus';
    if (tier === 'special85Plus') specialsInPack++;
    takeOrder(fallbackOrder[tier]);
  }

  if (picked.length < 5) {
    for (const p of shuffle(pool)) {
      if (picked.length >= 5) break;
      if (canTake(p)) {
        picked.push(p);
        localNames.add(p.baseName);
      }
    }
  }
  return shuffle(picked.slice(0, 5));
}

function getCandidatesForSlot(zone, index, isCaptain) {
  let unseen = PLAYERS.filter(isPlayerUnseenInDraft);
  const unpickedFallback = () => PLAYERS.filter(p => !state.pickedPlayerIds.has(p.id) && !state.pickedBaseNames.has(p.baseName));

  // 1st Bench Slot (bench[0]) MUST ALWAYS be a Goalkeeper (GK)
  if (zone === 'bench' && index === 0) {
    let gkPool = unseen.filter(p => p.pos === 'GK');
    if (gkPool.length < 5) gkPool = unpickedFallback().filter(p => p.pos === 'GK');
    return pickVariedFive(gkPool, false);
  }

  // Captain Pick: ALWAYS 90+ OVR players who can genuinely play in the chosen formation!
  if (isCaptain) {
    let capPool = unseen.filter(p => p.rating >= 90 && (!state.formation || state.formation.slots.some(s => canPlayerPlayInSlot(p, s.pos))));
    if (capPool.length < 5) {
      capPool = unpickedFallback().filter(p => p.rating >= 90 && (!state.formation || state.formation.slots.some(s => canPlayerPlayInSlot(p, s.pos))));
    }
    if (capPool.length < 5) {
      capPool = unpickedFallback().filter(p => p.rating >= 90);
    }
    return pickVariedFive(capPool, true);
  }

  // Starting XI Slots: strictly filter by canPlayerPlayInSlot (ST only for ST, Wingers only for LW/RW/LM/RM, etc.)
  if (zone === 'xi') {
    const targetPos = state.formation.slots[index].pos;
    const matching = unseen.filter(p => canPlayerPlayInSlot(p, targetPos));
    if (matching.length >= 5) return pickVariedFive(matching, false);
    const extraMatching = unpickedFallback().filter(p => canPlayerPlayInSlot(p, targetPos) && !matching.some(m => m.baseName === p.baseName));
    const combined = [...matching, ...extraMatching];
    if (combined.length >= 5) return pickVariedFive(combined, false);
    return pickVariedFive(combined, false);
  }

  // Bench slots 1..6 and Reserves 0..4: outfield players
  const outfieldUnseen = unseen.filter(p => p.pos !== 'GK');
  if (outfieldUnseen.length >= 8) return pickVariedFive(outfieldUnseen, false);
  if (unseen.length >= 5) return pickVariedFive(unseen, false);
  return pickVariedFive(unpickedFallback().filter(p => p.pos !== 'GK'), false);
}
function findMatchingXIIdxForPlayer(player) {
  if (!state.formation) return 0;
  let idx = state.formation.slots.findIndex((s, i) => !state.xi[i] && isPreferredPosition(player, s.pos));
  if (idx >= 0) return idx;
  idx = state.formation.slots.findIndex(s => s.pos === player.pos);
  return idx >= 0 ? idx : 0;
}

function openPlayerPicker(zone, index, isCaptain = false) {
  state.activePicker = { zone, index, isCaptain };
  const isBenchGk = zone === 'bench' && index === 0;
  const targetPos = isCaptain ? "Kaptan" : isBenchGk ? "1. Yedek Kaleci (GK)" : (zone === 'xi' ? state.formation.slots[index].pos : (zone === 'bench' ? 'Yedek' : 'Rezerv'));
  document.getElementById('picker-title').textContent = isCaptain ? "⭐ Kaptanınızı Seçin" : `${targetPos} İçin Oyuncu Seçin`;
  document.getElementById('picker-subtitle').textContent = isCaptain
    ? "Seçtiğiniz kaptan doğrudan kendi mevkisine yerleşir."
    : isBenchGk
      ? "Yedek listesinin ilk sırası kaleciye ayrılmıştır."
      : "Kadronuza katmak istediğiniz futbolcuyu seçin.";

  const candidates = getCandidatesForSlot(zone, index, isCaptain);
  // Immediately mark all 5 shown players so none of them can ever appear again in this draft!
  markCandidatesAsShown(candidates);

  const container = document.getElementById('picker-cards');
  container.innerHTML = '';

  candidates.forEach((p, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'pick-option seq-item';
    wrap.style.animationDelay = `${i * 155}ms`;
    const cleanName = cleanPlayerDisplayName(p.baseName || p.name);
    // Card type badge appears ONLY here in the top-right corner of the selection screen card!
    const promo = p.rarity === 'toty' ? 'TOTY' : p.rarity === 'tots' ? 'TOTS' : p.rarity === 'icon' ? 'ICON' : p.rarity === 'hero' ? 'HERO' : p.rarity === 'totw' ? 'TOTW' : '';
    const clubMeta = (p.club === 'ICON' || p.club === 'Hero') ? p.nation : `${p.club} · ${p.nation}`;

    wrap.innerHTML = `
      <div class="o1-card card-${p.rarity}">
        ${promo ? `<div style="position:absolute; top:9px; right:11px; font-size:0.65rem; font-weight:900; opacity:0.94; letter-spacing:0.8px;">${promo}</div>` : ''}
        <div class="fc-card-upper" style="align-items:center;">
          <div class="fc-card-left" style="gap:3px; min-width:42px;">
            <div class="card-ovr">${p.rating}</div>
            <div class="card-pos">${p.pos}</div>
            ${getClubBadgeSVG(p.club, p.rarity, 22)}
          </div>
          <div class="fc-face-wrap">${getPlayerPortraitSVG(p, 112)}</div>
        </div>
        <div class="fc-namebar" style="padding:6px 8px;">
          <div class="card-name">${cleanName}</div>
          <div style="font-size:0.68rem; opacity:0.9; margin-top:1px;">${clubMeta}</div>
          <div class="pick-stats">
            <span>${p.pac} PAC</span><span>${p.sho} SHO</span><span>${p.pas} PAS</span>
            <span>${p.dri} DRI</span><span>${p.def} DEF</span><span>${p.phy} PHY</span>
          </div>
        </div>
      </div>
    `;
    wrap.onclick = () => confirmPlayerPick(p);
    container.appendChild(wrap);
  });

  document.getElementById('picker-modal').classList.add('open');
}

function confirmPlayerPick(player) {
  const { zone, index, isCaptain } = state.activePicker;
  if (isCaptain) {
    const targetXIIdx = findMatchingXIIdxForPlayer(player);
    const displaced = state.xi[targetXIIdx];
    state.xi[targetXIIdx] = player;
    if (displaced) {
      state.pickedPlayerIds.delete(displaced.id);
      state.pickedBaseNames.delete(displaced.baseName);
    }
    markPlayerAsPicked(player);
    state.captainId = player.id;
  } else {
    if (zone === 'xi') state.xi[index] = player;
    else if (zone === 'bench') state.bench[index] = player;
    else state.reserves[index] = player;
    markPlayerAsPicked(player);
  }
  closePicker();
  renderDraftBoard();
}

function openManagerPicker() {
  if (state.manager) return;
  document.getElementById('picker-title').textContent = "Teknik Direktör Seçin";
  document.getElementById('picker-subtitle').textContent = "Aynı ülke veya ligdeki oyunculara +1 kimya katkısı sağlar.";
  const container = document.getElementById('picker-cards');
  container.innerHTML = '';
  const choices = [...MANAGERS].sort(() => Math.random() - 0.5).slice(0, 5);
  choices.forEach((m, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'pick-option seq-item';
    wrap.style.height = '245px';
    wrap.style.animationDelay = `${i * 150}ms`;
    wrap.innerHTML = `
      <div class="o1-card card-gold" style="justify-content:center; text-align:center; gap:8px;">
        <div style="display:flex; justify-content:center;">${getManagerPortraitSVG(m, 72)}</div>
        <div class="fc-namebar" style="padding:7px;">
          <div class="card-name" style="font-size:0.95rem;">${m.name}</div>
          <div style="font-size:0.74rem; margin-top:3px;">🌍 ${m.nation} · ${m.league}</div>
        </div>
      </div>
    `;
    wrap.onclick = () => {
      if (state.manager) return;
      state.manager = m;
      closePicker();
      renderDraftBoard();
    };
    container.appendChild(wrap);
  });
  document.getElementById('picker-modal').classList.add('open');
}

function closePicker() { document.getElementById('picker-modal').classList.remove('open'); }

function handleSlotClick(zone, index) {
  if (!state.swapSelection) { state.swapSelection = { zone, index }; renderDraftBoard(); return; }
  const prev = state.swapSelection;
  if (prev.zone === zone && prev.index === index) { state.swapSelection = null; renderDraftBoard(); return; }
  swapOrMoveSlots(prev.zone, prev.index, zone, index);
}

function autoCompleteDraft() {
  if (!state.captainId) {
    const capCands = getCandidatesForSlot('xi', 0, true);
    markCandidatesAsShown(capCands);
    const cap = capCands[0];
    if (cap) {
      const capIdx = findMatchingXIIdxForPlayer(cap);
      state.xi[capIdx] = cap;
      markPlayerAsPicked(cap);
      state.captainId = cap.id;
    }
  }
  state.xi.forEach((p, i) => {
    if (!p) {
      const cands = getCandidatesForSlot('xi', i, false);
      markCandidatesAsShown(cands);
      const pick = cands[0];
      if (pick) { state.xi[i] = pick; markPlayerAsPicked(pick); }
    }
  });
  state.bench.forEach((p, i) => {
    if (!p) {
      const cands = getCandidatesForSlot('bench', i, false);
      markCandidatesAsShown(cands);
      const pick = cands[0];
      if (pick) { state.bench[i] = pick; markPlayerAsPicked(pick); }
    }
  });
  state.reserves.forEach((p, i) => {
    if (!p) {
      const cands = getCandidatesForSlot('res', i, false);
      markCandidatesAsShown(cands);
      const pick = cands[0];
      if (pick) { state.reserves[i] = pick; markPlayerAsPicked(pick); }
    }
  });
  if (!state.manager) state.manager = MANAGERS[Math.floor(Math.random() * MANAGERS.length)];
  renderDraftBoard();
}

// ==================== REALISTIC TEMPO 60 FPS STADIUM MATCH ENGINE + 45' HALFTIME SUBS + 15 VARIED ACTIONS ====================
function togglePitchViewMode() {
  state.is3DView = !state.is3DView;
  const pitch = document.getElementById('live-pitch');
  const btn = document.getElementById('btn-view-mode');
  if (pitch) pitch.classList.toggle('mode-3d', state.is3DView);
  if (btn) btn.textContent = state.is3DView ? "🎥 Görünüm: 3D Stadyum" : "📐 Görünüm: 2D Taktik";
}

function applyWatchModeUI(mode) {
  state.watchMode = mode;
  ['slow', 'normal', 'fast'].forEach(m => {
    document.getElementById('spd-' + m)?.classList.toggle('active', m === mode);
  });
}

// 3 Exact Speed Options: "Yavaş" (slow), "Normal" (normal), "Hızlı" (fast) — synced by Host in Online matches
function setWatchMode(mode, fromRemoteSync = false) {
  if (state.isOnlineMatch && !fromRemoteSync && onlineRole && onlineRole !== 'host') {
    showTopWarning('Online maçlarda senkronizasyon için maç hızı Oda Kurucusu tarafından belirlenir!');
    return;
  }
  applyWatchModeUI(mode);
  if (state.isOnlineMatch && !fromRemoteSync && onlineRole === 'host' && isOnlineConnected()) {
    broadcastRoomMessage({ type: 'sync_watch_mode', mode });
  }
}

// Deliberately slower, realistic broadcast tempo so passes, runs, and commentary are easy to follow even on Normal speed
function getSpeedMultiplier() {
  if (state.watchMode === 'slow') return 2.15;
  if (state.watchMode === 'fast') return 0.85;
  return 1.48;
}

function shortName(fullName) {
  const cleaned = cleanPlayerDisplayName(fullName);
  const parts = cleaned.split(/\s+/);
  return parts.length > 1 ? parts[parts.length - 1] : parts[0];
}

const DEFAULT_POS_COORDS = [
  { pos: "GK", bx: 6, by: 50 },
  { pos: "LB", bx: 20, by: 16 }, { pos: "CB", bx: 18, by: 38 }, { pos: "CB", bx: 18, by: 62 }, { pos: "RB", bx: 20, by: 84 },
  { pos: "CDM", bx: 33, by: 50 }, { pos: "CM", bx: 37, by: 28 }, { pos: "CAM", bx: 42, by: 68 },
  { pos: "LW", bx: 58, by: 16 }, { pos: "ST", bx: 64, by: 50 }, { pos: "RW", bx: 58, by: 84 }
];

const pitchEngine = {
  homePlayers: [],
  awayPlayers: [],
  ball: { x: 50, y: 50, z: 0, spin: 0, fire: false },
  trail: [],
  passArc: null,
  particles: [],
  shockwaves: [],
  slowMoOverlay: 0,
  camera: { x: 50, y: 50, zoom: 1, tx: 50, ty: 50, tzoom: 1 },
  netRippleLeft: 0,
  netRippleRight: 0,
  cameraShake: 0,
  keeperDive: { side: null, dir: 0, amount: 0 },
  lastReplayData: null,
  rafId: null,
  crowdSeed: Array.from({ length: 90 }, (_, i) => ({
    x: (i * 37 % 100) / 100, top: i % 2 === 0,
    c: ['#facc15', '#38bdf8', '#ef4444', '#ffffff', '#22c55e'][i % 5], phase: i * 0.7
  }))
};

function startPitchRenderLoop() {
  if (pitchEngine.rafId) return;
  const loop = () => {
    pitchEngine.camera.x += (pitchEngine.camera.tx - pitchEngine.camera.x) * 0.085;
    pitchEngine.camera.y += (pitchEngine.camera.ty - pitchEngine.camera.y) * 0.085;
    pitchEngine.camera.zoom += (pitchEngine.camera.tzoom - pitchEngine.camera.zoom) * 0.085;
    pitchEngine.keeperDive.amount *= 0.92;
    pitchEngine.slowMoOverlay *= 0.94;
    for (let i = pitchEngine.particles.length - 1; i >= 0; i--) {
      const pt = pitchEngine.particles[i];
      pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.025; pt.life -= 0.022;
      if (pt.life <= 0) pitchEngine.particles.splice(i, 1);
    }
    for (let i = pitchEngine.shockwaves.length - 1; i >= 0; i--) {
      const sw = pitchEngine.shockwaves[i];
      sw.r += 0.85; sw.alpha -= 0.045;
      if (sw.alpha <= 0) pitchEngine.shockwaves.splice(i, 1);
    }
    drawPitchFrame();
    if (document.getElementById('screen-tournament').classList.contains('active')) {
      pitchEngine.rafId = requestAnimationFrame(loop);
    } else {
      pitchEngine.rafId = null;
    }
  };
  pitchEngine.rafId = requestAnimationFrame(loop);
}

function normalizeSquadEntry(raw, fallbackPos, idx) {
  if (!raw) return { n: `Oyuncu ${idx + 1}`, p: fallbackPos, rating: 76 };
  if (typeof raw === 'string') return { n: cleanPlayerDisplayName(raw), p: fallbackPos, rating: 76 };
  const cleanFull = cleanPlayerDisplayName(raw.baseName || raw.name || raw.n || `Oyuncu ${idx + 1}`);
  return {
    id: raw.id || null,
    n: cleanFull,
    p: raw.pos || raw.p || fallbackPos,
    rating: raw.rating || 78,
    rarity: raw.rarity || 'gold',
    club: raw.club || '',
    nation: raw.nation || '',
    league: raw.league || ''
  };
}

function applyHomePitchLineup(lineupEntries, formationSlots = null, preserveCoords = false) {
  const slots = (Array.isArray(formationSlots) && formationSlots.length === 11)
    ? formationSlots
    : (state.formation?.slots || DEFAULT_POS_COORDS.map(d => ({ pos: d.pos, x: d.by, y: 90 - d.bx })));

  pitchEngine.homePlayers = slots.map((slot, i) => {
    const entry = normalizeSquadEntry(lineupEntries && lineupEntries[i], slot.pos, i);
    const bx = i === 0 ? 5.5 : Math.max(14, Math.min(66, 8 + ((88 - slot.y) / 75) * 58));
    const by = i === 0 ? 50 : slot.x;
    const prev = preserveCoords ? pitchEngine.homePlayers[i] : null;
    return {
      idx: i,
      name: shortName(entry.n),
      fullName: cleanPlayerDisplayName(entry.n),
      pos: entry.p || slot.pos,
      bx, by,
      x: prev ? prev.x : bx,
      y: prev ? prev.y : by,
      tx: bx, ty: by,
      z: 0, flipRot: 0, angle: 0, stride: i * 0.8,
      isGk: (entry.p || slot.pos) === 'GK' || i === 0,
      hasBall: false
    };
  });
}

function applyAwayPitchLineup(lineupEntries, formationSlots = null, preserveCoords = false) {
  const hasSlots = Array.isArray(formationSlots) && formationSlots.length === 11;
  pitchEngine.awayPlayers = DEFAULT_POS_COORDS.map((def, i) => {
    const slotPos = hasSlots ? formationSlots[i].pos : def.pos;
    const entry = normalizeSquadEntry(lineupEntries && lineupEntries[i], slotPos, i);
    const homeBx = hasSlots
      ? (i === 0 ? 5.5 : Math.max(14, Math.min(66, 8 + ((88 - formationSlots[i].y) / 75) * 58)))
      : def.bx;
    const bx = 100 - homeBx;
    const by = hasSlots ? (i === 0 ? 50 : (100 - formationSlots[i].x)) : def.by;
    const prev = preserveCoords ? pitchEngine.awayPlayers[i] : null;
    return {
      idx: i,
      name: shortName(entry.n),
      fullName: cleanPlayerDisplayName(entry.n),
      pos: entry.p || slotPos,
      bx, by,
      x: prev ? prev.x : bx,
      y: prev ? prev.y : by,
      tx: bx, ty: by,
      z: 0, flipRot: 0, angle: Math.PI, stride: i * 0.9,
      isGk: (entry.p || slotPos) === 'GK' || i === 0,
      hasBall: false
    };
  });
}

function buildPitchSquads(opp, customHomeLineup = null, customHomeSlots = null) {
  const homeSource = customHomeLineup || state.xi;
  const homeSlots = customHomeSlots || state.formation?.slots || null;
  applyHomePitchLineup(homeSource, homeSlots, false);

  const awayLineup = Array.isArray(opp.lineup) && opp.lineup.length === 11
    ? opp.lineup
    : DEFAULT_POS_COORDS.map((d, i) => ({ n: (opp.roster && opp.roster[i]) || d.pos, p: d.pos }));
  applyAwayPitchLineup(awayLineup, opp.formationSlots || null, false);

  pitchEngine.ball = { x: 50, y: 50, z: 0, spin: 0, fire: false };
  pitchEngine.trail = [];
  pitchEngine.passArc = null;
  pitchEngine.particles = [];
  pitchEngine.shockwaves = [];
  pitchEngine.slowMoOverlay = 0;
  pitchEngine.camera = { x: 50, y: 50, zoom: 1, tx: 50, ty: 50, tzoom: 1 };
  startPitchRenderLoop();
}

function resizeMatchCanvas() {
  const canvas = document.getElementById('match-canvas');
  if (!canvas) return null;
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(480, Math.round(rect.width));
  const h = Math.max(260, Math.round(rect.height));
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr; canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawPitchFrame() {
  const res = resizeMatchCanvas();
  if (!res) return;
  const { ctx, w, h } = res;
  const now = Date.now();

  ctx.save();
  ctx.fillStyle = '#07111e';
  ctx.fillRect(0, 0, w, h);

  const cam = pitchEngine.camera;
  const shakeX = pitchEngine.cameraShake > 0.2 ? (Math.random() - 0.5) * pitchEngine.cameraShake : 0;
  const shakeY = pitchEngine.cameraShake > 0.2 ? (Math.random() - 0.5) * pitchEngine.cameraShake : 0;
  pitchEngine.cameraShake *= 0.86;

  const padX = 34, padY = 26;
  const pw = w - padX * 2, ph = h - padY * 2;
  const px = x => padX + (x / 100) * pw;
  const py = y => padY + (y / 100) * ph;

  ctx.translate(w / 2 + shakeX, h / 2 + shakeY);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-px(cam.x), -py(cam.y));

  ctx.fillStyle = '#0c1b2e';
  ctx.fillRect(padX - 28, padY - 22, pw + 56, ph + 44);
  pitchEngine.crowdSeed.forEach(c => {
    const cx = padX + c.x * pw;
    const cy = c.top ? padY - 13 + Math.sin(now * 0.005 + c.phase) * 1.5 : padY + ph + 13 + Math.cos(now * 0.005 + c.phase) * 1.5;
    ctx.fillStyle = c.c; ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#050c17';
  ctx.fillRect(padX, padY - 6, pw, 5);
  ctx.fillRect(padX, padY + ph + 1, pw, 5);
  ctx.fillStyle = '#38bdf8';
  ctx.font = '800 5.5px Chakra Petch, sans-serif';
  ctx.textAlign = 'center';
  for (let b = 0; b < 5; b++) {
    const bx = padX + (b + 0.5) * (pw / 5);
    ctx.fillText(b % 2 === 0 ? 'O1 FOOTBALL' : 'CANLI MAÇ', bx, padY - 2);
    ctx.fillText(b % 2 === 0 ? 'O1 FOOTBALL' : 'STADYUM', bx, padY + ph + 5.2);
  }

  const stripes = 14, sw = pw / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1f8344' : '#187039';
    ctx.fillRect(padX + i * sw, padY, sw + 0.8, ph);
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.84)';
  ctx.lineWidth = 1.9;
  ctx.strokeRect(padX, padY, pw, ph);
  ctx.beginPath(); ctx.moveTo(px(50), padY); ctx.lineTo(px(50), padY + ph); ctx.stroke();
  ctx.beginPath(); ctx.arc(px(50), py(50), ph * 0.165, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(px(50), py(50), 3, 0, Math.PI * 2); ctx.fill();

  const boxW = pw * 0.145, boxH = ph * 0.52, sixW = pw * 0.055, sixH = ph * 0.25;
  ctx.strokeRect(padX, py(50) - boxH / 2, boxW, boxH);
  ctx.strokeRect(padX + pw - boxW, py(50) - boxH / 2, boxW, boxH);
  ctx.strokeRect(padX, py(50) - sixH / 2, sixW, sixH);
  ctx.strokeRect(padX + pw - sixW, py(50) - sixH / 2, sixW, sixH);
  ctx.beginPath(); ctx.arc(padX + pw * 0.105, py(50), 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(padX + pw * 0.895, py(50), 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(padX + pw * 0.105, py(50), ph * 0.13, -0.68, 0.68); ctx.stroke();
  ctx.beginPath(); ctx.arc(padX + pw * 0.895, py(50), ph * 0.13, Math.PI - 0.68, Math.PI + 0.68); ctx.stroke();

  const goalH = ph * 0.19;
  const drawGoal = (isLeft, ripple) => {
    const gw = 16, gx = isLeft ? padX - gw : padX + pw, gy = py(50) - goalH / 2;
    const bulge = Math.sin(now * 0.045) * ripple * 5;
    ctx.fillStyle = 'rgba(255,255,255,0.13)';
    ctx.fillRect(gx + (isLeft ? -Math.abs(bulge) * 0.4 : 0), gy, gw + Math.abs(bulge) * 0.4, goalH);
    ctx.strokeStyle = 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 0.8;
    for (let y = gy + 6; y < gy + goalH; y += 7) {
      ctx.beginPath(); ctx.moveTo(gx, y);
      ctx.quadraticCurveTo(gx + gw / 2 + (isLeft ? -bulge : bulge), y, gx + gw, y); ctx.stroke();
    }
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4; ctx.strokeRect(gx, gy, gw, goalH);
  };
  drawGoal(true, pitchEngine.netRippleLeft);
  drawGoal(false, pitchEngine.netRippleRight);
  pitchEngine.netRippleLeft *= 0.93;
  pitchEngine.netRippleRight *= 0.93;

  if (pitchEngine.passArc) {
    const pa = pitchEngine.passArc;
    ctx.save();
    ctx.strokeStyle = pa.color || 'rgba(250, 204, 21, 0.72)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(px(pa.x1), py(pa.y1));
    ctx.quadraticCurveTo(px((pa.x1 + pa.x2) / 2), py((pa.y1 + pa.y2) / 2 - (pa.curve || 0)), px(pa.x2), py(pa.y2));
    ctx.stroke();
    ctx.restore();
  }

  pitchEngine.shockwaves.forEach(sw => {
    ctx.strokeStyle = sw.color || '#facc15';
    ctx.globalAlpha = Math.max(0, sw.alpha);
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(px(sw.x), py(sw.y), sw.r, 0, Math.PI * 2); ctx.stroke();
  });
  ctx.globalAlpha = 1;

  pitchEngine.trail.forEach((t, idx) => {
    const ratio = (idx + 1) / pitchEngine.trail.length;
    ctx.fillStyle = pitchEngine.ball.fire
      ? `rgba(249, 115, 22, ${ratio * 0.78})`
      : `rgba(255, 245, 160, ${ratio * 0.55})`;
    ctx.beginPath();
    ctx.arc(px(t.x), py(t.y) - (t.z || 0) * 22, 1.5 + ratio * (pitchEngine.ball.fire ? 5.2 : 3.6), 0, Math.PI * 2);
    ctx.fill();
  });

  const drawTeam = (players, jerseyCol, trimCol, nameCol, isHome) => {
    players.forEach(p => {
      const cx = px(p.x), cy = py(p.y);
      const lift = (p.z || 0) * 22;
      const speed = Math.hypot(p.tx - p.x, p.ty - p.y);
      const isDivingGk = p.isGk && pitchEngine.keeperDive.amount > 0.15 &&
        ((isHome && pitchEngine.keeperDive.side === 'left') || (!isHome && pitchEngine.keeperDive.side === 'right'));
      const stride = speed > 0.4 ? Math.sin(now * 0.02 + p.stride) * 3.5 : 0;

      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 9, isDivingGk ? 13 : Math.max(4, 8.5 - (p.z || 0) * 2.5), 3.8, 0, 0, Math.PI * 2);
      ctx.fill();

      if (p.hasBall) {
        const pulse = 13 + Math.sin(now * 0.015) * 2;
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.88)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy - lift, pulse, 0, Math.PI * 2); ctx.stroke();
      }

      ctx.save();
      ctx.translate(cx, cy - lift);
      if (p.flipRot) {
        ctx.rotate(p.flipRot);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 12.5, -0.7, 1.3); ctx.stroke();
      } else if (isDivingGk) {
        ctx.rotate(pitchEngine.keeperDive.dir * 1.15);
      } else {
        ctx.rotate(p.angle || 0);
      }

      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(p.flipRot ? 8 : stride, -5.5, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-stride, 5.5, 2.6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = p.isGk ? '#10b981' : jerseyCol;
      ctx.strokeStyle = p.hasBall ? '#ffffff' : trimCol;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, 6.2, 8.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      if (p.isGk) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(4, -9, 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(4, 9, 2.3, 0, Math.PI * 2); ctx.fill();
      }

      ctx.fillStyle = '#ecc09d'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(1.2, 0, 4.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e1b18';
      ctx.beginPath(); ctx.arc(-0.2, 0, 3.6, Math.PI * 0.55, Math.PI * 1.45); ctx.fill();
      ctx.restore();

      ctx.font = '800 9px Inter, sans-serif';
      ctx.textAlign = 'center';
      const tw = ctx.measureText(p.name).width + 8;
      ctx.fillStyle = 'rgba(4, 10, 20, 0.84)';
      ctx.fillRect(cx - tw / 2, cy + 11, tw, 12);
      ctx.fillStyle = p.hasBall ? '#ffffff' : nameCol;
      ctx.fillText(p.name, cx, cy + 20);
    });
  };

  drawTeam(pitchEngine.awayPlayers, '#0284c7', '#bae6fd', '#bae6fd', false);
  drawTeam(pitchEngine.homePlayers, '#eab308', '#fef08a', '#fef08a', true);

  const ballZ = pitchEngine.ball.z || 0;
  const bx = px(pitchEngine.ball.x), by = py(pitchEngine.ball.y) - ballZ * 24;
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(px(pitchEngine.ball.x), py(pitchEngine.ball.y) + 5, Math.max(2.5, 5.5 - ballZ * 1.5), 2.6, 0, 0, Math.PI * 2); ctx.fill();

  const bRad = 5.4 + ballZ * 2.4;
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(pitchEngine.ball.spin || 0);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#090d16'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, 0, bRad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath(); ctx.arc(0, 0, bRad * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  pitchEngine.particles.forEach(pt => {
    ctx.globalAlpha = Math.max(0, pt.life);
    ctx.fillStyle = pt.color;
    ctx.fillRect(px(pt.x), py(pt.y), 4, 4);
  });
  ctx.globalAlpha = 1;
  ctx.restore();

  if (pitchEngine.slowMoOverlay > 0.04) {
    const grad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.65);
    grad.addColorStop(0, 'rgba(250, 204, 21, 0)');
    grad.addColorStop(1, `rgba(4, 12, 24, ${Math.min(0.45, pitchEngine.slowMoOverlay * 0.45)})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }
}

function setBanner(text, variant = '') {
  const b = document.getElementById('position-banner');
  if (!b) return;
  if (!text) { b.style.display = 'none'; return; }
  b.className = 'position-banner ' + variant;
  b.textContent = text;
  b.style.display = 'block';
}

function animateStep(durationMs, onTick) {
  return new Promise(resolve => {
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / Math.max(16, durationMs));
      const ease = 1 - Math.pow(1 - t, 2.1);
      onTick(t, ease);
      if (t < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}

function moveTeamTargets(ballX, ballY, userAttacking) {
  const shift = ((ballX - 50) * 0.44) + (userAttacking ? 8 : -8);
  pitchEngine.homePlayers.forEach(p => {
    p.z = 0; p.flipRot = 0;
    if (p.isGk) { p.tx = 5.2; p.ty = 50 + (ballY - 50) * 0.22; return; }
    p.tx = Math.max(12, Math.min(88, p.bx + shift));
    p.ty = Math.max(9, Math.min(91, p.by + (ballY - 50) * 0.24));
  });
  pitchEngine.awayPlayers.forEach(p => {
    p.z = 0; p.flipRot = 0;
    if (p.isGk) { p.tx = 94.8; p.ty = 50 + (ballY - 50) * 0.22; return; }
    p.tx = Math.max(12, Math.min(88, p.bx + shift * 0.9));
    p.ty = Math.max(9, Math.min(91, p.by + (ballY - 50) * 0.24));
  });
}

function interpolatePlayersToTargets(factor = 0.16) {
  [...pitchEngine.homePlayers, ...pitchEngine.awayPlayers].forEach(p => {
    const dx = p.tx - p.x, dy = p.ty - p.y;
    if (Math.hypot(dx, dy) > 0.2) p.angle = Math.atan2(dy, dx);
    p.x += dx * factor;
    p.y += dy * factor;
  });
}

function spawnGoalConfetti(isRightGoal) {
  const gx = isRightGoal ? 98 : 2;
  const cols = ['#facc15', '#22c55e', '#38bdf8', '#ffffff', '#f472b6'];
  for (let i = 0; i < 48; i++) {
    pitchEngine.particles.push({
      x: gx, y: 44 + Math.random() * 12,
      vx: (isRightGoal ? -1 : 1) * (0.2 + Math.random() * 0.85),
      vy: (Math.random() - 0.65) * 0.95,
      color: cols[i % cols.length], life: 1.0
    });
  }
}

function spawnTurfSparks(x, y, colorA = '#22c55e', colorB = '#ffffff') {
  for (let i = 0; i < 18; i++) {
    pitchEngine.particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.7) * 0.8,
      color: i % 2 === 0 ? colorA : colorB,
      life: 0.75
    });
  }
}

function pickRoleIndex(players, preferredRoles, fallbackIdx, rng = Math.random, excludeIdx = -1) {
  const candidates = players.filter(p => !p.isGk && p.idx !== excludeIdx && preferredRoles.includes(p.pos));
  if (candidates.length) return candidates[Math.floor(rng() * candidates.length)].idx;
  const nonGk = players.filter(p => !p.isGk && p.idx !== excludeIdx);
  return nonGk[fallbackIdx % Math.max(1, nonGk.length)]?.idx ?? 1;
}

// Plays 15 rich, non-repeating football action sequences with multi-pass build-up, defending, goal-line clearances, close misses, saves, and slow-motion!
async function playPositionSequence(seq, speedScale = 1) {
  const pitchEl = document.getElementById('live-pitch');
  const phaseLabel = document.getElementById('broadcast-phase-label');
  const feed = document.getElementById('match-feed');

  if (phaseLabel) phaseLabel.textContent = `⚡ ${seq.patternLabel.toUpperCase()}`;

  const atkTeam = seq.userAtk ? pitchEngine.homePlayers : pitchEngine.awayPlayers;
  const defTeam = seq.userAtk ? pitchEngine.awayPlayers : pitchEngine.homePlayers;
  const initiator = atkTeam[seq.initiatorIdx] || atkTeam.find(p => !p.isGk);
  const passer = atkTeam[seq.passerIdx] || atkTeam.find(p => !p.isGk);
  const shooter = atkTeam[seq.shooterIdx] || atkTeam[atkTeam.length - 1];
  const defender = defTeam[seq.defenderIdx] || defTeam.find(p => !p.isGk && p.pos === 'CB') || defTeam[2];
  const keeper = defTeam[0];

  [...pitchEngine.homePlayers, ...pitchEngine.awayPlayers].forEach(p => { p.hasBall = false; p.z = 0; p.flipRot = 0; });
  pitchEngine.ball.fire = false;
  pitchEngine.trail = [];

  const toPitchX = x => seq.userAtk ? x : 100 - x;
  const recvX = toPitchX(seq.recvX);
  const recvY = seq.recvY;
  const targetShotX = toPitchX(seq.shotX);
  const targetShotY = seq.shotY;
  const isCloseMiss = seq.outcome === 'close_miss';
  const isLineClearance = seq.outcome === 'line_clearance';
  const goalX = seq.userAtk
    ? (seq.isGoal || isCloseMiss ? 99.4 : isLineClearance ? 97.6 : 95.3)
    : (seq.isGoal || isCloseMiss ? 0.6 : isLineClearance ? 2.4 : 4.7);
  const goalY = seq.goalY;

  // ==================== 1. FREE KICK WITH JUMPING WALL ====================
  if (seq.actionType === 'freekick') {
    const fkX = targetShotX;
    const fkY = targetShotY;
    moveTeamTargets(fkX, fkY, seq.userAtk);
    shooter.x = seq.userAtk ? fkX - 3.5 : fkX + 3.5; shooter.y = fkY;
    shooter.tx = fkX; shooter.ty = fkY;
    shooter.hasBall = true;
    pitchEngine.ball.x = fkX; pitchEngine.ball.y = fkY; pitchEngine.ball.z = 0;

    const wallDefenders = defTeam.filter(p => !p.isGk).slice(0, 3);
    wallDefenders.forEach((d, wi) => {
      d.tx = seq.userAtk ? Math.min(89, fkX + 9.5) : Math.max(11, fkX - 9.5);
      d.ty = fkY + (wi - 1) * 4.4;
    });
    keeper.tx = seq.userAtk ? 95.2 : 4.8; keeper.ty = 50;
    pitchEngine.camera.tx = seq.userAtk ? 79 : 21; pitchEngine.camera.ty = fkY * 0.4 + 30; pitchEngine.camera.tzoom = 1.35;

    setBanner(`🎯 ${seq.minute}' · SERBEST VURUŞ: ${shooter.fullName} TOPUN BAŞINDA!`, '');
    await animateStep(720 * speedScale, () => interpolatePlayersToTargets(0.22));

    pitchEl.classList.add('in-slowmo');
    pitchEngine.slowMoOverlay = 0.95;
    if (phaseLabel) phaseLabel.textContent = '🎬 SİNEMATİK SERBEST VURUŞ';

    const bendSign = fkY > 50 ? 1 : -1;
    pitchEngine.passArc = { x1: fkX, y1: fkY, x2: goalX, y2: goalY, curve: bendSign * 14, color: '#fde047' };
    pitchEngine.ball.fire = true;
    pitchEngine.keeperDive = { side: seq.userAtk ? 'right' : 'left', dir: goalY > 50 ? 1 : -1, amount: 1 };
    keeper.ty = (seq.isGoal || isLineClearance) ? (goalY > 50 ? 44.5 : 55.5) : goalY;

    const stopAtWall = seq.outcome === 'def_block';
    const endX = stopAtWall ? (seq.userAtk ? fkX + 9.5 : fkX - 9.5) : goalX;
    const endY = stopAtWall ? fkY : goalY;

    await animateStep(760 * speedScale, (t, ease) => {
      wallDefenders.forEach(d => { d.z = Math.sin(t * Math.PI) * 0.72; });
      interpolatePlayersToTargets(0.24);
      const bend = stopAtWall ? 0 : (bendSign * 11 * Math.sin(t * Math.PI));
      pitchEngine.ball.x = fkX + (endX - fkX) * ease;
      pitchEngine.ball.y = fkY + (endY - fkY) * ease - bend;
      pitchEngine.ball.z = Math.sin(t * Math.PI) * (stopAtWall ? 0.55 : 1.05);
      pitchEngine.ball.spin += 0.72;
      pitchEngine.trail.push({ x: pitchEngine.ball.x, y: pitchEngine.ball.y, z: pitchEngine.ball.z });
      if (pitchEngine.trail.length > 18) pitchEngine.trail.shift();
    });
    wallDefenders.forEach(d => d.z = 0);
  } else {
    // ==================== 2. VARIED TACTICAL BUILD-UPS ====================
    const multiPass = ['counter', 'tiki_taka', 'screamer', 'one_on_one', 'chip'].includes(seq.actionType);
    if (seq.actionType === 'corner_header') {
      const cx = seq.userAtk ? 98.5 : 1.5;
      const cy = seq.flank < 0 ? 3.5 : 96.5;
      passer.x = cx; passer.y = cy; passer.tx = cx; passer.ty = cy;
      pitchEngine.ball.x = cx; pitchEngine.ball.y = cy;
      atkTeam.filter(p => !p.isGk && p.idx !== passer.idx).slice(0, 5).forEach((p, bi) => {
        p.tx = toPitchX(85 + (bi % 3) * 3.2);
        p.ty = 38 + bi * 5.8;
      });
      defTeam.filter(p => !p.isGk).slice(0, 6).forEach((d, bi) => {
        d.tx = toPitchX(88 + (bi % 3) * 2.5);
        d.ty = 39 + bi * 4.6;
      });
    } else if (seq.actionType === 'diagonal_switch' && initiator) {
      // Long sweeping cross-field aerial switch!
      const swStartX = toPitchX(46);
      const swStartY = seq.flank < 0 ? 84 : 16;
      initiator.x = swStartX; initiator.y = swStartY; initiator.tx = swStartX; initiator.ty = swStartY;
      initiator.hasBall = true;
      moveTeamTargets(recvX, recvY, seq.userAtk);
      passer.tx = recvX; passer.ty = recvY;
      pitchEngine.camera.tx = (swStartX + recvX) / 2;
      pitchEngine.camera.ty = 50;
      pitchEngine.camera.tzoom = 1.12;
      setBanner(`🌐 ${seq.minute}' · ${initiator.fullName} ters kanada nefis bir uzun pas gönderdi!`, '');
      pitchEngine.passArc = { x1: swStartX, y1: swStartY, x2: recvX, y2: recvY, curve: seq.flank < 0 ? -16 : 16, color: '#38bdf8' };
      await animateStep(620 * speedScale, (t, ease) => {
        interpolatePlayersToTargets(0.19);
        pitchEngine.ball.x = swStartX + (recvX - swStartX) * ease;
        pitchEngine.ball.y = swStartY + (recvY - swStartY) * ease;
        pitchEngine.ball.z = Math.sin(t * Math.PI) * 1.25;
        pitchEngine.ball.spin += 0.45;
      });
      initiator.hasBall = false;
    } else if (seq.actionType === 'rebound_attack' && defender) {
      // High-press turnover right outside opponent's box!
      const pressX = toPitchX(74);
      const pressY = Math.max(24, Math.min(76, targetShotY));
      moveTeamTargets(pressX, pressY, seq.userAtk);
      defender.x = pressX; defender.y = pressY; defender.tx = pressX; defender.ty = pressY;
      passer.tx = pressX; passer.ty = pressY;
      pitchEngine.ball.x = pressX; pitchEngine.ball.y = pressY;
      pitchEngine.camera.tx = seq.userAtk ? 73 : 27; pitchEngine.camera.ty = 50; pitchEngine.camera.tzoom = 1.26;
      setBanner(`🔥 ${seq.minute}' · ÖN ALAN PRESİ: ${passer.fullName} savunmadan topu kaptı!`, '');
      await animateStep(460 * speedScale, () => interpolatePlayersToTargets(0.24));
      spawnTurfSparks(pressX, pressY, '#fde047', '#22c55e');
      pitchEngine.shockwaves.push({ x: pressX, y: pressY, r: 2.5, alpha: 0.9, color: '#fde047' });
    } else if (seq.actionType === 'solo_slalom') {
      // Solo slalom weave past defenders!
      const slStartX = toPitchX(61);
      const slStartY = Math.max(22, Math.min(78, 50 + seq.flank * 14));
      shooter.x = slStartX; shooter.y = slStartY;
      shooter.hasBall = true;
      moveTeamTargets(targetShotX, targetShotY, seq.userAtk);
      pitchEngine.camera.tx = seq.userAtk ? 74 : 26; pitchEngine.camera.ty = 50; pitchEngine.camera.tzoom = 1.28;
      setBanner(`🌀 ${seq.minute}' · ${shooter.fullName} üst üste çalımlarla ceza sahasına giriyor!`, '');
      await animateStep(680 * speedScale, (t, ease) => {
        interpolatePlayersToTargets(0.18);
        shooter.x = slStartX + (targetShotX - slStartX) * ease;
        shooter.y = slStartY + (targetShotY - slStartY) * ease + Math.sin(t * Math.PI * 3) * 5.2;
        shooter.tx = shooter.x; shooter.ty = shooter.y;
        pitchEngine.ball.x = shooter.x + (seq.userAtk ? 1.3 : -1.3);
        pitchEngine.ball.y = shooter.y;
        pitchEngine.ball.z = 0;
        pitchEngine.ball.spin += 0.42;
      });
    } else if (multiPass && initiator && initiator.idx !== passer.idx) {
      const initX = toPitchX(seq.actionType === 'counter' ? 34 : 52);
      const initY = Math.max(14, Math.min(86, 50 + seq.flank * 16));
      initiator.tx = initX; initiator.ty = initY;
      initiator.hasBall = true;
      moveTeamTargets(recvX * 0.85, recvY, seq.userAtk);
      passer.tx = recvX; passer.ty = recvY;
      pitchEngine.camera.tx = (initiator.x + recvX) / 2;
      pitchEngine.camera.ty = 50;
      pitchEngine.camera.tzoom = 1.16;

      setBanner(`${seq.minute}' · ${seq.patternLabel}: ${initiator.name} ➔ ${passer.name}`, '');
      const s0x = initiator.x, s0y = initiator.y;
      pitchEngine.passArc = { x1: s0x, y1: s0y, x2: recvX, y2: recvY, curve: 3, color: seq.userAtk ? '#fde047' : '#38bdf8' };
      await animateStep(490 * speedScale, (t, ease) => {
        interpolatePlayersToTargets(0.2);
        pitchEngine.ball.x = s0x + (recvX - s0x) * ease;
        pitchEngine.ball.y = s0y + (recvY - s0y) * ease;
        pitchEngine.ball.z = Math.sin(t * Math.PI) * 0.15;
        pitchEngine.ball.spin += 0.35;
      });
      initiator.hasBall = false;
    } else {
      // Wing advance (header, bicycle, volley, finesse, cutback)
      moveTeamTargets(recvX, recvY, seq.userAtk);
      passer.tx = recvX; passer.ty = recvY;
      passer.hasBall = true;
      pitchEngine.camera.tx = seq.userAtk ? 68 : 32;
      pitchEngine.camera.ty = recvY * 0.35 + 32;
      pitchEngine.camera.tzoom = 1.22;
      setBanner(`${seq.minute}' · ${seq.patternLabel}: ${passer.fullName} kanattan bindiriyor!`, '');
      const d0x = passer.x, d0y = passer.y;
      await animateStep(460 * speedScale, (t, ease) => {
        interpolatePlayersToTargets(0.2);
        pitchEngine.ball.x = d0x + (recvX - d0x) * ease;
        pitchEngine.ball.y = d0y + (recvY - d0y) * ease;
        pitchEngine.ball.z = 0;
        pitchEngine.ball.spin += 0.3;
      });
    }

    // Stage 1B: Final delivery (unless solo_slalom already carried ball into targetShotX!)
    if (seq.actionType !== 'solo_slalom') {
      passer.hasBall = true;
      pitchEngine.camera.tx = seq.userAtk ? 76 : 24;
      pitchEngine.camera.ty = 50;
      pitchEngine.camera.tzoom = 1.28;

      const startX = passer.x, startY = passer.y;
      if (seq.actionType !== 'corner_header') moveTeamTargets(targetShotX, targetShotY, seq.userAtk);
      shooter.tx = targetShotX; shooter.ty = targetShotY;

      if (defender) {
        defender.tx = seq.outcome === 'def_tackle'
          ? targetShotX
          : (seq.userAtk ? Math.min(92, targetShotX + 3.2) : Math.max(8, targetShotX - 3.2));
        defender.ty = seq.outcome === 'def_tackle' ? targetShotY : targetShotY + (seq.flank * 3.4);
      }

      const isCutInDribble = (seq.actionType === 'finesse' || seq.actionType === 'rebound_attack') && passer.idx === shooter.idx;
      const highLoft = ['bicycle', 'header', 'corner_header', 'volley'].includes(seq.actionType);

      if (isCutInDribble) {
        setBanner(`🌀 ${seq.minute}' · ${shooter.fullName} hızla kaleyi karşısına aldı!`, '');
        pitchEngine.passArc = null;
        await animateStep(540 * speedScale, (t, ease) => {
          shooter.x = startX + (targetShotX - startX) * ease;
          shooter.y = startY + (targetShotY - startY) * ease + Math.sin(t * Math.PI * 2) * 2.0;
          interpolatePlayersToTargets(0.18);
          pitchEngine.ball.x = shooter.x + (seq.userAtk ? 1.3 : -1.3);
          pitchEngine.ball.y = shooter.y;
          pitchEngine.ball.z = 0;
          pitchEngine.ball.spin += 0.4;
        });
      } else {
        const deliveryLabel = seq.actionType === 'cutback'
          ? `${seq.minute}' · SON ÇİZGİDEN GERİ ÇEVİRDİ: ${passer.name} ➔ ${shooter.name}!`
          : `${seq.minute}' · ${seq.patternLabel}: ${passer.name} ➔ ${shooter.name}`;
        setBanner(deliveryLabel, '');
        pitchEngine.passArc = {
          x1: startX, y1: startY, x2: targetShotX, y2: targetShotY,
          curve: highLoft ? (seq.flank < 0 ? -12 : 12) : (seq.actionType === 'cutback' ? 0 : 3.5),
          color: seq.userAtk ? '#fde047' : '#38bdf8'
        };

        await animateStep(640 * speedScale, (t, ease) => {
          interpolatePlayersToTargets(0.19);
          const arcLift = highLoft ? Math.sin(t * Math.PI) * 7.5 : Math.sin(t * Math.PI) * 1.4;
          pitchEngine.ball.x = startX + (targetShotX - startX) * ease;
          pitchEngine.ball.y = startY + (targetShotY - startY) * ease - (seq.flank < 0 ? -arcLift : arcLift) * (seq.actionType === 'cutback' ? 0 : 0.45);
          pitchEngine.ball.z = highLoft ? Math.sin(t * Math.PI) * 1.18 : (seq.actionType === 'cutback' ? 0.04 : Math.sin(t * Math.PI) * 0.18);
          pitchEngine.ball.spin += 0.36;
          if (highLoft && t > 0.60 && seq.outcome !== 'def_tackle') {
            shooter.z = ((t - 0.60) / 0.40) * (seq.actionType === 'bicycle' ? 0.98 : seq.actionType === 'volley' ? 0.45 : 0.88);
          }
          pitchEngine.trail.push({ x: pitchEngine.ball.x, y: pitchEngine.ball.y, z: pitchEngine.ball.z });
          if (pitchEngine.trail.length > 14) pitchEngine.trail.shift();
        });
      }
      passer.hasBall = false;
      pitchEngine.passArc = null;
    }

    // ==================== 3. DEFENSIVE SLIDING TACKLE / INTERCEPTION ====================
    if (seq.outcome === 'def_tackle' && defender) {
      pitchEl.classList.add('in-slowmo');
      pitchEngine.slowMoOverlay = 0.8;
      pitchEngine.camera.tx = targetShotX;
      pitchEngine.camera.ty = targetShotY;
      pitchEngine.camera.tzoom = 1.42;

      defender.x = targetShotX + (seq.userAtk ? 1.5 : -1.5);
      defender.y = targetShotY + 1.2;
      defender.flipRot = seq.userAtk ? 0.95 : -0.95;
      spawnTurfSparks(targetShotX, targetShotY, '#4ade80', '#ffffff');
      pitchEngine.shockwaves.push({ x: targetShotX, y: targetShotY, r: 3, alpha: 0.95, color: '#38bdf8' });
      setBanner(`🛡️ ${seq.minute}' · ${defender.fullName} SON ANDA KAYARAK MÜDAHALE ETTİ!`, '');

      const clearX = seq.userAtk ? targetShotX - 18 : targetShotX + 18;
      const clearY = Math.max(8, Math.min(92, targetShotY + (seq.flank * 18)));
      await animateStep(680 * speedScale, (t, ease) => {
        defender.flipRot *= 0.92;
        pitchEngine.ball.x = targetShotX + (clearX - targetShotX) * ease;
        pitchEngine.ball.y = targetShotY + (clearY - targetShotY) * ease;
        pitchEngine.ball.z = Math.sin(t * Math.PI) * 0.45;
      });
      defender.flipRot = 0;
      pitchEngine.camera.tx = 50; pitchEngine.camera.ty = 50; pitchEngine.camera.tzoom = 1.0;
      pitchEl.classList.remove('in-slowmo');
      setBanner('');
      if (phaseLabel) phaseLabel.textContent = 'CANLI STADYUM AKIŞI';
      if (feed) feed.scrollTop = feed.scrollHeight;
      return;
    }

    // ==================== 4. CINEMATIC SLOW-MOTION STRIKE CLIMAX ====================
    shooter.hasBall = true;
    const isDramaticSlowMo = seq.isGoal || seq.isWoodwork || isLineClearance || ['bicycle', 'volley', 'finesse', 'chip', 'one_on_one', 'screamer', 'solo_slalom'].includes(seq.actionType);
    const slowMoMult = isDramaticSlowMo ? 1.35 : 1.08;
    if (isDramaticSlowMo) {
      pitchEl.classList.add('in-slowmo');
      pitchEngine.slowMoOverlay = 1.0;
    }
    pitchEngine.camera.tx = seq.userAtk ? 82 : 18;
    pitchEngine.camera.ty = (targetShotY + 50) / 2;
    pitchEngine.camera.tzoom = 1.40;

    if (seq.actionType === 'bicycle') {
      setBanner(`🚲 ${seq.minute}' · ${shooter.fullName} HAVADA RÖVAŞATAYA KALKTI!`, '');
      pitchEngine.shockwaves.push({ x: shooter.x, y: shooter.y, r: 4, alpha: 1.0, color: '#fde047' });
      pitchEngine.ball.fire = true;
      await animateStep(360 * speedScale * slowMoMult, t => {
        shooter.z = 0.98;
        shooter.flipRot = (seq.userAtk ? -1 : 1) * Math.PI * 1.18 * Math.sin(t * Math.PI);
      });
    } else if (seq.actionType === 'volley') {
      setBanner(`⚡ ${seq.minute}' · ${shooter.fullName} TOP YERE İNMEDEN GELİŞİNE VOLE VURDU!`, '');
      pitchEngine.shockwaves.push({ x: shooter.x, y: shooter.y, r: 3.5, alpha: 1.0, color: '#38bdf8' });
      pitchEngine.ball.fire = true;
      await animateStep(250 * speedScale * slowMoMult, t => {
        shooter.z = 0.46;
        shooter.flipRot = (seq.userAtk ? -0.55 : 0.55) * Math.sin(t * Math.PI);
      });
    } else if (seq.actionType === 'header' || seq.actionType === 'corner_header') {
      setBanner(`💥 ${seq.minute}' · ${shooter.fullName} SAVUNMANIN ÜSTÜNDE KAFAYI VURDU!`, '');
      pitchEngine.shockwaves.push({ x: shooter.x, y: shooter.y, r: 3.2, alpha: 0.95, color: '#38bdf8' });
      if (defender) defender.z = 0.48;
      await animateStep(260 * speedScale * slowMoMult, () => { shooter.z = 0.92; });
    } else if (seq.actionType === 'finesse') {
      setBanner(`🎯 ${seq.minute}' · ${shooter.fullName} UZAK KÖŞEYE FALSOLU PLASE BIRAKTI!`, '');
    } else if (seq.actionType === 'one_on_one') {
      setBanner(`🔥 ${seq.minute}' · ${shooter.fullName} KALECİYLE BİRE BİR KARŞI KARŞIYA!`, '');
      keeper.tx = seq.userAtk ? 87.5 : 12.5;
      keeper.ty = (targetShotY + 50) / 2;
      await animateStep(280 * speedScale * slowMoMult, (t, ease) => {
        interpolatePlayersToTargets(0.26);
        if (seq.isGoal || isLineClearance) {
          shooter.y = targetShotY + (goalY > 50 ? 3.5 : -3.5) * ease;
          pitchEngine.ball.y = shooter.y;
        }
      });
    } else if (seq.actionType === 'chip') {
      setBanner(`🪄 ${seq.minute}' · ${shooter.fullName} ÖNE ÇIKAN KALECİNİN ÜSTÜNDEN AŞIRTTI!`, '');
      keeper.tx = seq.userAtk ? 86.5 : 13.5;
    } else if (seq.actionType === 'screamer') {
      setBanner(`🚀 ${seq.minute}' · ${shooter.fullName} UZAK MESAFEDEN FÜZE GÖNDERDİ!`, '');
      pitchEngine.ball.fire = true;
    } else if (seq.actionType === 'cutback') {
      setBanner(`💥 ${seq.minute}' · ${shooter.fullName} PENALTI NOKTASINDAN GELİŞİNE YERDEN VURDU!`, '');
    } else if (seq.actionType === 'solo_slalom') {
      setBanner(`🔥 ${seq.minute}' · ${shooter.fullName} ÇALIMLARIN ARDINDAN KÖŞEYE VURUYOR!`, '');
    } else if (seq.actionType === 'diagonal_switch') {
      setBanner(`⚡ ${seq.minute}' · KANAT DEĞİŞİMİ SONRASI ${shooter.fullName} SERT VURDU!`, '');
    } else if (seq.actionType === 'rebound_attack') {
      setBanner(`⚡ ${seq.minute}' · SAVUNMA HAZIRLIKSIZ! ${shooter.fullName} KALEYİ YOKLUYOR!`, '');
    } else if (seq.actionType === 'counter') {
      setBanner(`⚡ ${seq.minute}' · HIZLI KONTRA ATAK: ${shooter.fullName} BİTİRİYOR!`, '');
    } else {
      setBanner(`⚡ ${seq.minute}' · VERKAÇ SONRASI ${shooter.fullName} VURUYOR!`, '');
    }

    const isBlocked = seq.outcome === 'def_block' && defender;
    const blockX = seq.userAtk ? Math.min(91, shooter.x + (goalX - shooter.x) * 0.52) : Math.max(9, shooter.x + (goalX - shooter.x) * 0.52);
    const blockY = shooter.y + (goalY - shooter.y) * 0.52;
    if (isBlocked) {
      defender.tx = blockX; defender.ty = blockY;
    } else {
      if (isLineClearance && defender) {
        defender.tx = goalX;
        defender.ty = goalY;
      }
      pitchEngine.keeperDive = { side: seq.userAtk ? 'right' : 'left', dir: goalY > 50 ? 1 : -1, amount: 1 };
      if (seq.actionType !== 'one_on_one' && seq.actionType !== 'chip') {
        keeper.tx = seq.userAtk ? 94.8 : 5.2;
      }
      keeper.ty = (seq.isGoal || isLineClearance || isCloseMiss) ? (goalY > 50 ? 44.2 : 55.8) : goalY;
    }

    const sx = shooter.x, sy = shooter.y;
    const destX = isBlocked ? blockX : goalX;
    const destY = isBlocked ? blockY : goalY;
    const finesseBend = seq.actionType === 'finesse' ? (sy < 50 ? -10 : 10) : 0;

    await animateStep(540 * speedScale * slowMoMult, (t, ease) => {
      shooter.z *= 0.88;
      shooter.flipRot *= 0.85;
      if (defender && !isBlocked) defender.z *= 0.85;
      interpolatePlayersToTargets(0.30);
      pitchEngine.ball.x = sx + (destX - sx) * ease;
      pitchEngine.ball.y = sy + (destY - sy) * ease + Math.sin(t * Math.PI) * finesseBend;
      pitchEngine.ball.z = seq.actionType === 'chip'
        ? Math.sin(t * Math.PI) * 1.42
        : (seq.actionType === 'header' || seq.actionType === 'corner_header' || seq.actionType === 'bicycle')
          ? (1 - ease) * 0.78
          : (seq.actionType === 'one_on_one' || seq.actionType === 'cutback')
            ? 0.08
            : Math.sin(t * Math.PI) * 0.38;
      pitchEngine.ball.spin += 0.65;
      pitchEngine.trail.push({ x: pitchEngine.ball.x, y: pitchEngine.ball.y, z: pitchEngine.ball.z });
      if (pitchEngine.trail.length > 18) pitchEngine.trail.shift();
    });
  }

  shooter.hasBall = false; shooter.z = 0; shooter.flipRot = 0;
  pitchEngine.passArc = null; pitchEngine.trail = []; pitchEngine.ball.fire = false;

  // ==================== 5. OUTCOME RESOLUTION ====================
  if (seq.isGoal) {
    if (seq.userAtk) pitchEngine.netRippleRight = 2.2;
    else pitchEngine.netRippleLeft = 2.2;
    pitchEngine.cameraShake = 8.5;
    spawnGoalConfetti(seq.userAtk);
    const goalLabels = {
      bicycle: 'RÖVAŞATA GOLÜ!',
      header: 'KAFA GOLÜ!',
      corner_header: 'KORNERDEN KAFA GOLÜ!',
      volley: 'GELİŞİNE VOLE GOLÜ!',
      finesse: 'PLASE GOLÜ!',
      one_on_one: 'BİRE BİRDE GOL!',
      chip: 'AŞIRTMA GOLÜ!',
      screamer: 'UZAKTAN FÜZE GOLÜ!',
      counter: 'KONTRA ATAK GOLÜ!',
      tiki_taka: 'VERKAÇ GOLÜ!',
      freekick: 'FRİKİK GOLÜ!',
      cutback: 'GERİ ÇEVRİLEN TOPTA GOL!',
      solo_slalom: 'SLALOM GOLÜ!',
      diagonal_switch: 'KANAT ORGANİZASYONU GOLÜ!',
      rebound_attack: 'PRES SONRASI GOL!'
    };
    const goalTag = goalLabels[seq.actionType] || 'GOOOOOL!';
    setBanner(seq.userAtk ? `⚽ ${goalTag} ${shooter.fullName} (${seq.minute}')` : `❌ GOL! ${shooter.fullName} (${seq.minute}')`, seq.userAtk ? 'goal' : 'opp-goal');
    const mate = atkTeam.find(p => !p.isGk && p.idx !== shooter.idx);
    const cornerY = goalY > 50 ? 86 : 14;
    shooter.tx = seq.userAtk ? 92 : 8; shooter.ty = cornerY;
    if (mate) { mate.tx = seq.userAtk ? 88 : 12; mate.ty = cornerY + (cornerY > 50 ? -5 : 5); }
    await animateStep(1020 * speedScale, () => interpolatePlayersToTargets(0.15));
  } else if (isLineClearance && defender) {
    defender.x = goalX; defender.y = goalY;
    defender.flipRot = seq.userAtk ? 1.05 : -1.05;
    pitchEngine.cameraShake = 6.0;
    spawnTurfSparks(goalX, goalY, '#fde047', '#ffffff');
    pitchEngine.shockwaves.push({ x: goalX, y: goalY, r: 3.5, alpha: 1.0, color: '#fde047' });
    setBanner(`🛡️ ${seq.minute}' · İNANILMAZ! ${defender.fullName} TOPU ÇİZGİDEN ÇIKARDI!`, '');
    const bx = pitchEngine.ball.x, by = pitchEngine.ball.y;
    await animateStep(680 * speedScale, (t, ease) => {
      defender.flipRot *= 0.9;
      pitchEngine.ball.x = bx + (seq.userAtk ? -22 : 22) * ease;
      pitchEngine.ball.y = by + (by >= 50 ? 22 : -22) * ease;
      pitchEngine.ball.z = Math.sin(t * Math.PI) * 0.85;
    });
    defender.flipRot = 0;
  } else if (seq.outcome === 'def_block' && defender) {
    pitchEngine.cameraShake = 4.5;
    pitchEngine.shockwaves.push({ x: pitchEngine.ball.x, y: pitchEngine.ball.y, r: 3, alpha: 0.95, color: '#facc15' });
    setBanner(`🧱 ${seq.minute}' · ${defender.fullName} ŞUTUN ÖNÜNE YATIP BLOKLADI!`, '');
    const bx = pitchEngine.ball.x, by = pitchEngine.ball.y;
    await animateStep(560 * speedScale, (t, ease) => {
      pitchEngine.ball.x = bx + (seq.userAtk ? -14 : 14) * ease;
      pitchEngine.ball.y = by + (by > 50 ? 18 : -18) * ease;
      pitchEngine.ball.z = Math.sin(t * Math.PI) * 0.65;
    });
  } else if (seq.isWoodwork) {
    pitchEngine.cameraShake = 7.0;
    setBanner(`💥 ${seq.minute}' · ${shooter.fullName} VURDU, TOP DİREKTEN DÖNDÜ!`, '');
    const bx = seq.userAtk ? 95 : 5, by = goalY;
    await animateStep(620 * speedScale, (t, ease) => {
      pitchEngine.ball.x = bx + (seq.userAtk ? -14 : 14) * ease;
      pitchEngine.ball.y = by + (goalY > 50 ? 15 : -15) * ease;
      pitchEngine.ball.z = (1 - ease) * 0.42;
    });
  } else if (isCloseMiss) {
    setBanner(`😱 ${seq.minute}' · ÇOK YAKIN! ${shooter.fullName}'ın şutu direği sıyırıp auta çıktı!`, '');
    const bx = pitchEngine.ball.x, by = pitchEngine.ball.y;
    const outX = seq.userAtk ? 101 : -1;
    await animateStep(580 * speedScale, (t, ease) => {
      pitchEngine.ball.x = bx + (outX - bx) * ease;
      pitchEngine.ball.y = by + (by >= 50 ? 3 : -3) * ease;
      pitchEngine.ball.z = (1 - ease) * 0.25;
    });
  } else if (seq.outcome === 'save_smother') {
    setBanner(`🧤 ${keeper.fullName} AÇIYI KAPATIP MUTLAK GOLÜ ÖNLEDİ!`, '');
    const bx = pitchEngine.ball.x, by = pitchEngine.ball.y;
    await animateStep(580 * speedScale, (t, ease) => {
      pitchEngine.ball.x = bx + (seq.userAtk ? -6 : 6) * ease;
      pitchEngine.ball.y = by + (goalY > 50 ? 8 : -8) * ease;
      pitchEngine.ball.z = Math.sin(t * Math.PI) * 0.2;
    });
  } else {
    setBanner(`🧤 ${keeper.fullName} MÜTHİŞ REFLEKSLE KORNERE ÇELDİ!`, '');
    const bx = seq.userAtk ? 95 : 5, by = goalY;
    const outX = seq.userAtk ? 99.5 : 0.5;
    const outY = goalY >= 50 ? 74 : 26;
    await animateStep(600 * speedScale, (t, ease) => {
      pitchEngine.ball.x = bx + (outX - bx) * ease;
      pitchEngine.ball.y = by + (outY - by) * ease;
      pitchEngine.ball.z = Math.sin(t * Math.PI) * 0.45;
    });
  }

  pitchEngine.camera.tx = 50; pitchEngine.camera.ty = 50; pitchEngine.camera.tzoom = 1.0;
  pitchEl.classList.remove('in-slowmo');
  setBanner('');
  if (phaseLabel) phaseLabel.textContent = 'CANLI STADYUM AKIŞI';
  if (feed) feed.scrollTop = feed.scrollHeight;
}

// ==================== VISUAL KICK-BY-KICK PENALTY SHOOTOUT ENGINE ====================
function renderPenaltyHudDots(homeHistory, awayHistory, penUser, penOpp) {
  const hEl = document.getElementById('pen-dots-home');
  const aEl = document.getElementById('pen-dots-away');
  const tEl = document.getElementById('pen-live-tally');
  const subEl = document.getElementById('pen-score-sub');
  const totalSlots = Math.max(5, homeHistory.length, awayHistory.length);
  const makeDots = hist => {
    let out = '';
    for (let i = 0; i < totalSlots; i++) {
      if (i < hist.length) out += `<span>${hist[i] ? '🟢' : '🔴'}</span>`;
      else out += `<span style="opacity:0.35;">⚪</span>`;
    }
    return out;
  };
  if (hEl) hEl.innerHTML = makeDots(homeHistory);
  if (aEl) aEl.innerHTML = makeDots(awayHistory);
  if (tEl) tEl.textContent = `${penUser} - ${penOpp}`;
  if (subEl) {
    subEl.style.display = 'block';
    subEl.textContent = `PEN: ${penUser} - ${penOpp}`;
  }
}

async function playVisualPenaltyShootout(shootout, addFeed, homeTeamName, awayTeamName) {
  const stripEl = document.getElementById('penalty-hud-strip');
  const pitchEl = document.getElementById('live-pitch');
  const phaseLabel = document.getElementById('broadcast-phase-label');
  const clockEl = document.getElementById('match-clock');

  if (stripEl) stripEl.style.display = 'block';
  if (clockEl) clockEl.textContent = 'PEN';
  if (phaseLabel) phaseLabel.textContent = '🎯 SERİ PENALTI ATIŞLARI';

  const homeHistory = [];
  const awayHistory = [];
  let penUser = 0, penOpp = 0;
  renderPenaltyHudDots(homeHistory, awayHistory, 0, 0);

  const parkPlayersAtMidfield = () => {
    pitchEngine.homePlayers.forEach((p, idx) => {
      p.hasBall = false; p.z = 0; p.flipRot = 0;
      p.tx = 47.5; p.ty = 20 + idx * 5.6;
    });
    pitchEngine.awayPlayers.forEach((p, idx) => {
      p.hasBall = false; p.z = 0; p.flipRot = 0;
      p.tx = 51.5; p.ty = 20 + idx * 5.6;
    });
  };
  parkPlayersAtMidfield();
  pitchEngine.camera.tx = 82;
  pitchEngine.camera.ty = 50;
  pitchEngine.camera.tzoom = 1.46;
  await animateStep(600 * getSpeedMultiplier(), () => interpolatePlayersToTargets(0.22));

  for (let kIdx = 0; kIdx < shootout.kicks.length; kIdx++) {
    const kick = shootout.kicks[kIdx];
    const speedScale = getSpeedMultiplier();
    parkPlayersAtMidfield();

    const atkSquad = kick.userKick ? pitchEngine.homePlayers : pitchEngine.awayPlayers;
    const defSquad = kick.userKick ? pitchEngine.awayPlayers : pitchEngine.homePlayers;
    const taker = atkSquad[kick.takerIdx] || atkSquad[atkSquad.length - 1];
    const gk = defSquad[0];
    const teamLabel = kick.userKick ? homeTeamName : awayTeamName;

    gk.x = 96.4; gk.y = 50; gk.tx = 96.4; gk.ty = 50;
    taker.x = 81.5; taker.y = 50 + (kick.runAngle || 0);
    taker.tx = 83.5; taker.ty = 50 + (kick.runAngle || 0);
    taker.hasBall = true;
    pitchEngine.ball.x = 89.5; pitchEngine.ball.y = 50; pitchEngine.ball.z = 0; pitchEngine.ball.fire = false;
    pitchEngine.trail = [];

    const roundTitle = kick.round > 5 ? `SERİ PENALTI (${kick.round}. Tur)` : `${kick.round}. PENALTI`;
    setBanner(`🎯 ${roundTitle} · ${taker.fullName} (${teamLabel})`, '');
    await animateStep(650 * speedScale, t => {
      interpolatePlayersToTargets(0.24);
      gk.y = 50 + Math.sin(t * Math.PI * 4) * 1.4;
    });

    taker.tx = 88.8; taker.ty = 50;
    await animateStep(380 * speedScale, () => interpolatePlayersToTargets(0.28));

    pitchEl.classList.add('in-slowmo');
    pitchEngine.slowMoOverlay = 0.95;
    taker.hasBall = false;
    if (kick.style === 'power' || kick.style === 'top_corner') pitchEngine.ball.fire = true;

    const targetY = kick.targetY;
    const targetX = kick.isGoal ? 99.4 : (kick.missType === 'post' ? 98.6 : 95.8);
    pitchEngine.keeperDive = { side: 'right', dir: kick.keeperDir, amount: kick.keeperDir === 0 ? 0.25 : 1.0 };
    gk.ty = 50 + kick.keeperDir * 6.4;

    await animateStep(520 * speedScale * 1.22, (t, ease) => {
      interpolatePlayersToTargets(0.32);
      pitchEngine.ball.x = 89.5 + (targetX - 89.5) * ease;
      pitchEngine.ball.y = 50 + (targetY - 50) * ease;
      pitchEngine.ball.z = kick.style === 'panenka'
        ? Math.sin(t * Math.PI) * 1.25
        : kick.style === 'top_corner'
          ? ease * 0.72
          : Math.sin(t * Math.PI) * 0.18;
      pitchEngine.ball.spin += 0.65;
      pitchEngine.trail.push({ x: pitchEngine.ball.x, y: pitchEngine.ball.y, z: pitchEngine.ball.z });
      if (pitchEngine.trail.length > 14) pitchEngine.trail.shift();
    });

    pitchEngine.trail = [];
    pitchEngine.ball.fire = false;

    if (kick.isGoal) {
      if (kick.userKick) { penUser++; homeHistory.push(true); }
      else { penOpp++; awayHistory.push(true); }
      renderPenaltyHudDots(homeHistory, awayHistory, penUser, penOpp);

      pitchEngine.netRippleRight = 2.2;
      pitchEngine.cameraShake = 6.5;
      if (kick.userKick) spawnGoalConfetti(true);
      const styleLabel = kick.style === 'panenka' ? 'PANENKA GOLÜ!' : kick.style === 'top_corner' ? 'DOKSANA ASTI!' : 'PENALTI GOLÜ!';
      setBanner(`🟢 ${styleLabel} ${taker.fullName} (${penUser} - ${penOpp})`, kick.userKick ? 'goal' : 'opp-goal');
      addFeed(kick.userKick
        ? `<div class="feed-item feed-goal">🟢 Penaltı (${kick.round}. Tur): <b>${taker.fullName}</b> (${homeTeamName}) ağları havalandırdı! <b>(${penUser}-${penOpp})</b></div>`
        : `<div class="feed-item feed-opp-goal">🟢 Penaltı (${kick.round}. Tur): <b>${taker.fullName}</b> (${awayTeamName}) gole çevirdi. <b>(${penUser}-${penOpp})</b></div>`);
      await animateStep(720 * speedScale, () => interpolatePlayersToTargets(0.18));
    } else {
      if (kick.userKick) homeHistory.push(false);
      else awayHistory.push(false);
      renderPenaltyHudDots(homeHistory, awayHistory, penUser, penOpp);

      if (kick.missType === 'post') {
        pitchEngine.cameraShake = 6.5;
        setBanner(`🔴 DİREKTEN DÖNDÜ! ${taker.fullName} kaçırdı! (${penUser} - ${penOpp})`, '');
        addFeed(`<div class="feed-item feed-chance">🔴 Penaltı (${kick.round}. Tur): <b>${taker.fullName}</b> (${teamLabel}) direğe nişanladı! <b>(${penUser}-${penOpp})</b></div>`);
      } else {
        setBanner(`🧤 ${gk.fullName} PENALTIYI KURTARDI! (${penUser} - ${penOpp})`, '');
        addFeed(`<div class="feed-item feed-chance">🧤 Penaltı (${kick.round}. Tur): <b>${gk.fullName}</b>, ${taker.fullName}'ın vuruşunu kurtardı! <b>(${penUser}-${penOpp})</b></div>`);
      }
      const rx = pitchEngine.ball.x, ry = pitchEngine.ball.y;
      await animateStep(650 * speedScale, (t, ease) => {
        pitchEngine.ball.x = rx - 11 * ease;
        pitchEngine.ball.y = ry + (ry >= 50 ? 12 : -12) * ease;
        pitchEngine.ball.z = (1 - ease) * 0.35;
      });
    }
    pitchEl.classList.remove('in-slowmo');
  }

  pitchEngine.camera.tx = 50; pitchEngine.camera.ty = 50; pitchEngine.camera.tzoom = 1.0;
  setBanner('');
  return { penUser, penOpp };
}

function addHighlightChip(seq) {
  state.highlights.push(seq);
  pitchEngine.lastReplayData = seq;

  const strip = document.getElementById('highlights-strip');
  if (!strip) return;
  if (state.highlights.length === 1) strip.innerHTML = '';

  const chip = document.createElement('button');
  chip.className = 'highlight-chip' + (seq.userAtk ? '' : ' opp');
  const iconMap = {
    bicycle: '🚲', header: '💥', corner_header: '🚩', volley: '⚡',
    finesse: '🎯', one_on_one: '🔥', chip: '🪄', screamer: '🚀',
    counter: '💨', tiki_taka: '🔄', freekick: '🎯', cutback: '↩️',
    solo_slalom: '🌀', diagonal_switch: '🌐', rebound_attack: '🔥'
  };
  const icon = seq.isGoal
    ? (iconMap[seq.actionType] || '⚽')
    : (seq.outcome === 'def_tackle' || seq.outcome === 'def_block' || seq.outcome === 'line_clearance')
      ? '🛡️'
      : seq.isWoodwork
        ? '💥'
        : seq.outcome === 'close_miss'
          ? '😱'
          : '🧤';
  const shooterName = (seq.userAtk ? pitchEngine.homePlayers[seq.shooterIdx]?.name : pitchEngine.awayPlayers[seq.shooterIdx]?.name) || 'Pozisyon';
  chip.textContent = `${icon} ${seq.minute}' ${shooterName}`;
  chip.onclick = () => replaySpecificHighlight(seq);
  strip.appendChild(chip);
}

async function replaySpecificHighlight(seq) {
  if (state.matchRunning) return;
  await playPositionSequence(seq, 1.35);
}

// ==================== 45' HALFTIME SUBSTITUTION ENGINE ====================
const halftimeState = {
  open: false,
  initialXI: [],
  initialBench: [],
  workingXI: [],
  workingBench: [],
  slotPositions: [],
  selectedXISlot: null,
  selectedBenchSlot: null,
  subsLog: [],
  subbedInXISlots: new Set(),
  subbedOutBenchSlots: new Set(),
  countdownInterval: null,
  resolvePromise: null
};

function resolveFullPlayerObj(entry, fallbackPos = 'CM', idx = 0) {
  if (!entry) return null;
  if (entry.id && Array.isArray(PLAYERS)) {
    const found = PLAYERS.find(x => x.id === entry.id);
    if (found) return found;
  }
  const norm = normalizeSquadEntry(entry, fallbackPos, idx);
  return {
    id: norm.id || `tmp-${idx}-${norm.n}`,
    name: norm.n,
    baseName: norm.n,
    pos: norm.p,
    rating: norm.rating || 78,
    rarity: norm.rarity || 'gold',
    club: norm.club || '',
    nation: norm.nation || '',
    league: norm.league || ''
  };
}

function renderHalftimeModalUI() {
  const xiEl = document.getElementById('ht-xi-list');
  const benchEl = document.getElementById('ht-bench-list');
  const counterEl = document.getElementById('ht-sub-counter');
  const logEl = document.getElementById('ht-sub-log');
  const pwrEl = document.getElementById('ht-xi-power-lbl');

  if (counterEl) counterEl.textContent = `Değişiklik: ${halftimeState.subsLog.length} / 5`;

  const avgXiOvr = halftimeState.workingXI.length
    ? Math.round(halftimeState.workingXI.reduce((s, p) => s + (p?.rating || 76), 0) / halftimeState.workingXI.length)
    : 0;
  if (pwrEl) pwrEl.textContent = `İlk 11 Ort: ${avgXiOvr} OVR`;

  if (xiEl) {
    xiEl.innerHTML = halftimeState.workingXI.map((p, idx) => {
      const slotPos = halftimeState.slotPositions[idx] || p?.pos || 'CM';
      const cleanName = cleanPlayerDisplayName(p?.baseName || p?.name);
      const isSel = halftimeState.selectedXISlot === idx;
      const isSubIn = halftimeState.subbedInXISlots.has(idx);
      const meta = (p?.club === 'ICON' || p?.club === 'Hero') ? (p?.nation || '') : (p?.club || p?.nation || '');
      return `
        <div class="ht-player-tile ${isSel ? 'selected' : ''} ${isSubIn ? 'subbed-in' : ''}" data-xi-idx="${idx}">
          <span class="ht-pos-pill">${slotPos}</span>
          <span class="o1-font" style="font-weight:800; color:var(--stadium-gold); font-size:0.9rem;">${p?.rating || 76}</span>
          <div style="min-width:0; flex:1;">
            <div style="font-weight:800; font-size:0.78rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${cleanName}</div>
            <div style="font-size:0.64rem; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${isSubIn ? '🟢 Oyuna Girdi' : meta}</div>
          </div>
        </div>
      `;
    }).join('');
    xiEl.querySelectorAll('.ht-player-tile').forEach(tile => {
      tile.onclick = () => handleHalftimeTileClick('xi', Number(tile.dataset.xiIdx));
    });
  }

  if (benchEl) {
    benchEl.innerHTML = halftimeState.workingBench.map((p, idx) => {
      const cleanName = cleanPlayerDisplayName(p?.baseName || p?.name);
      const isSel = halftimeState.selectedBenchSlot === idx;
      const wasUsed = halftimeState.subbedOutBenchSlots.has(idx);
      const posText = idx === 0 ? 'GK · 1.YDK' : (p?.pos || 'YDK');
      const meta = (p?.club === 'ICON' || p?.club === 'Hero') ? (p?.nation || '') : (p?.club || p?.nation || '');
      return `
        <div class="ht-player-tile ${isSel ? 'selected' : ''}" style="${wasUsed ? 'opacity:0.48;' : ''}" data-bench-idx="${idx}">
          <span class="ht-pos-pill">${posText}</span>
          <span class="o1-font" style="font-weight:800; color:var(--sky-line); font-size:0.9rem;">${p?.rating || 76}</span>
          <div style="min-width:0; flex:1;">
            <div style="font-weight:800; font-size:0.78rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${cleanName}</div>
            <div style="font-size:0.64rem; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${wasUsed ? '🔴 Oyundan Çıktı' : meta}</div>
          </div>
        </div>
      `;
    }).join('');
    benchEl.querySelectorAll('.ht-player-tile').forEach(tile => {
      tile.onclick = () => handleHalftimeTileClick('bench', Number(tile.dataset.benchIdx));
    });
  }

  if (logEl) {
    logEl.innerHTML = halftimeState.subsLog.length
      ? halftimeState.subsLog.map(s => `<span style="padding:3px 8px; border-radius:5px; background:rgba(34,197,94,0.14); border:1px solid rgba(34,197,94,0.4);">🔄 🟢 <b>${s.inName}</b> ⇄ 🔴 ${s.outName}</span>`).join('')
      : `<span style="color:var(--text-muted);">Henüz değişiklik yapılmadı. İstersen doğrudan ikinci yarıya başlayabilirsin.</span>`;
  }
}

function attemptHalftimeSwap(xiIdx, benchIdx) {
  if (halftimeState.subsLog.length >= 5) {
    showTopWarning('Devre arasında en fazla 5 oyuncu değişikliği yapabilirsiniz!');
    halftimeState.selectedXISlot = null;
    halftimeState.selectedBenchSlot = null;
    renderHalftimeModalUI();
    return;
  }
  if (halftimeState.subbedOutBenchSlots.has(benchIdx)) {
    showTopWarning('Oyundan çıkan bir futbolcu tekrar oyuna giremez! Geri almak için "Değişiklikleri Geri Al" butonunu kullanın.');
    halftimeState.selectedBenchSlot = null;
    renderHalftimeModalUI();
    return;
  }
  if (halftimeState.subbedInXISlots.has(xiIdx)) {
    showTopWarning('Yeni oyuna aldığınız futbolcuyu değiştirmek için "Değişiklikleri Geri Al" butonunu kullanabilirsiniz.');
    halftimeState.selectedXISlot = null;
    renderHalftimeModalUI();
    return;
  }

  const outP = halftimeState.workingXI[xiIdx];
  const inP = halftimeState.workingBench[benchIdx];
  if (!outP || !inP) return;

  const slotPos = halftimeState.slotPositions[xiIdx] || outP.pos;
  const isSlotGk = slotPos === 'GK' || xiIdx === 0 || outP.pos === 'GK';
  const isBenchGk = inP.pos === 'GK' || benchIdx === 0;

  if (isSlotGk !== isBenchGk) {
    showTopWarning('Kaleci mevkisi yalnızca 1. sıradaki Yedek Kaleci (GK) ile değiştirilebilir!');
    halftimeState.selectedXISlot = null;
    halftimeState.selectedBenchSlot = null;
    renderHalftimeModalUI();
    return;
  }

  if (!isSlotGk && !canPlayerPlayInSlot(inP, slotPos)) {
    showTopWarning(getPositionMismatchMessage(inP, slotPos));
    halftimeState.selectedXISlot = null;
    halftimeState.selectedBenchSlot = null;
    renderHalftimeModalUI();
    return;
  }

  halftimeState.workingXI[xiIdx] = inP;
  halftimeState.workingBench[benchIdx] = outP;
  halftimeState.subbedInXISlots.add(xiIdx);
  halftimeState.subbedOutBenchSlots.add(benchIdx);
  halftimeState.subsLog.push({
    slotIdx: xiIdx,
    benchIdx,
    pos: slotPos,
    inName: cleanPlayerDisplayName(inP.baseName || inP.name),
    outName: cleanPlayerDisplayName(outP.baseName || outP.name)
  });
  halftimeState.selectedXISlot = null;
  halftimeState.selectedBenchSlot = null;
  renderHalftimeModalUI();
}

function handleHalftimeTileClick(zone, idx) {
  if (!halftimeState.open) return;
  if (zone === 'xi') {
    halftimeState.selectedXISlot = halftimeState.selectedXISlot === idx ? null : idx;
    if (halftimeState.selectedXISlot !== null && halftimeState.selectedBenchSlot !== null) {
      attemptHalftimeSwap(halftimeState.selectedXISlot, halftimeState.selectedBenchSlot);
      return;
    }
  } else {
    halftimeState.selectedBenchSlot = halftimeState.selectedBenchSlot === idx ? null : idx;
    if (halftimeState.selectedXISlot !== null && halftimeState.selectedBenchSlot !== null) {
      attemptHalftimeSwap(halftimeState.selectedXISlot, halftimeState.selectedBenchSlot);
      return;
    }
  }
  renderHalftimeModalUI();
}

function resetHalftimeSubs() {
  if (!halftimeState.open) return;
  halftimeState.workingXI = [...halftimeState.initialXI];
  halftimeState.workingBench = [...halftimeState.initialBench];
  halftimeState.selectedXISlot = null;
  halftimeState.selectedBenchSlot = null;
  halftimeState.subsLog = [];
  halftimeState.subbedInXISlots = new Set();
  halftimeState.subbedOutBenchSlots = new Set();
  renderHalftimeModalUI();
}

function confirmHalftimeSubs() {
  if (!halftimeState.open) return;
  halftimeState.open = false;
  if (halftimeState.countdownInterval) {
    clearInterval(halftimeState.countdownInterval);
    halftimeState.countdownInterval = null;
  }
  const timerEl = document.getElementById('ht-sub-timer');
  if (timerEl) timerEl.textContent = '';
  document.getElementById('halftime-sub-modal')?.classList.remove('open');

  const cb = halftimeState.resolvePromise;
  halftimeState.resolvePromise = null;
  if (cb) {
    cb({
      xi: [...halftimeState.workingXI],
      bench: [...halftimeState.workingBench],
      subsLog: [...halftimeState.subsLog]
    });
  }
}

function openHalftimeSubModal(xiSource, benchSource, slotPositions, countdownSeconds = 0) {
  return new Promise(resolve => {
    const resolvedXI = xiSource.map((p, i) => resolveFullPlayerObj(p, slotPositions[i] || 'CM', i));
    const resolvedBench = benchSource.map((p, i) => resolveFullPlayerObj(p, i === 0 ? 'GK' : 'CM', i));

    halftimeState.open = true;
    halftimeState.initialXI = [...resolvedXI];
    halftimeState.initialBench = [...resolvedBench];
    halftimeState.workingXI = [...resolvedXI];
    halftimeState.workingBench = [...resolvedBench];
    halftimeState.slotPositions = [...slotPositions];
    halftimeState.selectedXISlot = null;
    halftimeState.selectedBenchSlot = null;
    halftimeState.subsLog = [];
    halftimeState.subbedInXISlots = new Set();
    halftimeState.subbedOutBenchSlots = new Set();
    halftimeState.resolvePromise = resolve;

    if (halftimeState.countdownInterval) clearInterval(halftimeState.countdownInterval);
    const timerEl = document.getElementById('ht-sub-timer');
    if (countdownSeconds > 0 && timerEl) {
      let rem = countdownSeconds;
      timerEl.textContent = `⏱️ Otomatik Başlama: ${rem} sn`;
      halftimeState.countdownInterval = setInterval(() => {
        rem--;
        if (rem <= 0) {
          confirmHalftimeSubs();
        } else if (timerEl) {
          timerEl.textContent = `⏱️ Otomatik Başlama: ${rem} sn`;
        }
      }, 1000);
    } else if (timerEl) {
      timerEl.textContent = '';
    }

    renderHalftimeModalUI();
    document.getElementById('halftime-sub-modal')?.classList.add('open');
  });
}

// ==================== TOURNAMENT FLOW & TWO-HALF + EXTRA TIME + PENALTY TIMELINE BUILDERS ====================
function goToTournament() {
  // In Online Mode: players MUST NOT enter the match screen on their own!
  // They send their completed squad + bench and return to the Online Room screen to wait for the Host!
  if (state.isOnlineMatch) {
    finishOnlineDraftAndReturnToRoom();
    return;
  }

  state.currentRound = 0;
  state.wins = 0;
  state.roundResults = ["active", "pending", "pending", "pending"];
  state.highlights = [];
  if (!state.tournamentOpponents.length) {
    state.tournamentOpponents = OPPONENT_POOLS.map((pool, i) => ({
      round: `${i + 1}. Maç`, ...pool[Math.floor(Math.random() * pool.length)]
    }));
  }
  document.getElementById('online-match-panel').style.display = 'none';
  document.getElementById('bracket-row').style.display = 'grid';
  document.getElementById('tournament-main-title').textContent = 'Eleme Turnuvası';
  document.getElementById('tournament-main-sub').textContent = "45. dakikada devre arası oyuncu değişikliği, beraberlikte uzatmalar ve seri penaltılar.";
  document.getElementById('match-arena').style.display = 'block';
  document.getElementById('tournament-end-box').style.display = 'none';
  showScreen('screen-tournament');
  setupRoundUI();
}

function getOpponentForRound(roundIdx) {
  if (roundIdx < state.tournamentOpponents.length) return state.tournamentOpponents[roundIdx];
  const extra = roundIdx - 3;
  return {
    round: `${roundIdx + 1}. Maç`,
    name: `Efsaneler Karması ${extra}`,
    rating: Math.min(95, 92 + extra),
    chem: 33,
    lineup: [
      {n:"Yashin",p:"GK"}, {n:"Roberto Carlos",p:"LB"}, {n:"Maldini",p:"CB"}, {n:"Ramos",p:"CB"}, {n:"Cafu",p:"RB"},
      {n:"Matthäus",p:"CDM"}, {n:"Zidane",p:"CM"}, {n:"Maradona",p:"CAM"},
      {n:"Ronaldinho",p:"LW"}, {n:"Ronaldo Nazário",p:"ST"}, {n:"Pelé",p:"RW"}
    ]
  };
}

function setupRoundUI(customOpp = null, customLabel = null, customHomeTeam = null) {
  const bracket = document.getElementById('bracket-row');
  if (!state.isOnlineMatch && bracket) {
    bracket.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const opp = getOpponentForRound(i);
      const status = state.roundResults[i];
      const statusText = status === "active" ? "Sıradaki Maç" : status === "won" ? "✅ Galibiyet" : status === "lost" ? "❌ Elendi" : "Bekliyor";
      bracket.innerHTML += `
        <div class="round-card ${status}">
          <div style="font-size:0.74rem; color:var(--text-muted);">${opp.round}</div>
          <h3 style="margin:5px 0; font-size:1.02rem;">${opp.name}</h3>
          <div style="font-size:0.78rem; color:var(--stadium-gold);">${opp.rating} OVR · ${opp.chem}/33 Kimya</div>
          <div style="margin-top:6px; font-weight:700; font-size:0.8rem;">${statusText}</div>
        </div>
      `;
    }
  }

  const calcStats = calculateSquadStats();
  const homeName = customHomeTeam ? customHomeTeam.name : getMyTeamName();
  const homeRating = customHomeTeam ? customHomeTeam.rating : calcStats.squadRating;
  const homeChem = customHomeTeam ? customHomeTeam.chem : calcStats.totalChem;
  const opp = customOpp || getOpponentForRound(state.currentRound);

  document.getElementById('user-team-name-hud').textContent = homeName;
  document.getElementById('user-team-meta').textContent = `${homeRating} OVR · ${homeChem}/33 Kimya`;
  document.getElementById('match-round-label').textContent = customLabel || `${opp.round.toUpperCase()} · ${opp.name.toUpperCase()}`;
  document.getElementById('match-clock').textContent = "00'";
  document.getElementById('score-display').textContent = "0 - 0";
  const penSub = document.getElementById('pen-score-sub');
  if (penSub) { penSub.style.display = 'none'; penSub.textContent = ''; }
  const penStrip = document.getElementById('penalty-hud-strip');
  if (penStrip) penStrip.style.display = 'none';
  document.getElementById('stat-shots').textContent = "0 - 0";
  document.getElementById('stat-sot').textContent = "0 - 0";
  document.getElementById('stat-poss').textContent = "50% - 50%";
  document.getElementById('opp-name').textContent = opp.name;
  document.getElementById('opp-meta').textContent = `${opp.rating} OVR · ${opp.chem}/33 Kimya`;
  document.getElementById('match-feed').innerHTML = `<div class="feed-item">${state.isOnlineMatch ? 'Canlı senkronize maç yayını başlıyor...' : 'Hakem sahada; pozisyonları izlemek için "Maçı Oyna" butonuna basın.'}</div>`;
  document.getElementById('highlights-strip').innerHTML = `<span style="font-size:0.74rem; color:#64748b;">Maç başladığında goller ve kritik pozisyonlar burada birikecek...</span>`;
  const playBtn = document.getElementById('btn-play-match');
  if (playBtn) {
    playBtn.style.display = state.isOnlineMatch ? 'none' : 'inline-block';
    playBtn.disabled = false;
  }
  state.highlights = [];
  buildPitchSquads(opp, customHomeTeam ? customHomeTeam.lineup : null, customHomeTeam ? customHomeTeam.formationSlots : null);
}

function finishTournament(reasonText) {
  document.getElementById('match-arena').style.display = 'none';
  const endBox = document.getElementById('tournament-end-box');
  document.getElementById('end-title').textContent = state.wins >= 4 ? `🏆 ${getMyTeamName()} Şampiyon!` : "Mağlubiyet — Turnuva Bitti";
  document.getElementById('end-summary').textContent = `${reasonText} Toplam Galibiyet: ${state.wins}.`;
  endBox.style.display = 'block';
}

// 15 Distinct Non-Repeating Tactical Attack & Finish Patterns
const TACTICAL_PATTERNS = [
  { actionType: 'header', label: 'Çizgiye İniş & Kafa Vuruşu', iRoles: ['CM','LB','RB'], pRoles: ['LW','LM','RW','RM','LB','RB'], sRoles: ['ST','CF'], baseRecvX: 83, baseShotX: 88.5, wingSpread: 31 },
  { actionType: 'one_on_one', label: 'Ara Pası & Kaleciyle Bire Bir', iRoles: ['CDM','CB','CM'], pRoles: ['CAM','CM'], sRoles: ['ST','CF','LW','RW'], baseRecvX: 64, baseShotX: 84.5, wingSpread: 10 },
  { actionType: 'finesse', label: 'İçe Kat Edip Falsolu Plase', iRoles: ['CM','CAM'], pRoles: ['RW','LW','RM','LM'], sRoles: ['RW','LW','CAM'], baseRecvX: 72, baseShotX: 79.5, wingSpread: 26 },
  { actionType: 'volley', label: 'Havadan Pas & Gelişine Vole', iRoles: ['CDM','CM'], pRoles: ['CAM','CM','RW','LW'], sRoles: ['ST','CF','CAM','CM'], baseRecvX: 68, baseShotX: 82.5, wingSpread: 18 },
  { actionType: 'counter', label: 'Hızlı Kontra Atak', iRoles: ['CB','CDM','LB','RB'], pRoles: ['CM','CAM','LW','RW'], sRoles: ['ST','LW','RW','CF'], baseRecvX: 62, baseShotX: 86, wingSpread: 16 },
  { actionType: 'screamer', label: 'Paslaşma & Uzaktan Füze', iRoles: ['CDM','LB','RB'], pRoles: ['CM','CDM'], sRoles: ['CAM','CM','RW','LW'], baseRecvX: 63, baseShotX: 73.5, wingSpread: 14 },
  { actionType: 'tiki_taka', label: 'Üçgen Paslaşma & Verkaç', iRoles: ['CDM','CM'], pRoles: ['CAM','ST','CF'], sRoles: ['ST','CAM','CF','LW','RW'], baseRecvX: 74, baseShotX: 86.5, wingSpread: 11 },
  { actionType: 'corner_header', label: 'Korner Organizasyonu & Kafa', iRoles: ['CM'], pRoles: ['CAM','RW','LW','CM'], sRoles: ['CB','ST','CF'], baseRecvX: 98, baseShotX: 89, wingSpread: 44 },
  { actionType: 'bicycle', label: 'Kanat Ortası & Rövaşata', iRoles: ['CM','RB','LB'], pRoles: ['RW','RM','LW','LM'], sRoles: ['ST','CF','LW','RW'], baseRecvX: 82, baseShotX: 86, wingSpread: 30 },
  { actionType: 'chip', label: 'Bire Birde Aşırtma Vuruşu', iRoles: ['CDM','CM'], pRoles: ['CAM','CM'], sRoles: ['ST','CF','CAM','LW','RW'], baseRecvX: 66, baseShotX: 83.5, wingSpread: 9 },
  { actionType: 'freekick', label: 'Tehlikeli Serbest Vuruş', iRoles: ['CM'], pRoles: ['CAM','CM'], sRoles: ['CAM','RW','LW','CM','ST'], baseRecvX: 74, baseShotX: 74.5, wingSpread: 14 },
  { actionType: 'cutback', label: 'Son Çizgiden Geri Çevrilen Top', iRoles: ['CM','LB','RB'], pRoles: ['LW','RW','LM','RM','LB','RB'], sRoles: ['CAM','CM','ST','CF'], baseRecvX: 91, baseShotX: 83.5, wingSpread: 33 },
  { actionType: 'solo_slalom', label: 'Çalımlarla Ceza Sahasına Slalom', iRoles: ['CM','CAM'], pRoles: ['LW','RW','CAM','ST'], sRoles: ['LW','RW','CAM','ST','CF'], baseRecvX: 66, baseShotX: 85.5, wingSpread: 20 },
  { actionType: 'diagonal_switch', label: 'Ters Kanada Diyagonal Uzun Pas', iRoles: ['CDM','CB','CM'], pRoles: ['RW','LW','RM','LM'], sRoles: ['ST','CF','RW','LW','CAM'], baseRecvX: 77, baseShotX: 84.5, wingSpread: 34 },
  { actionType: 'rebound_attack', label: 'Ön Alan Presi & Tehlikeli Şut', iRoles: ['CDM','CM'], pRoles: ['ST','CAM','LW','RW','CM'], sRoles: ['ST','CAM','CF','LW','RW'], baseRecvX: 75, baseShotX: 81.5, wingSpread: 15 }
];

function generateHalfPhaseTicks(startMin, endMin, homePower, awayPower, hPlayers, aPlayers, tracker, chanceRateBoost = 0, rng = Math.random) {
  const diff = homePower - awayPower;
  const phaseTicks = [];
  let lastNoteKind = -1;

  const pickFreshPattern = mustAvoidGoals => {
    let pool = TACTICAL_PATTERNS.filter(p => !tracker.recentActions.slice(-5).includes(p.actionType));
    if (mustAvoidGoals) {
      const nonRepGoal = pool.filter(p => !tracker.recentGoalTypes.slice(-3).includes(p.actionType));
      if (nonRepGoal.length) pool = nonRepGoal;
    }
    if (!pool.length) pool = TACTICAL_PATTERNS;
    return pool[Math.floor(rng() * pool.length)];
  };

  for (let minute = startMin; minute <= endMin; minute += 3) {
    const userAtk = rng() < Math.max(0.32, Math.min(0.68, 0.51 + diff * 0.017));
    // Higher attacking chance rate (~38% per tick -> 11-12 varied positions per match!)
    const isKeyChance = rng() < ((userAtk ? 0.39 : 0.35) + chanceRateBoost);

    if (isKeyChance) {
      const goalChance = Math.max(0.11, Math.min(0.35, (userAtk ? 0.20 : 0.17) + diff * 0.010));
      const isGoal = rng() < goalChance;
      const pat = pickFreshPattern(isGoal);
      tracker.recentActions.push(pat.actionType);
      if (isGoal) tracker.recentGoalTypes.push(pat.actionType);

      const atkSquad = userAtk ? hPlayers : aPlayers;
      const defSquad = userAtk ? aPlayers : hPlayers;

      const passerIdx = pickRoleIndex(atkSquad, pat.pRoles, 6, rng);
      const shooterIdx = (pat.actionType === 'solo_slalom' || (pat.actionType === 'finesse' && rng() < 0.60) || (pat.actionType === 'rebound_attack' && rng() < 0.50))
        ? passerIdx
        : pickRoleIndex(atkSquad, pat.sRoles, 9, rng, pat.actionType === 'freekick' ? -1 : passerIdx);
      const initiatorIdx = pickRoleIndex(atkSquad, pat.iRoles, 5, rng, passerIdx);
      const defenderIdx = pickRoleIndex(defSquad, ['CB','CDM','LB','RB'], 2, rng);

      let outcome = 'goal';
      let isWoodwork = false;
      let shotTaken = true;
      let onTarget = true;

      if (!isGoal) {
        const missRoll = rng();
        if (pat.actionType !== 'freekick' && pat.actionType !== 'corner_header' && missRoll < 0.18) {
          outcome = 'def_tackle';
          shotTaken = false;
          onTarget = false;
        } else if (missRoll < 0.32) {
          outcome = 'def_block';
          shotTaken = true;
          onTarget = false;
        } else if (missRoll < 0.42 && pat.actionType !== 'screamer') {
          outcome = 'line_clearance';
          shotTaken = true;
          onTarget = true;
        } else if (missRoll < 0.55) {
          outcome = 'woodwork';
          isWoodwork = true;
          shotTaken = true;
          onTarget = false;
        } else if (missRoll < 0.69) {
          outcome = 'close_miss';
          shotTaken = true;
          onTarget = false;
        } else if ((pat.actionType === 'one_on_one' || pat.actionType === 'chip' || pat.actionType === 'cutback') && missRoll < 0.86) {
          outcome = 'save_smother';
          shotTaken = true;
          onTarget = true;
        } else {
          outcome = 'save_corner';
          shotTaken = true;
          onTarget = true;
        }
      }

      if (isGoal) { if (userAtk) tracker.homeGoals++; else tracker.awayGoals++; }

      const flank = rng() < 0.5 ? -1 : 1;
      const recvX = Math.max(54, Math.min(98, pat.baseRecvX + (rng() - 0.5) * 5));
      const recvY = Math.max(6, Math.min(94, 50 + flank * pat.wingSpread + (rng() - 0.5) * 7));
      const shotX = Math.max(69, Math.min(92, pat.baseShotX + (rng() - 0.5) * 4));
      const shotY = pat.actionType === 'finesse'
        ? Math.max(24, Math.min(76, 50 + flank * 16 + (rng() - 0.5) * 5))
        : Math.max(30, Math.min(70, 50 + (rng() - 0.5) * 18));

      const farCornerY = flank < 0 ? (53.5 + rng() * 3.2) : (43.3 + rng() * 3.2);
      const goalY = isWoodwork
        ? (rng() < 0.5 ? 40.2 : 59.8)
        : outcome === 'close_miss'
          ? (rng() < 0.5 ? 38.4 : 61.6)
          : (pat.actionType === 'finesse' ? farCornerY : (43.5 + rng() * 13));

      phaseTicks.push({
        type: 'chance',
        actionType: pat.actionType,
        outcome,
        minute, userAtk, isGoal, isWoodwork, shotTaken, onTarget,
        flank, goalY,
        patternLabel: pat.label,
        initiatorIdx, passerIdx, shooterIdx, defenderIdx,
        recvX, recvY, shotX, shotY
      });
    } else {
      let noteKind = -1;
      if (rng() < 0.28) {
        noteKind = Math.floor(rng() * 8);
        if (noteKind === lastNoteKind) noteKind = (noteKind + 3) % 8;
        lastNoteKind = noteKind;
      }
      phaseTicks.push({
        type: 'mid',
        minute, userAtk,
        bx: userAtk ? 47 + rng() * 25 : 28 + rng() * 25,
        by: 16 + rng() * 68,
        noteKind
      });
    }
  }
  return phaseTicks;
}

function buildFirstHalfTimeline(homePower, awayPower, homeSquad = null, awaySquad = null, rng = Math.random) {
  const diff = homePower - awayPower;
  const userPoss = Math.max(38, Math.min(64, Math.round(50 + diff * 1.35)));
  const oppPoss = 100 - userPoss;
  const hPlayers = homeSquad || pitchEngine.homePlayers;
  const aPlayers = awaySquad || pitchEngine.awayPlayers;

  const tracker = { homeGoals: 0, awayGoals: 0, recentActions: [], recentGoalTypes: [] };
  const ticks = generateHalfPhaseTicks(3, 45, homePower, awayPower, hPlayers, aPlayers, tracker, 0, rng);

  return {
    userPoss, oppPoss,
    ticks,
    htHomeGoals: tracker.homeGoals,
    htAwayGoals: tracker.awayGoals,
    recentActions: tracker.recentActions,
    recentGoalTypes: tracker.recentGoalTypes
  };
}

function buildSecondHalfTimeline(homePower, awayPower, homeSquad, awaySquad, firstHalfState, rng = Math.random) {
  const diff = homePower - awayPower;
  const userPoss = Math.max(38, Math.min(64, Math.round(50 + diff * 1.35)));
  const oppPoss = 100 - userPoss;
  const hPlayers = homeSquad || pitchEngine.homePlayers;
  const aPlayers = awaySquad || pitchEngine.awayPlayers;

  const tracker = {
    homeGoals: firstHalfState.htHomeGoals || 0,
    awayGoals: firstHalfState.htAwayGoals || 0,
    recentActions: [...(firstHalfState.recentActions || [])],
    recentGoalTypes: [...(firstHalfState.recentGoalTypes || [])]
  };

  // 2nd Half Regulation (48' - 90')
  const ticks = generateHalfPhaseTicks(48, 90, homePower, awayPower, hPlayers, aPlayers, tracker, 0.02, rng);
  const regHomeGoals = tracker.homeGoals;
  const regAwayGoals = tracker.awayGoals;

  // Extra Time (93' - 120') when tied at 90'!
  let wentToET = false;
  let extraTimeTicks = [];
  if (tracker.homeGoals === tracker.awayGoals) {
    wentToET = true;
    extraTimeTicks = generateHalfPhaseTicks(93, 120, homePower, awayPower, hPlayers, aPlayers, tracker, 0.04, rng);
  }

  // ABAB + Sudden Death Penalty Shootout when still tied after 120'!
  let penaltyShootout = null;
  if (wentToET && tracker.homeGoals === tracker.awayGoals) {
    const orderRoles = ['ST','CF','CAM','RW','LW','CM','RM','LM','CDM','RB','LB','CB'];
    const buildOrder = squad => {
      const nonGk = squad.filter(p => !p.isGk);
      const gk = squad.filter(p => p.isGk);
      const sorted = [...nonGk].sort((a, b) => {
        const ia = orderRoles.indexOf(a.pos), ib = orderRoles.indexOf(b.pos);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      return [...sorted, ...gk].map(p => p.idx);
    };
    const hOrder = buildOrder(hPlayers);
    const aOrder = buildOrder(aPlayers);

    const kicks = [];
    let penHome = 0, penAway = 0, takenHome = 0, takenAway = 0;
    const pHomeConv = Math.max(0.60, Math.min(0.84, 0.74 + diff * 0.008));
    const pAwayConv = Math.max(0.58, Math.min(0.82, 0.72 - diff * 0.006));
    const styles = ['top_corner', 'low_corner', 'power', 'panenka'];

    const makeKick = (round, userKick, takerIdx, convProb, forceResult = null) => {
      const isGoal = forceResult !== null ? forceResult : (rng() < convProb);
      const style = isGoal && rng() < 0.16 ? 'panenka' : styles[Math.floor(rng() * 3)];
      const side = style === 'panenka' ? 0 : (rng() < 0.5 ? -1 : 1);
      const missType = !isGoal ? (rng() < 0.74 ? 'save' : 'post') : null;
      const targetY = style === 'panenka'
        ? 50 + (rng() - 0.5) * 2.5
        : missType === 'post'
          ? (side < 0 ? 40.1 : 59.9)
          : (side < 0 ? 43.4 + rng() * 2.2 : 54.4 + rng() * 2.2);
      const keeperDir = (!isGoal && missType === 'save')
        ? (side === 0 ? 0 : side)
        : (side === 0 ? (rng() < 0.5 ? -1 : 1) : (rng() < 0.65 ? -side : side));
      return {
        round, userKick, takerIdx, isGoal, style, missType, targetY, keeperDir,
        runAngle: (rng() - 0.5) * 5
      };
    };

    for (let round = 1; round <= 12; round++) {
      const hk = makeKick(round, true, hOrder[(round - 1) % hOrder.length], pHomeConv);
      kicks.push(hk);
      takenHome++;
      if (hk.isGoal) penHome++;

      if (round <= 5) {
        const remHome = 5 - takenHome, remAway = 5 - takenAway;
        if (penHome > penAway + remAway || penAway > penHome + remHome) break;
      }

      const forceAway = (round === 12 && penHome === penAway) ? !hk.isGoal : null;
      const ak = makeKick(round, false, aOrder[(round - 1) % aOrder.length], pAwayConv, forceAway);
      kicks.push(ak);
      takenAway++;
      if (ak.isGoal) penAway++;

      if (round <= 5) {
        const remHome = 5 - takenHome, remAway = 5 - takenAway;
        if (penHome > penAway + remAway || penAway > penHome + remHome) break;
        if (round === 5 && penHome !== penAway) break;
      } else {
        if (penHome !== penAway) break;
      }
    }

    penaltyShootout = { kicks, penUserGoals: penHome, penOppGoals: penAway };
  }

  const homeWon = tracker.homeGoals > tracker.awayGoals || (Boolean(penaltyShootout) && penaltyShootout.penUserGoals > penaltyShootout.penOppGoals);

  return {
    userPoss, oppPoss,
    ticks,
    wentToET,
    extraTimeTicks,
    penaltyShootout,
    regHomeGoals, regAwayGoals,
    finalHomeGoals: tracker.homeGoals,
    finalAwayGoals: tracker.awayGoals,
    homeWon
  };
}

function getGoalDescriptionsMap() {
  return {
    bicycle: 'muhteşem bir RÖVAŞATA GOLÜYLE',
    header: 'yükselip harika bir KAFA GOLÜYLE',
    corner_header: 'kornerden gelen ortaya net bir KAFA GOLÜYLE',
    volley: 'top yere inmeden GELİŞİNE VOLE GOLÜYLE',
    finesse: 'uzak köşeye falsolu bir PLASE GOLÜYLE',
    one_on_one: 'kaleciyle bire bir pozisyonda soğukkanlı vuruşla',
    chip: 'kalecinin üstünden usta işi bir AŞIRTMA GOLÜYLE',
    screamer: 'ceza sahası dışından UZAKTAN FÜZE GOLÜYLE',
    counter: 'hızlı kontra atak sonunda',
    tiki_taka: 'şık verkaç organizasyonu sonunda',
    freekick: 'barajın üstünden falsolu FRİKİK GOLÜYLE',
    cutback: 'son çizgiden geri çevrilen topa tek vuruşla',
    solo_slalom: 'savunmayı ipe dizen slalom çalımların ardından',
    diagonal_switch: 'ters kanada atılan uzun pas organizasyonuyla',
    rebound_attack: 'ön alan presiyle kazanılan topta sert vuruşla'
  };
}

function buildMidfieldNotes(homeName, awayName) {
  return {
    home: [
      `${homeName} orta sahada kısa paslarla sabırlı şekilde boşluk arıyor.`,
      `${homeName} oyunu kanatlara genişleterek rakip savunmayı açmaya çalışıyor.`,
      `${homeName} ön alanda kurduğu baskıyla ikinci bölge kontrolünü ele aldı.`,
      `${homeName} merkezden üçgen paslarla rakip yarı sahaya yerleşti.`,
      `${homeName} beklerini hücuma çıkararak kanatta sayısal üstünlük kuruyor.`,
      `${homeName} savunma arkasına koşu gösteren hücumcularını yokluyor.`,
      `${homeName} topu hızlı çevirerek rakip orta saha bloğunu yoruyor.`,
      `${homeName} ikili mücadelede topu kazanıp hücum yönünü değiştirdi.`
    ],
    away: [
      `${awayName} savunmadan pasla çıkıp oyunun temposunu dengeliyor.`,
      `${awayName} orta blokta top çevirerek hücum organizasyonu hazırlığında.`,
      `${awayName} kanat değiştirdi, savunma hattı hızla pozisyon alıyor.`,
      `${awayName} kazandığı topla hızlı geçiş hücumu fırsatı kolluyor.`,
      `${awayName} merkez orta sahada pas trafiğini hızlandırdı.`,
      `${awayName} kanat bindirmesiyle ceza sahası çevresinde tehlike arıyor.`,
      `${awayName} kompakt kalarak pas kanallarını kapatıyor ve kontra arıyor.`,
      `${awayName} serbest oyuncusunu bulup üçüncü bölgeye taşındı.`
    ]
  };
}

async function playHalfTickList(tickList, liveTally, homeName, awayName, possPair, addFeed, isExtraTime = false) {
  const clock = document.getElementById('match-clock');
  const phaseLabel = document.getElementById('broadcast-phase-label');
  const goalDescriptions = getGoalDescriptionsMap();
  const midNotes = buildMidfieldNotes(homeName, awayName);

  for (const item of tickList) {
    if (item.minute === 48 && !isExtraTime) {
      addFeed(`<div class="feed-item" style="color:#7dd3fc; font-weight:700;">⏱️ 46' İkinci yarı hakemin düdüğüyle başladı!</div>`);
    }
    if (item.minute === 108 && isExtraTime) {
      addFeed(`<div class="feed-item" style="color:#fde047; font-weight:700;">⏱️ 2. Uzatma Devresi (106' - 120') başladı!</div>`);
    }

    if (clock) clock.textContent = `${item.minute}'`;
    const speedFactor = getSpeedMultiplier();

    if (item.type === 'chance') {
      const atkPlayers = item.userAtk ? pitchEngine.homePlayers : pitchEngine.awayPlayers;
      const defPlayers = item.userAtk ? pitchEngine.awayPlayers : pitchEngine.homePlayers;
      const shooterObj = atkPlayers[item.shooterIdx];
      const passerObj = atkPlayers[item.passerIdx];
      const defenderObj = defPlayers[item.defenderIdx];
      const keeperObj = defPlayers[0];

      const actionDesc = item.actionType === 'freekick'
        ? `${shooterObj?.fullName} tehlikeli bölgeden serbest vuruş kullanıyor!`
        : passerObj && shooterObj && passerObj.idx === shooterObj.idx
          ? `${shooterObj.fullName} topla buluşup doğrudan kaleye yöneldi!`
          : `${passerObj?.fullName || 'Orta Saha'} ➔ ${shooterObj?.fullName || 'Hücumcu'}`;
      addFeed(`<div class="feed-item feed-chance">${item.minute}' ⚡ <b>${item.patternLabel}:</b> ${actionDesc}</div>`);

      await playPositionSequence(item, speedFactor);
      addHighlightChip(item);

      if (item.shotTaken !== false) {
        if (item.userAtk) {
          liveTally.uShots++;
          if (item.isGoal) { liveTally.homeGoals++; liveTally.uSot++; } else if (item.onTarget) liveTally.uSot++;
        } else {
          liveTally.oShots++;
          if (item.isGoal) { liveTally.awayGoals++; liveTally.oSot++; } else if (item.onTarget) liveTally.oSot++;
        }
      }

      if (item.isGoal) {
        const styleWord = goalDescriptions[item.actionType] || 'şık bir vuruşla';
        addFeed(item.userAtk
          ? `<div class="feed-item feed-goal">⚽ ${item.minute}' GOOOOOL! <b>${shooterObj?.fullName}</b> (${homeName}) ${styleWord} ağları sarstı!</div>`
          : `<div class="feed-item feed-opp-goal">❌ ${item.minute}' GOL! <b>${shooterObj?.fullName}</b> (${awayName}) ${styleWord} skoru değiştirdi.</div>`);
      } else if (item.outcome === 'def_tackle') {
        addFeed(`<div class="feed-item">🛡️ ${item.minute}' <b>${defenderObj?.fullName || 'Savunma'}</b> ceza sahasında son anda kayarak kritik bir müdahale yaptı!</div>`);
      } else if (item.outcome === 'def_block') {
        addFeed(`<div class="feed-item">🧱 ${item.minute}' <b>${defenderObj?.fullName || 'Stoper'}</b> şutun önüne yatarak tehlikeyi blokladı!</div>`);
      } else if (item.outcome === 'line_clearance') {
        addFeed(`<div class="feed-item feed-chance">🛡️ ${item.minute}' İNANILMAZ MÜDAHALE! Kaleciyi geçen topu <b>${defenderObj?.fullName || 'Savunma'}</b> tam kale çizgisinden çıkardı!</div>`);
      } else if (item.isWoodwork) {
        addFeed(`<div class="feed-item feed-chance">💥 ${item.minute}' <b>${shooterObj?.fullName}</b> çok sert vurdu, top direkten oyun alanına döndü!</div>`);
      } else if (item.outcome === 'close_miss') {
        addFeed(`<div class="feed-item">😱 ${item.minute}' Tehlikeli atak! <b>${shooterObj?.fullName}</b> vurdu, top direğin hemen yanından auta çıktı.</div>`);
      } else if (item.outcome === 'save_smother') {
        addFeed(`<div class="feed-item">🧤 ${item.minute}' <b>${keeperObj?.fullName || 'Kaleci'}</b> kalesini zamanında terk edip açıyı kapattı ve mutlak golü önledi!</div>`);
      } else {
        addFeed(`<div class="feed-item">🧤 ${item.minute}' <b>${keeperObj?.fullName || 'Kaleci'}</b> harika uzanarak topu parmaklarının ucuyla kornere çeldi!</div>`);
      }

      document.getElementById('score-display').textContent = `${liveTally.homeGoals} - ${liveTally.awayGoals}`;
      document.getElementById('stat-shots').textContent = `${liveTally.uShots} - ${liveTally.oShots}`;
      document.getElementById('stat-sot').textContent = `${liveTally.uSot} - ${liveTally.oSot}`;
      document.getElementById('stat-poss').textContent = `${possPair[0]}% - ${possPair[1]}%`;

      // Readable post-position breathing pause
      await new Promise(r => setTimeout(r, Math.round(360 * speedFactor)));
      continue;
    }

    // Slower, smoother midfield build-up ticks
    if (phaseLabel) phaseLabel.textContent = isExtraTime ? 'UZATMA DEVRESİ MÜCADELESİ' : 'ORTA SAHA ORGANİZASYONU';
    moveTeamTargets(item.bx, item.by, item.userAtk);
    const dur = state.watchMode === 'slow' ? 640 : state.watchMode === 'fast' ? 210 : 420;
    const sx = pitchEngine.ball.x, sy = pitchEngine.ball.y;
    await animateStep(dur, (t, ease) => {
      interpolatePlayersToTargets(0.18);
      pitchEngine.ball.x = sx + (item.bx - sx) * ease;
      pitchEngine.ball.y = sy + (item.by - sy) * ease;
      pitchEngine.ball.z = 0;
      pitchEngine.ball.spin += 0.18;
    });
    if (typeof item.noteKind === 'number' && item.noteKind >= 0) {
      const txt = item.userAtk ? midNotes.home[item.noteKind % midNotes.home.length] : midNotes.away[item.noteKind % midNotes.away.length];
      addFeed(`<div class="feed-item">${item.minute}' ${txt}</div>`);
    }

    document.getElementById('score-display').textContent = `${liveTally.homeGoals} - ${liveTally.awayGoals}`;
    document.getElementById('stat-shots').textContent = `${liveTally.uShots} - ${liveTally.oShots}`;
    document.getElementById('stat-sot').textContent = `${liveTally.uSot} - ${liveTally.oSot}`;
    document.getElementById('stat-poss').textContent = `${possPair[0]}% - ${possPair[1]}%`;
  }
}

// Single-Player Full Match Simulation (1st Half -> 45' Halftime Substitution Screen -> 2nd Half -> Extra Time -> Visual Penalties)
async function simulateMatch() {
  if (state.matchRunning || state.isOnlineMatch) return null;
  state.matchRunning = true;
  state.highlights = [];
  document.getElementById('highlights-strip').innerHTML = '';
  const playBtn = document.getElementById('btn-play-match');
  if (playBtn) playBtn.disabled = true;

  const penSub = document.getElementById('pen-score-sub');
  if (penSub) { penSub.style.display = 'none'; penSub.textContent = ''; }
  const penStrip = document.getElementById('penalty-hud-strip');
  if (penStrip) penStrip.style.display = 'none';

  const matchXI = state.xi.map(p => p ? { ...p } : null);
  const matchBench = state.bench.map(p => p ? { ...p } : null);
  const slotPositions = state.formation ? state.formation.slots.map(s => s.pos) : DEFAULT_POS_COORDS.map(d => d.pos);

  const initialStats = computeStatsForArrays(matchXI, matchBench, state.formation, state.manager);
  const myTeamName = getMyTeamName();
  const opp = getOpponentForRound(state.currentRound);
  buildPitchSquads(opp, matchXI, state.formation?.slots);

  const homePower1H = initialStats.squadRating + initialStats.totalChem * 0.16;
  const oppPower = opp.rating + opp.chem * 0.15;
  const firstHalf = buildFirstHalfTimeline(homePower1H, oppPower, pitchEngine.homePlayers, pitchEngine.awayPlayers);

  const liveTally = { homeGoals: 0, awayGoals: 0, uShots: 0, oShots: 0, uSot: 0, oSot: 0 };
  const feed = document.getElementById('match-feed');
  feed.innerHTML = '';
  const addFeed = html => { feed.insertAdjacentHTML('beforeend', html); feed.scrollTop = feed.scrollHeight; };
  const phaseLabel = document.getElementById('broadcast-phase-label');

  // 1. Play First Half (1' - 45')
  addFeed(`<div class="feed-item" style="color:#86efac; font-weight:700;">⏱️ 1' İlk yarı başladı! Başarılar ${myTeamName}!</div>`);
  await playHalfTickList(firstHalf.ticks, liveTally, myTeamName, opp.name, [firstHalf.userPoss, firstHalf.oppPoss], addFeed, false);

  // 2. 45' Halftime Pause & Substitution Screen!
  document.getElementById('match-clock').textContent = "45' D.A.";
  if (phaseLabel) phaseLabel.textContent = "⏸️ 45' DEVRE ARASI";
  setBanner(`⏸️ 45' İLK YARI SONA ERDİ (${liveTally.homeGoals} - ${liveTally.awayGoals})`, '');
  addFeed(`<div class="feed-item feed-chance">⏸️ <b>45' İlk yarı sona erdi (${liveTally.homeGoals}-${liveTally.awayGoals}).</b> Devre arası oyuncu değişikliği yapabilirsiniz.</div>`);

  const subResult = await openHalftimeSubModal(matchXI, matchBench, slotPositions, 0);
  setBanner('');

  let homePower2H = homePower1H;
  if (subResult && subResult.subsLog.length > 0) {
    applyHomePitchLineup(subResult.xi, state.formation?.slots, true);
    const updatedStats = computeStatsForArrays(subResult.xi, subResult.bench, state.formation, state.manager);
    document.getElementById('user-team-meta').textContent = `${updatedStats.squadRating} OVR · ${updatedStats.totalChem}/33 Kimya`;
    homePower2H = updatedStats.squadRating + updatedStats.totalChem * 0.16 + subResult.subsLog.length * 0.35;
    subResult.subsLog.forEach(s => {
      addFeed(`<div class="feed-item" style="border-left:3px solid #22c55e;">🔄 46' <b>${myTeamName} Değişiklik (${s.pos}):</b> 🟢 ${s.inName} oyuna girdi — 🔴 ${s.outName} kenara geldi.</div>`);
    });
  }

  // 3. Generate & Play Second Half (48' - 90') + Extra Time + Penalties with the updated on-pitch squad!
  const secondHalf = buildSecondHalfTimeline(homePower2H, oppPower, pitchEngine.homePlayers, pitchEngine.awayPlayers, firstHalf);
  await playHalfTickList(secondHalf.ticks, liveTally, myTeamName, opp.name, [secondHalf.userPoss, secondHalf.oppPoss], addFeed, false);

  let wentToET = Boolean(secondHalf.wentToET);
  let wentToPens = false;
  let penUser = 0, penOpp = 0;

  if (wentToET && secondHalf.extraTimeTicks.length) {
    if (penSub) { penSub.style.display = 'block'; penSub.textContent = 'UZATMALAR'; }
    setBanner(`⏱️ 90 DAKİKA ${liveTally.homeGoals} - ${liveTally.awayGoals} BİTTİ! UZATMALARA GEÇİLİYOR!`, '');
    addFeed(`<div class="feed-item feed-chance">⏱️ <b>Normal süre ${liveTally.homeGoals}-${liveTally.awayGoals} eşitlikle sona erdi!</b> 30 dakikalık uzatma devrelerine (91' - 120') geçiliyor...</div>`);
    await new Promise(r => setTimeout(r, Math.round(1150 * getSpeedMultiplier())));
    setBanner('');

    await playHalfTickList(secondHalf.extraTimeTicks, liveTally, myTeamName, opp.name, [secondHalf.userPoss, secondHalf.oppPoss], addFeed, true);
  }

  if (wentToET && secondHalf.penaltyShootout && liveTally.homeGoals === liveTally.awayGoals) {
    wentToPens = true;
    setBanner(`🎯 120 DAKİKA ${liveTally.homeGoals} - ${liveTally.awayGoals} BİTTİ! SERİ PENALTILARA GEÇİLİYOR!`, '');
    addFeed(`<div class="feed-item feed-chance">🎯 <b>120 dakika sonunda da eşitlik bozulmadı (${liveTally.homeGoals}-${liveTally.awayGoals})!</b> Kazananı seri penaltı atışları belirleyecek!</div>`);
    await new Promise(r => setTimeout(r, Math.round(1200 * getSpeedMultiplier())));
    setBanner('');

    const penRes = await playVisualPenaltyShootout(secondHalf.penaltyShootout, addFeed, myTeamName, opp.name);
    penUser = penRes.penUser;
    penOpp = penRes.penOpp;
    document.getElementById('score-display').textContent = `${liveTally.homeGoals} - ${liveTally.awayGoals}`;
    if (penSub) {
      penSub.style.display = 'block';
      penSub.textContent = `PEN: ${penUser} - ${penOpp}`;
    }
  } else if (wentToET && penSub) {
    penSub.style.display = 'block';
    penSub.textContent = "U.S. (120')";
  }

  const userWon = liveTally.homeGoals > liveTally.awayGoals || (wentToPens && penUser > penOpp);
  state.matchRunning = false;
  if (phaseLabel) phaseLabel.textContent = 'MAÇ SONA ERDİ';

  const resultBadgeText = wentToPens
    ? `${liveTally.homeGoals}-${liveTally.awayGoals} (Penaltılar: ${penUser}-${penOpp})`
    : wentToET
      ? `${liveTally.homeGoals}-${liveTally.awayGoals} (Uzatmalarda)`
      : `${liveTally.homeGoals}-${liveTally.awayGoals}`;

  if (userWon) {
    state.wins++;
    if (state.currentRound < 4) state.roundResults[state.currentRound] = 'won';
    state.currentRound++;
    if (state.currentRound < 4) {
      state.roundResults[state.currentRound] = 'active';
      addFeed(`<div class="feed-item feed-goal">✅ Galibiyet (${resultBadgeText})! Sıradaki tura geçiliyor...</div>`);
      setTimeout(() => setupRoundUI(), 2400);
    } else {
      addFeed(`<div class="feed-item feed-goal">🏆 4'TE 4 ŞAMPİYONLUK (${resultBadgeText})!</div>`);
      setTimeout(() => finishTournament(`Tüm rakipleri eleyip kupayı kazandınız!`), 2200);
    }
  } else {
    if (state.currentRound < 4) state.roundResults[state.currentRound] = 'lost';
    const loseNote = wentToPens
      ? `${opp.name} karşısında seri penaltılarda (${penUser}-${penOpp}) elendiniz.`
      : wentToET
        ? `${opp.name} karşısında uzatmalarda (${liveTally.homeGoals}-${liveTally.awayGoals}) elendiniz.`
        : `${opp.name} karşısında (${liveTally.homeGoals}-${liveTally.awayGoals}) elendiniz.`;
    addFeed(`<div class="feed-item feed-opp-goal">❌ ${loseNote}</div>`);
    setTimeout(() => finishTournament(loseNote), 2000);
  }
  return { userGoals: liveTally.homeGoals, oppGoals: liveTally.awayGoals, wentToET, wentToPens, penUser, penOpp, userWon };
}

// ==================== SYNCHRONIZED ONLINE ROOM & MATCH SYSTEM (URL ?room=XXXXXX, REFRESH PERSISTENCE, HOST-ONLY START) ====================
const ONLINE_BROKERS = [
  'wss://broker.emqx.io:8084/mqtt',
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://test.mosquitto.org:8081/mqtt'
];

let onlineWs = null;
let onlineBc = null;
let onlinePingTimer = null;
let onlineRoomCode = '';
let onlineRole = null;       // 'host' | 'guest' | null
let onlinePhase = 'lobby';   // 'lobby' | 'drafting' | 'playing' | 'results'
let onlineSent = false;
let onlineMembers = {};

// Persistent sender identity across page refreshes (F5) within the same tab!
const mySenderId = (() => {
  try {
    const existing = sessionStorage.getItem('o1_sender_id');
    if (existing) return existing;
    const created = 'o1-' + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem('o1_sender_id', created);
    return created;
  } catch {
    return 'o1-' + Math.random().toString(36).slice(2, 10);
  }
})();

// Online match synchronization state
let onlinePlaybackChain = Promise.resolve();
let pendingOnline2HData = {};
let pendingOnline2HResolvers = {};
let hostHalftimeSubmissions = {};
let hostHalftimeWaitResolvers = {};

function updateRoomUrlParam(code) {
  try {
    const url = new URL(window.location.href);
    if (code) {
      url.searchParams.set('room', code);
      window.history.replaceState({ room: code }, 'O1 Draft', `${url.pathname}?${url.searchParams.toString()}`);
    } else {
      url.searchParams.delete('room');
      const qs = url.searchParams.toString();
      window.history.replaceState({}, 'O1 Draft', qs ? `${url.pathname}?${qs}` : url.pathname);
    }
  } catch {}
}

function saveOnlineSessionState() {
  if (!onlineRoomCode) return;
  try {
    const snap = {
      roomCode: onlineRoomCode,
      role: onlineRole,
      phase: onlinePhase,
      onlineSent,
      members: onlineMembers,
      formationName: state.formation?.name || null,
      xiIds: state.xi.map(p => p?.id || null),
      benchIds: state.bench.map(p => p?.id || null),
      resIds: state.reserves.map(p => p?.id || null),
      shownIds: Array.from(state.shownPlayerIds || []),
      managerName: state.manager?.name || null,
      captainId: state.captainId || null
    };
    sessionStorage.setItem('o1_online_session', JSON.stringify(snap));
  } catch {}
}

function clearRoomUrlAndSession() {
  updateRoomUrlParam('');
  try { sessionStorage.removeItem('o1_online_session'); } catch {}
}

function toggleOnlineLobbyViews(inActiveRoom) {
  const setupEl = document.getElementById('online-setup-view');
  const activeEl = document.getElementById('online-active-room-view');
  if (setupEl) setupEl.style.display = inActiveRoom ? 'none' : 'block';
  if (activeEl) activeEl.style.display = inActiveRoom ? 'block' : 'none';
}

function leaveOnlineRoom() {
  if (onlineRoomCode) {
    broadcastRoomMessage({ type: 'member_left' });
  }
  cleanupOnlineConnections();
  clearRoomUrlAndSession();
  onlineRoomCode = '';
  onlineRole = null;
  onlinePhase = 'lobby';
  onlineSent = false;
  onlineMembers = {};
  state.isOnlineMatch = false;
  toggleOnlineLobbyViews(false);
  setOnlineStatus('Odadan ayrıldın. Yeni bir oda kurabilir veya başka bir odaya katılabilirsin.');
}

function setOnlineStatus(message) {
  const el = document.getElementById('online-status');
  if (el) el.innerHTML = message;
}

function getShareableRoomUrl() {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('room', onlineRoomCode);
    return url.toString();
  } catch {
    return `${window.location.origin}${window.location.pathname}?room=${onlineRoomCode}`;
  }
}

function copyRoomLink() {
  if (!onlineRoomCode) return;
  const shareUrl = getShareableRoomUrl();
  navigator.clipboard?.writeText(shareUrl).then(() => {
    setOnlineStatus(`🔗 Oda bağlantısı kopyalandı! Arkadaşların bu linki açarak doğrudan <b>${onlineRoomCode}</b> odasına katılabilir:<br><span style="color:#fde047; font-size:0.78rem; word-break:break-all;">${shareUrl}</span>`);
  }).catch(() => {
    setOnlineStatus(`🔗 Bu oda bağlantısını kopyalayıp arkadaşlarınla paylaş: <b style="color:#fde047;">${shareUrl}</b>`);
  });
}

function copyRoomCode() {
  if (!onlineRoomCode) return;
  navigator.clipboard?.writeText(onlineRoomCode).then(() => {
    setOnlineStatus(`📋 Oda kodu (<b>${onlineRoomCode}</b>) kopyalandı! Arkadaşına gönder.`);
  }).catch(() => {});
}

function mqttEncodeStr(str) {
  const b = new TextEncoder().encode(str);
  const out = new Uint8Array(2 + b.length);
  out[0] = (b.length >> 8) & 0xff; out[1] = b.length & 0xff;
  out.set(b, 2); return out;
}
function mqttEncodeVarLen(len) {
  const out = [];
  do { let d = len % 128; len = Math.floor(len / 128); if (len > 0) d |= 128; out.push(d); } while (len > 0);
  return new Uint8Array(out);
}
function mqttPacket(typeByte, varHeader, payload) {
  const bodyLen = varHeader.length + payload.length;
  const rem = mqttEncodeVarLen(bodyLen);
  const pkt = new Uint8Array(1 + rem.length + bodyLen);
  pkt[0] = typeByte; pkt.set(rem, 1); pkt.set(varHeader, 1 + rem.length); pkt.set(payload, 1 + rem.length + varHeader.length);
  return pkt;
}
function mqttBuildConnect(clientId) {
  return mqttPacket(0x10, new Uint8Array([0, 4, 77, 81, 84, 84, 4, 2, 0, 60]), mqttEncodeStr(clientId + '-' + Math.random().toString(36).slice(2, 5)));
}
function mqttBuildSubscribe(topic) {
  const t = mqttEncodeStr(topic);
  const pl = new Uint8Array(t.length + 1); pl.set(t, 0); pl[t.length] = 0;
  return mqttPacket(0x82, new Uint8Array([0, 1]), pl);
}
function mqttBuildPublish(topic, jsonStr) {
  return mqttPacket(0x30, mqttEncodeStr(topic), new TextEncoder().encode(jsonStr));
}

function cleanupOnlineConnections() {
  if (onlinePingTimer) { clearInterval(onlinePingTimer); onlinePingTimer = null; }
  if (onlineWs) { try { onlineWs.close(); } catch {} onlineWs = null; }
  if (onlineBc) { try { onlineBc.close(); } catch {} onlineBc = null; }
}

function broadcastRoomMessage(payloadObj) {
  const msg = { ...payloadObj, senderId: mySenderId, roomCode: onlineRoomCode };
  const raw = JSON.stringify(msg);
  if (onlineBc) { try { onlineBc.postMessage(msg); } catch {} }
  if (onlineWs && onlineWs.readyState === WebSocket.OPEN && onlineRoomCode) {
    try { onlineWs.send(mqttBuildPublish('o1football/room/' + onlineRoomCode, raw)); } catch {}
  }
}

function serializePlayerForOnline(p, fallbackPos, idx) {
  if (!p) return { id: null, n: `Oyuncu ${idx + 1}`, p: fallbackPos, rating: 75, rarity: 'gold', club: '', nation: '', league: '' };
  return {
    id: p.id,
    n: cleanPlayerDisplayName(p.baseName || p.name),
    p: fallbackPos || p.pos || 'CM',
    rating: p.rating || 76,
    rarity: p.rarity || 'gold',
    club: p.club || '',
    nation: p.nation || '',
    league: p.league || ''
  };
}

function getMyOnlineTeamPayload() {
  const stats = calculateSquadStats();
  const teamName = getMyTeamName();
  const formationSlots = state.formation?.slots || DEFAULT_POS_COORDS.map(d => ({ pos: d.pos, x: d.by, y: 90 - d.bx }));
  const lineup = state.xi.map((p, i) => serializePlayerForOnline(p, formationSlots[i]?.pos || 'CM', i));
  const bench = state.bench.map((p, i) => serializePlayerForOnline(p, i === 0 ? 'GK' : (p?.pos || 'CM'), i));
  return {
    teamName,
    rating: stats.squadRating,
    chem: stats.totalChem,
    lineup,
    bench,
    formationSlots
  };
}

function buildBotBench(botClubName) {
  const gks = PLAYERS.filter(p => !p.isSpecial && p.pos === 'GK' && p.rating >= 74 && p.rating <= 84);
  const outfields = PLAYERS.filter(p => !p.isSpecial && p.pos !== 'GK' && p.rating >= 75 && p.rating <= 85 && p.club !== botClubName);
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];
  const bench = [];
  const gk = gks.length ? pickRand(gks) : PLAYERS.find(p => p.pos === 'GK');
  bench.push(serializePlayerForOnline(gk, 'GK', 0));
  const used = new Set([gk?.id]);
  while (bench.length < 10 && outfields.length > 14) {
    const cand = pickRand(outfields);
    if (cand && !used.has(cand.id)) {
      used.add(cand.id);
      bench.push(serializePlayerForOnline(cand, cand.pos, bench.length));
    }
  }
  return bench;
}

function renderOnlineMembers() {
  const listEl = document.getElementById('online-members-list');
  const countEl = document.getElementById('online-member-count');
  const beginBtn = document.getElementById('btn-begin-online-draft');
  const matchStartBtn = document.getElementById('btn-lobby-start-match');
  const returnDraftBtn = document.getElementById('btn-return-draft');
  const botBtn = document.getElementById('btn-add-bot');
  if (!listEl) return;

  const members = Object.values(onlineMembers);
  if (countEl) countEl.textContent = `${members.length} Oyuncu`;

  const readyCount = members.filter(m => m.ready).length;
  const allReady = members.length >= 2 && readyCount === members.length;

  listEl.innerHTML = members.map(m => {
    let rightStatus = `<span style="font-size:0.8rem; color:#86efac;">● Odada</span>`;
    if (onlinePhase === 'drafting') {
      rightStatus = m.ready
        ? `<span style="font-size:0.8rem; color:#4ade80; font-weight:800;">✅ Kadro Hazır (${m.rating} OVR · ${m.chem}/33)</span>`
        : `<span style="font-size:0.8rem; color:#fde047; font-weight:700;">⏳ Kadro Kuruyor...</span>`;
    } else if (onlinePhase === 'playing') {
      rightStatus = `<span style="font-size:0.8rem; color:#38bdf8; font-weight:800;">🔴 Canlı Maçta</span>`;
    }
    return `
      <div class="online-member-row">
        <div>
          <strong>${m.name}</strong>
          ${m.id === mySenderId ? '<span style="color:#7dd3fc; font-size:0.75rem;"> (Sen)</span>' : ''}
          ${m.isHost ? '<span style="color:#facc15; font-size:0.75rem;"> 👑 Kurucu</span>' : ''}
          ${m.isBot ? '<span style="color:#c084fc; font-size:0.75rem;"> 🤖 Bot</span>' : ''}
        </div>
        <div>${rightStatus}</div>
      </div>
    `;
  }).join('');

  if (botBtn) {
    botBtn.style.display = (onlineRole === 'host' && onlinePhase === 'lobby') ? 'inline-block' : 'none';
  }

  if (returnDraftBtn) {
    returnDraftBtn.style.display = (onlinePhase === 'drafting' && state.formation) ? 'inline-block' : 'none';
  }

  if (onlinePhase === 'lobby') {
    if (beginBtn) {
      beginBtn.style.display = 'inline-block';
      if (onlineRole === 'host') {
        beginBtn.disabled = members.length < 2;
        beginBtn.textContent = members.length >= 2
          ? `🚀 Online Draft'ı Başlat (${members.length} Oyuncu)`
          : "🚀 Online Draft'ı Başlat (En az 2 oyuncu)";
      } else {
        beginBtn.disabled = true;
        beginBtn.textContent = "⏳ Oda Kurucusunun Draft'ı Başlatması Bekleniyor...";
      }
    }
    if (matchStartBtn) matchStartBtn.style.display = 'none';
  } else if (onlinePhase === 'drafting') {
    if (beginBtn) beginBtn.style.display = 'none';
    if (matchStartBtn) {
      matchStartBtn.style.display = 'inline-block';
      if (onlineRole === 'host') {
        matchStartBtn.disabled = !allReady;
        matchStartBtn.textContent = allReady
          ? `⚔️ Online Maçları Başlat (${members.length} Takım)`
          : `⏳ Kadrolar Bekleniyor (${readyCount}/${members.length} Hazır)`;
      } else {
        // Strictly Host-only permission! Guests wait in the room for the Host to start the match.
        matchStartBtn.disabled = true;
        matchStartBtn.textContent = allReady
          ? '⏳ Oda Kurucusunun Maçı Başlatması Bekleniyor...'
          : `⏳ Diğer Oyuncular Bekleniyor (${readyCount}/${members.length} Hazır)`;
      }
    }
  } else {
    if (beginBtn) beginBtn.style.display = 'none';
    if (matchStartBtn) matchStartBtn.style.display = 'none';
  }

  const prog = document.getElementById('draft-online-progress');
  if (prog) {
    prog.textContent = `Hazır Oyuncular: ${readyCount}/${members.length}`;
  }
  updateOnlineReadyPanel();
  saveOnlineSessionState();
}

function updateOnlineReadyPanel() {
  if (!state.isOnlineMatch) return;
  const members = Object.values(onlineMembers);
  const chipsEl = document.getElementById('online-ready-chips');
  if (chipsEl) {
    chipsEl.innerHTML = members.map(m => `
      <span style="padding:5px 10px; border-radius:6px; font-size:0.78rem; font-weight:700;
        background:${m.ready ? 'rgba(34,197,94,0.18)' : 'rgba(255,255,255,0.08)'};
        border:1px solid ${m.ready ? '#22c55e' : 'rgba(255,255,255,0.2)'}; color:#f8fafc;">
        ${m.ready ? '✅' : '⏳'} ${m.name} ${m.ready ? `(${m.rating} OVR)` : '(Kadro Kuruyor)'}
      </span>
    `).join('');
  }
}

function finishOnlineDraftAndReturnToRoom() {
  onlineSent = false;
  sendOnlineTeam();
  showScreen('screen-online');
  const members = Object.values(onlineMembers);
  const readyCount = members.filter(m => m.ready).length;
  const allReady = members.length >= 2 && readyCount === members.length;
  if (onlineRole === 'host') {
    setOnlineStatus(allReady
      ? '✅ Tüm oyuncular kadrosunu tamamladı! <b>"⚔️ Online Maçları Başlat"</b> butonuna basarak herkes için maçı aynı anda başlatabilirsin.'
      : `✅ Kadron hazır! Diğer oyuncuların kadrosunu tamamlaması bekleniyor (${readyCount}/${members.length} hazır)...`);
  } else {
    setOnlineStatus(`✅ Kadron odaya gönderildi! Oda kurucusunun (👑) maçı başlatması bekleniyor (${readyCount}/${members.length} hazır)...`);
  }
}

function handleIncomingOnlineMsg(data) {
  if (!data || typeof data !== 'object' || data.senderId === mySenderId) return;
  if (data.roomCode && onlineRoomCode && data.roomCode !== onlineRoomCode) return;

  if (data.type === 'hello' || data.type === 'hello_ack') {
    const prev = onlineMembers[data.senderId] || {};
    const tp = data.teamPayload || null;
    onlineMembers[data.senderId] = {
      ...prev,
      id: data.senderId,
      name: data.name || prev.name || 'Misafir Takım',
      isHost: Boolean(data.isHost),
      isBot: false,
      ready: tp ? true : Boolean(data.ready || prev.ready),
      rating: tp ? tp.rating : (prev.rating || 0),
      chem: tp ? tp.chem : (prev.chem || 0),
      lineup: tp ? tp.lineup : (prev.lineup || []),
      bench: tp ? tp.bench : (prev.bench || []),
      formationSlots: tp ? tp.formationSlots : (prev.formationSlots || null)
    };
    if (data.type === 'hello') {
      setOnlineStatus(`✅ <b>${onlineMembers[data.senderId].name}</b> odada bağlı!`);
      if (onlineRole === 'host') {
        broadcastRoomMessage({ type: 'roster_sync', members: onlineMembers, phase: onlinePhase });
      } else {
        broadcastRoomMessage({
          type: 'hello_ack',
          name: getMyTeamName(),
          isHost: false,
          ready: onlineSent,
          teamPayload: onlineSent ? getMyOnlineTeamPayload() : null
        });
      }
    }
    renderOnlineMembers();
  }

  if (data.type === 'name_update' && onlineMembers[data.senderId]) {
    onlineMembers[data.senderId].name = data.name || onlineMembers[data.senderId].name;
    renderOnlineMembers();
  }

  if (data.type === 'member_left' && onlineMembers[data.senderId]) {
    const leftName = onlineMembers[data.senderId].name;
    delete onlineMembers[data.senderId];
    setOnlineStatus(`ℹ️ <b>${leftName}</b> odadan ayrıldı.`);
    renderOnlineMembers();
  }

  if (data.type === 'roster_sync' && data.members) {
    if (data.phase && onlinePhase === 'lobby' && data.phase === 'drafting') {
      onlinePhase = 'drafting';
    }
    Object.values(data.members).forEach(m => {
      if (m.id === mySenderId && onlineMembers[mySenderId]) {
        onlineMembers[mySenderId].isHost = Boolean(m.isHost);
      } else {
        onlineMembers[m.id] = { ...(onlineMembers[m.id] || {}), ...m };
      }
    });
    renderOnlineMembers();
  }

  if (data.type === 'begin_draft') {
    onlinePhase = 'drafting';
    if (data.members) {
      Object.values(data.members).forEach(m => {
        onlineMembers[m.id] = { ...m, ready: Boolean(m.isBot) };
      });
    }
    saveOnlineSessionState();
    startDraftCore(true);
  }

  if (data.type === 'team_ready') {
    const prev = onlineMembers[data.senderId] || { id: data.senderId, isHost: false, isBot: false };
    onlineMembers[data.senderId] = {
      ...prev,
      name: data.teamName || prev.name,
      ready: true,
      rating: data.rating,
      chem: data.chem,
      lineup: Array.isArray(data.lineup) ? data.lineup : [],
      bench: Array.isArray(data.bench) ? data.bench : [],
      formationSlots: data.formationSlots || null
    };
    renderOnlineMembers();
  }

  if (data.type === 'sync_watch_mode' && data.mode) {
    applyWatchModeUI(data.mode);
  }

  // Host receives halftime substitution submission from Guest participant
  if (data.type === 'online_ht_subs' && onlineRole === 'host') {
    const key = `${data.matchIdx}:${data.side}`;
    hostHalftimeSubmissions[key] = data;
    const checkFn = hostHalftimeWaitResolvers[data.matchIdx];
    if (checkFn) checkFn();
  }

  // Guests receive 100% shared live match 1st Half broadcast from Host
  if (data.type === 'online_match_1h' && onlineRole !== 'host') {
    onlinePhase = 'playing';
    onlinePlaybackChain = onlinePlaybackChain.then(() => runGuestSyncedMatch(data)).catch(() => {});
  }

  // Guests receive 100% shared live match 2nd Half (+ ET + Penalties) broadcast from Host
  if (data.type === 'online_match_2h' && onlineRole !== 'host') {
    pendingOnline2HData[data.matchIdx] = data;
    if (pendingOnline2HResolvers[data.matchIdx]) {
      const r = pendingOnline2HResolvers[data.matchIdx];
      delete pendingOnline2HResolvers[data.matchIdx];
      r(data);
    }
  }

  // Guests transition to Final Trophy Standings synchronously with Host
  if (data.type === 'online_league_finished' && onlineRole !== 'host') {
    onlinePhase = 'results';
    onlinePlaybackChain = onlinePlaybackChain.then(() => {
      showOnlineResults(data.ranked);
    }).catch(() => {});
  }

  if (data.type === 'play_again') {
    onlinePhase = 'lobby';
    onlineSent = false;
    Object.values(onlineMembers).forEach(m => {
      if (!m.isBot) { m.ready = false; m.rating = 0; m.chem = 0; }
    });
    renderOnlineMembers();
    openOnlineScreen(true);
  }
}

function connectToRoomChannel(code, role, preserveExistingState = false) {
  cleanupOnlineConnections();
  onlineRoomCode = code;
  onlineRole = role;
  if (!preserveExistingState) {
    onlinePhase = 'lobby';
    onlineSent = false;
    onlineMembers = {};
  }

  const myPayload = onlineSent && state.formation ? getMyOnlineTeamPayload() : null;
  onlineMembers[mySenderId] = {
    ...(onlineMembers[mySenderId] || {}),
    id: mySenderId,
    name: getMyTeamName(),
    isHost: role === 'host',
    isBot: false,
    ready: Boolean(myPayload),
    rating: myPayload ? myPayload.rating : 0,
    chem: myPayload ? myPayload.chem : 0,
    lineup: myPayload ? myPayload.lineup : [],
    bench: myPayload ? myPayload.bench : [],
    formationSlots: myPayload ? myPayload.formationSlots : null
  };

  updateRoomUrlParam(code);
  const codeDisp = document.getElementById('room-code-display');
  if (codeDisp) codeDisp.textContent = code;
  toggleOnlineLobbyViews(true);
  renderOnlineMembers();

  const announcePresence = () => {
    broadcastRoomMessage({
      type: 'hello',
      name: getMyTeamName(),
      isHost: role === 'host',
      ready: Boolean(onlineSent && state.formation),
      teamPayload: (onlineSent && state.formation) ? getMyOnlineTeamPayload() : null
    });
    if (role === 'host' && Object.keys(onlineMembers).length > 1) {
      broadcastRoomMessage({ type: 'roster_sync', members: onlineMembers, phase: onlinePhase });
    }
  };

  if (typeof BroadcastChannel !== 'undefined') {
    onlineBc = new BroadcastChannel('o1draft-room-' + code);
    onlineBc.onmessage = e => handleIncomingOnlineMsg(e.data);
    announcePresence();
  }

  const topic = 'o1football/room/' + code;
  let brokerIdx = 0;

  const tryBroker = () => {
    if (brokerIdx >= ONLINE_BROKERS.length) {
      const shareUrl = getShareableRoomUrl();
      setOnlineStatus(`🟡 Yerel sekme senkronizasyonu aktif (Kod: <b>${code}</b> · Link: <span style="color:#fde047;">${shareUrl}</span>).`);
      return;
    }

    const url = ONLINE_BROKERS[brokerIdx++];
    let subscribed = false;
    let ws;
    try {
      ws = new WebSocket(url, 'mqtt');
    } catch {
      tryBroker();
      return;
    }
    ws.binaryType = 'arraybuffer';
    onlineWs = ws;

    const timeout = setTimeout(() => {
      if (!subscribed) { try { ws.close(); } catch {} tryBroker(); }
    }, 5000);

    let rxBuf = new Uint8Array(0);
    ws.onopen = () => ws.send(mqttBuildConnect(mySenderId));

    ws.onmessage = ev => {
      const chunk = new Uint8Array(ev.data);
      const merged = new Uint8Array(rxBuf.length + chunk.length);
      merged.set(rxBuf, 0); merged.set(chunk, rxBuf.length);
      rxBuf = merged;

      while (rxBuf.length >= 2) {
        const hdr = rxBuf[0];
        let mult = 1, remLen = 0, idx = 1, b = 0, incomplete = false;
        do {
          if (idx >= rxBuf.length) { incomplete = true; break; }
          b = rxBuf[idx++]; remLen += (b & 127) * mult; mult *= 128;
        } while ((b & 128) !== 0);
        if (incomplete || rxBuf.length < idx + remLen) break;

        const pktBody = rxBuf.slice(idx, idx + remLen);
        rxBuf = rxBuf.slice(idx + remLen);
        const pktType = hdr & 0xF0;

        if (pktType === 0x20) {
          ws.send(mqttBuildSubscribe(topic));
        } else if (pktType === 0x90) {
          subscribed = true;
          clearTimeout(timeout);
          onlinePingTimer = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(new Uint8Array([0xC0, 0x00]));
          }, 25000);
          const shareUrl = getShareableRoomUrl();
          if (role === 'host') {
            setOnlineStatus(`🟢 Oda aktif! Oda linkini veya <b>${code}</b> kodunu arkadaşlarınla paylaş:<br><span style="color:#fde047; font-size:0.78rem;">${shareUrl}</span>`);
          } else {
            setOnlineStatus(`🟢 <b>${code}</b> odasına bağlanıldı! Oda kurucusunun başlatması bekleniyor.`);
          }
          announcePresence();
        } else if (pktType === 0x30 && pktBody.length >= 2) {
          const tLen = (pktBody[0] << 8) | pktBody[1];
          try {
            handleIncomingOnlineMsg(JSON.parse(new TextDecoder().decode(pktBody.slice(2 + tLen))));
          } catch {}
        }
      }
    };

    ws.onerror = () => {
      if (!subscribed) { clearTimeout(timeout); try { ws.close(); } catch {} tryBroker(); }
    };
  };

  tryBroker();
}

function createOnlineRoom() {
  if (!requireTeamName('Oda oluşturmak için lütfen önce bir Takım Adı girin!')) return;
  const code = String(Math.floor(100000 + Math.random() * 900000));
  setOnlineStatus(`⏳ Oda açılıyor (Kod: <b>${code}</b>)...`);
  connectToRoomChannel(code, 'host', false);
}

function joinOnlineRoom(explicitCode = null) {
  if (!requireTeamName('Odaya katılmak için lütfen önce bir Takım Adı girin!')) return;
  const raw = explicitCode || document.getElementById('online-room-code')?.value || '';
  const code = String(raw).replace(/\D/g, '');
  if (code.length !== 6) {
    setOnlineStatus('⚠️ Lütfen arkadaşının verdiği <b>6 haneli</b> oda kodunu gir.');
    return;
  }
  setOnlineStatus(`⏳ <b>${code}</b> numaralı odaya bağlanılıyor...`);
  connectToRoomChannel(code, 'guest', false);
}

function addBotToOnlineRoom() {
  if (onlineRole !== 'host' || onlinePhase !== 'lobby') return;
  const botIdx = Object.values(onlineMembers).filter(m => m.isBot).length;
  const pool = OPPONENT_POOLS[Math.min(botIdx, OPPONENT_POOLS.length - 1)];
  const club = pool[Math.floor(Math.random() * pool.length)];
  const botId = 'bot-' + (botIdx + 1) + '-' + Math.random().toString(36).slice(2, 6);
  const cleanLineup = club.lineup.map((e, i) => ({
    id: null,
    n: cleanPlayerDisplayName(e.n),
    p: e.p,
    rating: club.rating
  }));
  onlineMembers[botId] = {
    id: botId,
    name: club.name + ' (Bot)',
    isHost: false,
    isBot: true,
    ready: true,
    rating: club.rating,
    chem: club.chem,
    lineup: cleanLineup,
    bench: buildBotBench(club.name),
    formationSlots: null
  };
  renderOnlineMembers();
  broadcastRoomMessage({ type: 'roster_sync', members: onlineMembers, phase: onlinePhase });
}

function beginOnlineDraft() {
  if (onlineRole !== 'host' || Object.keys(onlineMembers).length < 2) return;
  if (!requireTeamName()) return;
  onlinePhase = 'drafting';
  Object.values(onlineMembers).forEach(m => {
    m.ready = Boolean(m.isBot);
  });
  saveOnlineSessionState();
  broadcastRoomMessage({ type: 'begin_draft', members: onlineMembers });
  startDraftCore(true);
}

function isOnlineConnected() {
  return Boolean(onlineRoomCode) && (Boolean(onlineBc) || (onlineWs && onlineWs.readyState === WebSocket.OPEN));
}

function sendOnlineTeam() {
  if (!onlineRoomCode) return;
  const payload = getMyOnlineTeamPayload();
  onlineMembers[mySenderId] = {
    ...(onlineMembers[mySenderId] || { id: mySenderId, isHost: onlineRole === 'host', isBot: false }),
    name: payload.teamName,
    ready: true,
    rating: payload.rating,
    chem: payload.chem,
    lineup: payload.lineup,
    bench: payload.bench,
    formationSlots: payload.formationSlots
  };
  onlineSent = true;
  broadcastRoomMessage({ type: 'team_ready', ...payload });
  renderOnlineMembers();
}

function squadArrayFromLineup(lineup) {
  return DEFAULT_POS_COORDS.map((def, i) => {
    const entry = normalizeSquadEntry(lineup && lineup[i], def.pos, i);
    return {
      idx: i,
      name: shortName(entry.n),
      fullName: cleanPlayerDisplayName(entry.n),
      pos: entry.p || def.pos,
      isGk: (entry.p || def.pos) === 'GK' || i === 0
    };
  });
}

function prepareOnlineMatchArenaUI(matchIdx, totalMatches, homeTeam, awayTeam) {
  state.isOnlineMatch = true;
  document.getElementById('online-match-panel').style.display = 'block';
  document.getElementById('bracket-row').style.display = 'none';
  document.getElementById('btn-online-start').style.display = 'none';
  document.getElementById('tournament-main-title').textContent = '🌐 Canlı Online Müsabaka';
  document.getElementById('tournament-main-sub').textContent = 'Odadaki tüm oyuncular aynı maçı eş zamanlı ve senkronize olarak izliyor.';
  document.getElementById('match-arena').style.display = 'block';
  document.getElementById('tournament-end-box').style.display = 'none';

  const statusEl = document.getElementById('online-match-status');
  if (statusEl) {
    statusEl.innerHTML = `🔴 <b>CANLI YAYIN (${matchIdx + 1}/${totalMatches}):</b> ${homeTeam.name} vs ${awayTeam.name}`;
  }
  updateOnlineReadyPanel();
  showScreen('screen-tournament');

  const awayOppObj = {
    round: 'ONLINE',
    name: awayTeam.name,
    rating: awayTeam.rating,
    chem: awayTeam.chem,
    lineup: awayTeam.lineup,
    formationSlots: awayTeam.formationSlots || null
  };
  setupRoundUI(awayOppObj, `🌐 MAÇ ${matchIdx + 1}/${totalMatches}`, homeTeam);
}

function computeOnlineUpdatedRating(lineup, fallbackRating) {
  if (!Array.isArray(lineup) || !lineup.length) return fallbackRating;
  return Math.round(lineup.reduce((s, p) => s + (p?.rating || fallbackRating || 78), 0) / lineup.length);
}

async function handleParticipantHalftimeSubsOnline(matchIdx, homeTeam, awayTeam) {
  const iAmHome = mySenderId === homeTeam.id && !homeTeam.isBot;
  const iAmAway = mySenderId === awayTeam.id && !awayTeam.isBot;
  if (!iAmHome && !iAmAway) {
    // Spectator in 3+ player room waits synchronously while the 2 teams make halftime subs
    setBanner(`⏸️ 45' DEVRE ARASI — Takımlar oyuncu değişikliği yapıyor...`, '');
    return null;
  }

  const myTeam = iAmHome ? homeTeam : awayTeam;
  const side = iAmHome ? 'home' : 'away';
  const slotPositions = (Array.isArray(myTeam.formationSlots) && myTeam.formationSlots.length === 11)
    ? myTeam.formationSlots.map(s => s.pos)
    : myTeam.lineup.map((e, i) => e?.p || DEFAULT_POS_COORDS[i]?.pos || 'CM');

  const benchArr = (Array.isArray(myTeam.bench) && myTeam.bench.length >= 7)
    ? myTeam.bench
    : buildBotBench(myTeam.name);

  const subRes = await openHalftimeSubModal(myTeam.lineup, benchArr, slotPositions, 25);
  const updatedLineup = subRes.xi.map((p, i) => serializePlayerForOnline(p, slotPositions[i], i));
  const newRating = computeOnlineUpdatedRating(updatedLineup, myTeam.rating);

  const submission = {
    type: 'online_ht_subs',
    matchIdx,
    side,
    updatedLineup,
    subsLog: subRes.subsLog,
    newRating,
    newChem: myTeam.chem
  };

  if (onlineRole === 'host') {
    hostHalftimeSubmissions[`${matchIdx}:${side}`] = submission;
    if (hostHalftimeWaitResolvers[matchIdx]) hostHalftimeWaitResolvers[matchIdx]();
  } else {
    broadcastRoomMessage(submission);
    setBanner(`⏸️ 45' DEVRE ARASI — Rakip takımın değişikliği bekleniyor...`, '');
  }
  return submission;
}

async function playSyncedOnlineSecondHalfUI(secondHalfPayload, liveTally, homeTeam, awayTeam, addFeed) {
  const { homeLineup, awayLineup, homeSubsLog, awaySubsLog, homeRating, awayRating, secondHalf } = secondHalfPayload;
  setBanner('');

  if (Array.isArray(homeLineup) && homeLineup.length === 11) {
    applyHomePitchLineup(homeLineup, homeTeam.formationSlots || null, true);
  }
  if (Array.isArray(awayLineup) && awayLineup.length === 11) {
    applyAwayPitchLineup(awayLineup, awayTeam.formationSlots || null, true);
  }
  if (homeRating) {
    document.getElementById('user-team-meta').textContent = `${homeRating} OVR · ${homeTeam.chem}/33 Kimya`;
  }
  if (awayRating) {
    document.getElementById('opp-meta').textContent = `${awayRating} OVR · ${awayTeam.chem}/33 Kimya`;
  }

  (homeSubsLog || []).forEach(s => {
    addFeed(`<div class="feed-item" style="border-left:3px solid #22c55e;">🔄 46' <b>${homeTeam.name} Değişiklik (${s.pos}):</b> 🟢 ${s.inName} oyuna girdi — 🔴 ${s.outName} çıktı.</div>`);
  });
  (awaySubsLog || []).forEach(s => {
    addFeed(`<div class="feed-item" style="border-left:3px solid #38bdf8;">🔄 46' <b>${awayTeam.name} Değişiklik (${s.pos}):</b> 🟢 ${s.inName} oyuna girdi — 🔴 ${s.outName} çıktı.</div>`);
  });

  const penSub = document.getElementById('pen-score-sub');
  const phaseLabel = document.getElementById('broadcast-phase-label');

  await playHalfTickList(secondHalf.ticks, liveTally, homeTeam.name, awayTeam.name, [secondHalf.userPoss, secondHalf.oppPoss], addFeed, false);

  const wentToET = Boolean(secondHalf.wentToET);
  let wentToPens = false;
  let penHome = 0, penAway = 0;

  if (wentToET && secondHalf.extraTimeTicks && secondHalf.extraTimeTicks.length) {
    if (penSub) { penSub.style.display = 'block'; penSub.textContent = 'UZATMALAR'; }
    setBanner(`⏱️ 90 DAKİKA ${liveTally.homeGoals} - ${liveTally.awayGoals} BİTTİ! UZATMALARA GEÇİLİYOR!`, '');
    addFeed(`<div class="feed-item feed-chance">⏱️ <b>Normal süre ${liveTally.homeGoals}-${liveTally.awayGoals} sona erdi!</b> Uzatma devrelerine (91' - 120') geçiliyor...</div>`);
    await new Promise(r => setTimeout(r, Math.round(1150 * getSpeedMultiplier())));
    setBanner('');

    await playHalfTickList(secondHalf.extraTimeTicks, liveTally, homeTeam.name, awayTeam.name, [secondHalf.userPoss, secondHalf.oppPoss], addFeed, true);
  }

  if (wentToET && secondHalf.penaltyShootout && liveTally.homeGoals === liveTally.awayGoals) {
    wentToPens = true;
    setBanner(`🎯 120 DAKİKA ${liveTally.homeGoals} - ${liveTally.awayGoals} BİTTİ! SERİ PENALTILARA GEÇİLİYOR!`, '');
    addFeed(`<div class="feed-item feed-chance">🎯 <b>120 dakikada eşitlik bozulmadı (${liveTally.homeGoals}-${liveTally.awayGoals})!</b> Seri penaltı atışları başlıyor!</div>`);
    await new Promise(r => setTimeout(r, Math.round(1200 * getSpeedMultiplier())));
    setBanner('');

    const penRes = await playVisualPenaltyShootout(secondHalf.penaltyShootout, addFeed, homeTeam.name, awayTeam.name);
    penHome = penRes.penUser;
    penAway = penRes.penOpp;
    document.getElementById('score-display').textContent = `${liveTally.homeGoals} - ${liveTally.awayGoals}`;
    if (penSub) {
      penSub.style.display = 'block';
      penSub.textContent = `PEN: ${penHome} - ${penAway}`;
    }
  } else if (wentToET && penSub) {
    penSub.style.display = 'block';
    penSub.textContent = "U.S. (120')";
  }

  const homeWon = liveTally.homeGoals > liveTally.awayGoals || (wentToPens && penHome > penAway);
  if (phaseLabel) phaseLabel.textContent = 'MAÇ SONA ERDİ';

  const winnerName = homeWon ? homeTeam.name : awayTeam.name;
  const scoreNote = wentToPens
    ? `${liveTally.homeGoals}-${liveTally.awayGoals} (Penaltılar: ${penHome}-${penAway})`
    : wentToET
      ? `${liveTally.homeGoals}-${liveTally.awayGoals} (Uzatmalarda)`
      : `${liveTally.homeGoals}-${liveTally.awayGoals}`;
  addFeed(`<div class="feed-item feed-goal">🏁 Maç Sonucu: <b>${homeTeam.name} ${scoreNote} ${awayTeam.name}</b> — Kazanan: <b>${winnerName}</b>!</div>`);

  return {
    homeGoals: liveTally.homeGoals,
    awayGoals: liveTally.awayGoals,
    homeWon
  };
}

function waitForOnline2HBroadcast(matchIdx) {
  if (pendingOnline2HData[matchIdx]) {
    const d = pendingOnline2HData[matchIdx];
    delete pendingOnline2HData[matchIdx];
    return Promise.resolve(d);
  }
  return new Promise(resolve => {
    pendingOnline2HResolvers[matchIdx] = resolve;
  });
}

async function runGuestSyncedMatch(data) {
  const { matchIdx, totalMatches, homeTeam, awayTeam, firstHalf, watchMode } = data;
  if (watchMode) applyWatchModeUI(watchMode);

  prepareOnlineMatchArenaUI(matchIdx, totalMatches, homeTeam, awayTeam);
  state.matchRunning = true;

  const liveTally = { homeGoals: 0, awayGoals: 0, uShots: 0, oShots: 0, uSot: 0, oSot: 0 };
  const feed = document.getElementById('match-feed');
  feed.innerHTML = '';
  const addFeed = html => { feed.insertAdjacentHTML('beforeend', html); feed.scrollTop = feed.scrollHeight; };

  addFeed(`<div class="feed-item" style="color:#86efac; font-weight:700;">⏱️ 1' Canlı yayın başladı: <b>${homeTeam.name}</b> vs <b>${awayTeam.name}</b>!</div>`);
  await playHalfTickList(firstHalf.ticks, liveTally, homeTeam.name, awayTeam.name, [firstHalf.userPoss, firstHalf.oppPoss], addFeed, false);

  document.getElementById('match-clock').textContent = "45' D.A.";
  const phaseLabel = document.getElementById('broadcast-phase-label');
  if (phaseLabel) phaseLabel.textContent = "⏸️ 45' DEVRE ARASI";
  addFeed(`<div class="feed-item feed-chance">⏸️ <b>45' İlk yarı sona erdi (${liveTally.homeGoals}-${liveTally.awayGoals}).</b> Devre arası değişiklikleri yapılıyor...</div>`);

  await handleParticipantHalftimeSubsOnline(matchIdx, homeTeam, awayTeam);
  const secondHalfPayload = await waitForOnline2HBroadcast(matchIdx);
  if (halftimeState.open) confirmHalftimeSubs();
  if (secondHalfPayload.watchMode) applyWatchModeUI(secondHalfPayload.watchMode);

  await playSyncedOnlineSecondHalfUI(secondHalfPayload, liveTally, homeTeam, awayTeam, addFeed);
  state.matchRunning = false;
}

// Host-only entry point: starts synchronized matches for EVERY player in the room at the exact same moment!
async function startOnlineLeague() {
  if (onlineRole !== 'host') {
    showTopWarning('Maçı başlatma yetkisi yalnızca Oda Kurucusundadır!');
    return;
  }
  const membersList = Object.values(onlineMembers).filter(m => m.ready);
  if (membersList.length < 2 || membersList.length !== Object.keys(onlineMembers).length) {
    showTopWarning('Maçı başlatmak için odadaki tüm oyuncuların kadrosunu tamamlaması gerekiyor!');
    return;
  }

  onlinePhase = 'playing';
  saveOnlineSessionState();
  renderOnlineMembers();

  const schedule = [];
  for (let i = 0; i < membersList.length; i++) {
    for (let j = i + 1; j < membersList.length; j++) {
      schedule.push({ homeId: membersList[i].id, awayId: membersList[j].id });
    }
  }

  const membersSnapshot = {};
  membersList.forEach(m => { membersSnapshot[m.id] = { ...m }; });
  await playOnlineLeague(schedule, membersSnapshot);
}

async function playOnlineLeague(schedule, membersSnapshot) {
  const table = {};
  Object.values(membersSnapshot).forEach(m => {
    table[m.id] = { id: m.id, name: m.name, rating: m.rating, chem: m.chem, gf: 0, ga: 0, pts: 0 };
  });

  hostHalftimeSubmissions = {};
  hostHalftimeWaitResolvers = {};

  for (let idx = 0; idx < schedule.length; idx++) {
    const match = schedule[idx];
    const homeTeam = membersSnapshot[match.homeId];
    const awayTeam = membersSnapshot[match.awayId];

    const homeSquad1H = squadArrayFromLineup(homeTeam.lineup);
    const awaySquad1H = squadArrayFromLineup(awayTeam.lineup);
    const homePower1H = homeTeam.rating + homeTeam.chem * 0.16;
    const awayPower1H = awayTeam.rating + awayTeam.chem * 0.15;

    const firstHalf = buildFirstHalfTimeline(homePower1H, awayPower1H, homeSquad1H, awaySquad1H);

    // Broadcast 1st Half to ALL room members so everyone enters and watches together!
    broadcastRoomMessage({
      type: 'online_match_1h',
      matchIdx: idx,
      totalMatches: schedule.length,
      homeTeam,
      awayTeam,
      firstHalf,
      watchMode: state.watchMode
    });

    prepareOnlineMatchArenaUI(idx, schedule.length, homeTeam, awayTeam);
    state.matchRunning = true;

    const liveTally = { homeGoals: 0, awayGoals: 0, uShots: 0, oShots: 0, uSot: 0, oSot: 0 };
    const feed = document.getElementById('match-feed');
    feed.innerHTML = '';
    const addFeed = html => { feed.insertAdjacentHTML('beforeend', html); feed.scrollTop = feed.scrollHeight; };

    addFeed(`<div class="feed-item" style="color:#86efac; font-weight:700;">⏱️ 1' Canlı yayın başladı: <b>${homeTeam.name}</b> vs <b>${awayTeam.name}</b>!</div>`);
    await playHalfTickList(firstHalf.ticks, liveTally, homeTeam.name, awayTeam.name, [firstHalf.userPoss, firstHalf.oppPoss], addFeed, false);

    // 45' Halftime Pause on Host + wait for human participants' halftime substitutions
    document.getElementById('match-clock').textContent = "45' D.A.";
    const phaseLabel = document.getElementById('broadcast-phase-label');
    if (phaseLabel) phaseLabel.textContent = "⏸️ 45' DEVRE ARASI";
    addFeed(`<div class="feed-item feed-chance">⏸️ <b>45' İlk yarı sona erdi (${liveTally.homeGoals}-${liveTally.awayGoals}).</b> Devre arası değişiklikleri bekleniyor...</div>`);

    const needHomeSub = !homeTeam.isBot;
    const needAwaySub = !awayTeam.isBot;
    if (homeTeam.isBot) hostHalftimeSubmissions[`${idx}:home`] = { updatedLineup: homeTeam.lineup, subsLog: [], newRating: homeTeam.rating };
    if (awayTeam.isBot) hostHalftimeSubmissions[`${idx}:away`] = { updatedLineup: awayTeam.lineup, subsLog: [], newRating: awayTeam.rating };

    const waitBothReady = new Promise(resolve => {
      const check = () => {
        const hDone = !needHomeSub || Boolean(hostHalftimeSubmissions[`${idx}:home`]);
        const aDone = !needAwaySub || Boolean(hostHalftimeSubmissions[`${idx}:away`]);
        if (hDone && aDone) {
          delete hostHalftimeWaitResolvers[idx];
          resolve();
        }
      };
      hostHalftimeWaitResolvers[idx] = check;
      check();
      // Safety fallback timeout (28s) so a dropped remote tab never freezes the room
      setTimeout(() => {
        if (hostHalftimeWaitResolvers[idx]) {
          delete hostHalftimeWaitResolvers[idx];
          resolve();
        }
      }, 28000);
    });

    await Promise.all([
      handleParticipantHalftimeSubsOnline(idx, homeTeam, awayTeam),
      waitBothReady
    ]);

    const hSub = hostHalftimeSubmissions[`${idx}:home`] || { updatedLineup: homeTeam.lineup, subsLog: [], newRating: homeTeam.rating };
    const aSub = hostHalftimeSubmissions[`${idx}:away`] || { updatedLineup: awayTeam.lineup, subsLog: [], newRating: awayTeam.rating };

    const homeLineup2H = hSub.updatedLineup || homeTeam.lineup;
    const awayLineup2H = aSub.updatedLineup || awayTeam.lineup;
    const homeRating2H = hSub.newRating || homeTeam.rating;
    const awayRating2H = aSub.newRating || awayTeam.rating;
    const homePower2H = homeRating2H + homeTeam.chem * 0.16 + (hSub.subsLog?.length || 0) * 0.35;
    const awayPower2H = awayRating2H + awayTeam.chem * 0.15 + (aSub.subsLog?.length || 0) * 0.35;

    const secondHalf = buildSecondHalfTimeline(
      homePower2H,
      awayPower2H,
      squadArrayFromLineup(homeLineup2H),
      squadArrayFromLineup(awayLineup2H),
      firstHalf
    );

    const secondHalfPayload = {
      type: 'online_match_2h',
      matchIdx: idx,
      homeLineup: homeLineup2H,
      awayLineup: awayLineup2H,
      homeSubsLog: hSub.subsLog || [],
      awaySubsLog: aSub.subsLog || [],
      homeRating: homeRating2H,
      awayRating: awayRating2H,
      secondHalf,
      watchMode: state.watchMode
    };

    broadcastRoomMessage(secondHalfPayload);
    const matchRes = await playSyncedOnlineSecondHalfUI(secondHalfPayload, liveTally, homeTeam, awayTeam, addFeed);
    state.matchRunning = false;

    const rH = table[homeTeam.id], rA = table[awayTeam.id];
    rH.gf += matchRes.homeGoals; rH.ga += matchRes.awayGoals;
    rA.gf += matchRes.awayGoals; rA.ga += matchRes.homeGoals;
    if (matchRes.homeWon) rH.pts += 3;
    else rA.pts += 3;

    await new Promise(r => setTimeout(r, 1800));
  }

  const ranked = Object.values(table).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    const gdA = a.gf - a.ga, gdB = b.gf - b.ga;
    if (gdB !== gdA) return gdB - gdA;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return (b.rating + b.chem) - (a.rating + a.chem);
  });

  onlinePhase = 'results';
  saveOnlineSessionState();
  broadcastRoomMessage({ type: 'online_league_finished', ranked });
  showOnlineResults(ranked);
}

// Rankings display ONLY Rank & Team Name (NO points!)
function showOnlineResults(rankedList) {
  if (!rankedList || !rankedList.length) return;
  const winner = rankedList[0];
  document.getElementById('online-winner-name').textContent = winner.name;

  const listEl = document.getElementById('online-standings-list');
  listEl.innerHTML = rankedList.map((t, idx) => {
    const rank = idx + 1;
    const medal = rank === 1 ? '🏆' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '⚽';
    return `
      <div class="standing-row ${rank === 1 ? 'first' : ''}">
        <div class="rank-badge">${rank}. ${medal}</div>
        <div class="o1-font" style="font-size:1.22rem; font-weight:800; color:${t.id === mySenderId ? '#7dd3fc' : '#ffffff'};">
          ${t.name} ${t.id === mySenderId ? '<span style="font-size:0.8rem; color:#fde047;">(Sen)</span>' : ''}
        </div>
      </div>
    `;
  }).join('');

  showScreen('screen-online-results');
}

function playOnlineAgain() {
  if (onlineRoomCode) {
    onlinePhase = 'lobby';
    onlineSent = false;
    Object.values(onlineMembers).forEach(m => { if (!m.isBot) { m.ready = false; m.rating = 0; m.chem = 0; } });
    if (onlineRole === 'host') broadcastRoomMessage({ type: 'play_again' });
    renderOnlineMembers();
    openOnlineScreen(true);
  } else {
    openOnlineScreen();
  }
}

// Restores Online Room & Draft state seamlessly on page refresh (F5) or when opening a shared ?room=XXXXXX URL!
function initOnlineFromUrlOrSession() {
  let urlRoom = '';
  try {
    const params = new URLSearchParams(window.location.search);
    urlRoom = (params.get('room') || '').replace(/\D/g, '');
  } catch {}

  let savedSnap = null;
  try {
    const raw = sessionStorage.getItem('o1_online_session');
    if (raw) savedSnap = JSON.parse(raw);
  } catch {}

  const targetRoom = (urlRoom.length === 6 ? urlRoom : '') || (savedSnap?.roomCode?.length === 6 ? savedSnap.roomCode : '');
  if (!targetRoom) return;

  // Case 1: Page Refresh (F5) of an active room session in this tab
  if (savedSnap && savedSnap.roomCode === targetRoom && getRawTeamNameInput()) {
    onlineRole = savedSnap.role || 'guest';
    onlinePhase = (savedSnap.phase === 'playing' || savedSnap.phase === 'results') ? 'drafting' : (savedSnap.phase || 'lobby');
    onlineSent = Boolean(savedSnap.onlineSent);
    onlineMembers = savedSnap.members || {};

    if (savedSnap.formationName) {
      const f = FORMATIONS.find(x => x.name === savedSnap.formationName);
      if (f) {
        state.formation = f;
        state.isOnlineMatch = true;
        const byId = id => (id ? PLAYERS.find(p => p.id === id) || null : null);
        state.xi = Array.isArray(savedSnap.xiIds) ? savedSnap.xiIds.map(byId) : Array(11).fill(null);
        state.bench = Array.isArray(savedSnap.benchIds) ? savedSnap.benchIds.map(byId) : Array(10).fill(null);
        state.reserves = Array.isArray(savedSnap.resIds) ? savedSnap.resIds.map(byId) : Array(5).fill(null);
        state.manager = savedSnap.managerName ? (MANAGERS.find(m => m.name === savedSnap.managerName) || null) : null;
        state.captainId = savedSnap.captainId || null;
        if (Array.isArray(savedSnap.shownIds)) {
          savedSnap.shownIds.forEach(sid => {
            const sp = PLAYERS.find(p => p.id === sid);
            if (sp) {
              state.shownPlayerIds.add(sp.id);
              state.shownBaseNames.add(sp.baseName);
            }
          });
        }
        [...state.xi, ...state.bench, ...state.reserves].filter(Boolean).forEach(markPlayerAsPicked);
        const draftBar = document.getElementById('online-draft-bar');
        if (draftBar) {
          draftBar.style.display = 'flex';
          const rc = document.getElementById('draft-room-code');
          if (rc) rc.textContent = targetRoom;
        }
        renderDraftBoard();
      }
    }

    connectToRoomChannel(targetRoom, onlineRole, true);
    if (onlinePhase === 'drafting' && !onlineSent && state.formation) {
      showScreen('screen-draft');
    } else {
      openOnlineScreen(true);
    }
    return;
  }

  // Case 2: Friend opening a shared ?room=XXXXXX URL link!
  const codeInp = document.getElementById('online-room-code');
  if (codeInp) codeInp.value = targetRoom;
  openOnlineScreen(true);

  if (getRawTeamNameInput()) {
    connectToRoomChannel(targetRoom, 'guest', false);
  } else {
    toggleOnlineLobbyViews(false);
    setOnlineStatus(`🔗 <b>${targetRoom}</b> numaralı oda bağlantısı algılandı! Odaya katılmak için yukarıya <b>Takım Adını</b> girip <b>Katıl</b> butonuna bas.`);
    showTopWarning('Paylaşılan odaya katılmak için lütfen önce Takım Adınızı girin!', 'online-team-name-input');
  }
}

// ==================== INITIALIZATION ====================
document.title = 'O1 Draft';
loadSavedTeamName();
refreshMenuCardShowcase();
startMenuGoalAnimation();
initOnlineFromUrlOrSession();


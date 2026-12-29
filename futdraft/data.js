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

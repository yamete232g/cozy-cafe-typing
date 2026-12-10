// Game catalog, word banks, falling item definitions, and customization options

export const ROUND_WORD_COUNT = 15;

export const SIMPLE_WORDS = [
  'brew', 'cup', 'tea', 'note', 'mail', 'plan', 'desk', 'warm',
  'milk', 'foam', 'bean', 'cake', 'chat', 'rain', 'lamp', 'book',
  'list', 'send', 'calm', 'file', 'sync', 'pour', 'glow', 'read',
  'type', 'idea', 'time', 'soft', 'lofi', 'mood', 'mint', 'loaf',
  'mug', 'sip', 'task', 'memo', 'edit', 'save', 'ping', 'call',
  'zoom', 'code', 'ship', 'team', 'work', 'goal', 'pace', 'rest',
  'cozy', 'tart', 'drip', 'roast', 'cream', 'sugar', 'latte', 'mocha',
  'scone', 'toast', 'table', 'chair', 'plant', 'vinyl', 'chill', 'focus',
  'draft', 'reply', 'inbox', 'slide', 'sheet', 'brief', 'check', 'notes',
  'steam', 'blend', 'honey', 'maple', 'berry', 'peach', 'lemon', 'cocoa',
  'matcha', 'donut', 'bagel', 'crisp', 'quiet', 'amber', 'light', 'shelf'
];

export const CURRENCY_WORDS = [
  'coin', 'gold', 'tips', 'mint', 'perk', 'cash', 'earn', 'paid',
  'rich', 'fund', 'gain', 'save', 'pay', 'tip', 'gems', 'loot',
  'bonus', 'penny', 'bounty', 'credit', 'reward', 'profit', 'ticket'
];

export const RAINBOW_WORDS = [
  'cappuccino', 'macchiato', 'croissant', 'serendipity', 'tranquility',
  'atmosphere', 'calligraphy', 'presentation', 'collaboration', 'productivity',
  'spreadsheet', 'brainstorm', 'architecture', 'butterscotch', 'chamomile',
  'handcrafted', 'entrepreneur', 'kaleidoscope', 'reminiscence', 'procrastinate',
  'bougainvillea', 'acknowledgment', 'caramelized', 'extraordinary', 'concentration',
  'espressobar', 'masterpiece', 'imagination', 'accomplish', 'crystallize'
];

export const TASK_ITEM_TYPES = [
  { id: 'sticky', label: 'Sticky Note', color: '#FCE588', accent: '#D69E2E' },
  { id: 'email', label: 'Inbox Mail', color: '#E8F1F8', accent: '#4A7C9B' },
  { id: 'ticket', label: 'Café Order', color: '#FDE8D7', accent: '#C05621' },
  { id: 'sheet', label: 'Work Sheet', color: '#E6F4EA', accent: '#3B7A57' },
  { id: 'calendar', label: 'Schedule', color: '#F5E6F0', accent: '#9B4D7E' },
  { id: 'memo', label: 'Quick Memo', color: '#F5ECE2', accent: '#8B5E3C' }
];

export const CURRENCY_ITEM_TYPES = [
  { id: 'coin', label: 'Espresso Coin', multiplier: 2.2, color: '#FFF4C2', accent: '#D97706' },
  { id: 'tipjar', label: 'Tip Pouch', multiplier: 2.6, color: '#FEF3C7', accent: '#B45309' },
  { id: 'goldbean', label: 'Golden Bean', multiplier: 3.0, color: '#FDE68A', accent: '#92400E' }
];

export const SKILLS_CATALOG = [
  {
    id: 'slowBrew',
    name: 'Slow Brew',
    kind: 'active',
    hotkey: 'Space',
    icon: '⏳',
    maxLevel: 4,
    baseCost: 45,
    costStep: 40,
    description: 'Steeps time in warm espresso vapor, slowing all falling items by 50%.',
    effectText: (lvl) => lvl === 0
      ? 'Unlock: 50% slow for 6s (18s cooldown)'
      : `Active (${5 + lvl * 1.5}s duration, ${Math.max(10, 20 - lvl * 2)}s cooldown)`
  },
  {
    id: 'autoSip',
    name: 'Auto-Sip Burst',
    kind: 'active',
    hotkey: '2',
    icon: '☕',
    maxLevel: 3,
    baseCost: 65,
    costStep: 55,
    description: 'Take a power sip to instantly complete the lowest falling word on screen!',
    effectText: (lvl) => lvl === 0
      ? 'Unlock: Auto-clear lowest word (24s cooldown)'
      : `Active (${Math.max(12, 26 - lvl * 4)}s cooldown, +${lvl * 5} bonus coins)`
  },
  {
    id: 'tipJar',
    name: 'Golden Tip Jar',
    kind: 'passive',
    icon: '🪙',
    maxLevel: 5,
    baseCost: 40,
    costStep: 35,
    description: 'Boosts coin rewards from every word and attracts more falling currency.',
    effectText: (lvl) => lvl === 0
      ? 'Next: +25% coins & more currency drops'
      : `Passive: +${lvl * 25}% coins & +${lvl * 4}% currency chance`
  },
  {
    id: 'extraFocus',
    name: 'Cozy Cushion',
    kind: 'passive',
    icon: '💛',
    maxLevel: 3,
    baseCost: 50,
    costStep: 45,
    description: 'Increases your maximum Focus Hearts so missed tasks feel lighter.',
    effectText: (lvl) => lvl === 0
      ? 'Next: +1 Max Focus Heart (6 total)'
      : `Passive: ${5 + lvl} Max Focus Hearts`
  },
  {
    id: 'rainbowMagnet',
    name: 'Prism Roast',
    kind: 'passive',
    icon: '🌈',
    maxLevel: 4,
    baseCost: 55,
    costStep: 45,
    description: 'Makes Rainbow Aura words fall slower and pay huge prismatic coin jackpots.',
    effectText: (lvl) => lvl === 0
      ? 'Next: Rainbow words 15% slower & +35% reward'
      : `Passive: Rainbow words ${lvl * 12}% slower & +${lvl * 35}% reward`
  }
];

export const OUTFITS_CATALOG = [
  { id: 'cream-knit', name: 'Cream Knit Sweater', cost: 0, primary: '#F3E5D0', secondary: '#DFC7A7', detail: '#C4A47C', desc: 'Soft cable-knit classic.' },
  { id: 'matcha-cardigan', name: 'Matcha Cardigan', cost: 35, primary: '#8DA47E', secondary: '#6E8561', detail: '#F5EFE6', desc: 'Earthy sage cardigan over cream tee.' },
  { id: 'terracotta-hoodie', name: 'Terracotta Hoodie', cost: 50, primary: '#C96F53', secondary: '#A5523A', detail: '#F9E6DC', desc: 'Oversized autumn clay hoodie.' },
  { id: 'barista-apron', name: 'Barista Apron', cost: 70, primary: '#4A5D6E', secondary: '#344452', detail: '#E6D5B8', desc: 'Denim apron over warm waffle shirt.' },
  { id: 'lavender-overshirt', name: 'Lavender Flannel', cost: 85, primary: '#9A86B5', secondary: '#7B6796', detail: '#FAF4FF', desc: 'Dreamy lofi pastel flannel.' },
  { id: 'espresso-blazer', name: 'Espresso Blazer', cost: 110, primary: '#5B3E31', secondary: '#3E271E', detail: '#F3C677', desc: 'Chic café writer tweed.' }
];

export const HEADWEAR_CATALOG = [
  { id: 'bun', name: 'Cozy Messy Bun', cost: 0, desc: 'Relaxed studio hair.' },
  { id: 'beanie', name: 'Ribbed Beanie', cost: 30, desc: 'Warm caramel knit beanie.' },
  { id: 'headphones', name: 'Lo-Fi Headphones', cost: 55, desc: 'Cream studio cans with cat ears.' },
  { id: 'beret', name: 'Parisian Beret', cost: 65, desc: 'Soft berry wool beret.' },
  { id: 'glasses', name: 'Round Spectacles', cost: 45, desc: 'Gold wireframes for deep focus.' },
  { id: 'sprout', name: 'Matcha Sprout Clip', cost: 75, desc: 'Tiny lucky leaf hair clip.' }
];

export const COMPANIONS_CATALOG = [
  { id: 'latte', name: 'Steaming Latte', cost: 0, desc: 'Fresh oat latte with heart foam.' },
  { id: 'matcha', name: 'Iced Matcha', cost: 30, desc: 'Layered green tea in a tall glass.' },
  { id: 'boba', name: 'Brown Sugar Boba', cost: 50, desc: 'Chewy tapioca pearls & straw.' },
  { id: 'croissant', name: 'Butter Croissant', cost: 60, desc: 'Flaky golden pastry on ceramic plate.' },
  { id: 'succulent', name: 'Desk Terrarium', cost: 75, desc: 'Tiny smiling potted succulent.' }
];

export const CAFE_THEMES_CATALOG = [
  {
    id: 'morning',
    name: 'Morning Sunbeam',
    cost: 0,
    trackLabel: 'Sunbeam Bossa',
    swatch: 'linear-gradient(135deg, #FBF3E4 0%, #F4D5A6 100%)',
    desc: 'Crisp sunlit bakery air with floating dust motes & acoustic bossa.'
  },
  {
    id: 'rainy',
    name: 'Rainy Afternoon',
    cost: 120,
    trackLabel: 'Rainy Lo-Fi',
    swatch: 'linear-gradient(135deg, #647B91 0%, #3E5063 100%)',
    desc: 'Gentle window rain, warm amber lamps & mellow rainy-day piano.'
  },
  {
    id: 'golden',
    name: 'Golden Hour',
    cost: 180,
    trackLabel: 'Sunset Soul',
    swatch: 'linear-gradient(135deg, #F4A261 0%, #C86D51 100%)',
    desc: 'Honeyed sunset rays with warm vibraphone & sunset Rhodes.'
  },
  {
    id: 'midnight',
    name: 'Midnight Lo-Fi',
    cost: 260,
    trackLabel: 'Starlight Pad',
    swatch: 'linear-gradient(135deg, #273054 0%, #15192E 100%)',
    desc: 'Starry twilight, glowing café neon & dreamy nocturnal lo-fi.'
  },
  {
    id: 'christmas',
    name: 'Cozy Christmas Eve',
    cost: 550,
    isSeasonal: true,
    trackLabel: 'Holiday Chime',
    swatch: 'linear-gradient(135deg, #1F4E3D 0%, #8F242E 55%, #E8B86D 100%)',
    desc: 'Snowy window, twinkling Christmas tree, garland & cozy holiday music.'
  }
];

export const CAFE_DECOR_CATALOG = [
  { id: 'plants', name: 'Hanging Pothos', cost: 30, desc: 'Trailing green vines framing the window.' },
  { id: 'chalkboard', name: 'Menu Chalkboard', cost: 45, desc: 'Hand-lettered daily coffee specials.' },
  { id: 'fairyLights', name: 'Warm Fairy Lights', cost: 65, desc: 'Twinkling amber bulbs draped overhead.' },
  { id: 'pastryCase', name: 'Pastry Showcase', cost: 85, desc: 'Glass dome filled with croissants & tarts.' },
  { id: 'vinyl', name: 'Spinning Vinyl Deck', cost: 110, desc: 'Warm lo-fi records rotating on the shelf.' },
  { id: 'cat', name: 'Sleeping Café Cat', cost: 150, desc: 'A plump calico napping on the counter.' }
];

export const SKIN_TONES = [
  { id: 'porcelain', hex: '#FCE0CE', shade: '#E6BFA7' },
  { id: 'warm-ivory', hex: '#F3C8A8', shade: '#D7A480' },
  { id: 'honey', hex: '#DDA278', shade: '#BC8158' },
  { id: 'caramel', hex: '#B87A52', shade: '#965E3B' },
  { id: 'espresso', hex: '#7D4E38', shade: '#5D3624' }
];

export const HAIR_COLORS = [
  { id: 'espresso', hex: '#3B2820', highlight: '#5C4033' },
  { id: 'chestnut', hex: '#6E3F29', highlight: '#91573B' },
  { id: 'honey-blonde', hex: '#C69553', highlight: '#E2B676' },
  { id: 'berry', hex: '#8A3B4F', highlight: '#B0556D' },
  { id: 'midnight', hex: '#23283B', highlight: '#3F4766' },
  { id: 'matcha-dye', hex: '#5D7B61', highlight: '#7E9E82' }
];

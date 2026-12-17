// 24 templates, data-driven: 8 layouts x parameterized palettes/decor.
// No hand-drawn template images — common/render.js draws every template on
// canvas from this data, so adding/recoloring a template is a data change.
// Free: 4. Pro-locked: 20 (incl. 4 New Year for post-Christmas life).

export const CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'free', name: 'Free' },
  { id: 'classic', name: 'Classic' },
  { id: 'cute', name: 'Cute' },
  { id: 'family', name: 'Family & Pets' },
  { id: 'premium', name: 'Premium' },
  { id: 'newyear', name: 'New Year' }
]

// layout: classic | frame | polaroid | arch | split | circle | postcard | minimal
// pattern: snow | stars | dots | none
const T = (id, name, category, layout, free, colors, deco, headline, pattern) =>
  ({ id, name, category, layout, free, colors, deco, headline, pattern })

export const TEMPLATES = [
  // ---- Free (4) ----
  T('classic-red', 'Classic Red', 'classic', 'classic', true,
    { bg: '#8f1020', panel: '#a31626', accent: '#f2c14e', text: '#ffffff', muted: '#f6d9dc' },
    ['🎄', '⭐'], 'Merry Christmas', 'snow'),
  T('evergreen', 'Evergreen', 'classic', 'arch', true,
    { bg: '#0e3b2e', panel: '#14532d', accent: '#e8c766', text: '#ffffff', muted: '#cfe8d8' },
    ['🌲', '🔔'], 'Merry Christmas', 'snow'),
  T('snow-night', 'Snow Night', 'classic', 'frame', true,
    { bg: '#16264d', panel: '#1e3468', accent: '#bcd6ff', text: '#ffffff', muted: '#d7e5ff' },
    ['❄️', '🌙'], 'Warmest Wishes', 'snow'),
  T('santa-fun', 'Santa Fun', 'cute', 'polaroid', true,
    { bg: '#fff4e5', panel: '#ffffff', accent: '#c8102e', text: '#7a1020', muted: '#a35a63' },
    ['🎅', '🎁'], 'Ho Ho Ho!', 'dots'),

  // ---- Classic (4 more, Pro) ----
  T('red-gold', 'Red & Gold', 'classic', 'frame', false,
    { bg: '#6d0a18', panel: '#8f1020', accent: '#f2c14e', text: '#ffffff', muted: '#f3d9a4' },
    ['🎄', '✨'], 'Merry Christmas', 'stars'),
  T('green-gold', 'Green & Gold', 'classic', 'classic', false,
    { bg: '#0a2e23', panel: '#0e3b2e', accent: '#e8c766', text: '#ffffff', muted: '#cfe8d8' },
    ['🌲', '⭐'], 'Season’s Greetings', 'stars'),
  T('fireside', 'Fireside Glow', 'classic', 'split', false,
    { bg: '#3d1d12', panel: '#572a18', accent: '#ffb26b', text: '#fff3e6', muted: '#e8c9ae' },
    ['🔥', '🕯️'], 'Cozy Christmas', 'dots'),
  T('winter-town', 'Winter Town', 'classic', 'postcard', false,
    { bg: '#eaf2fb', panel: '#ffffff', accent: '#2b5ea7', text: '#1d3a5f', muted: '#5b7ba3' },
    ['🏠', '❄️'], 'Greetings From Winter', 'snow'),

  // ---- Cute / kids (4 more, Pro) ----
  T('reindeer', 'Reindeer', 'cute', 'circle', false,
    { bg: '#fdf0e2', panel: '#ffffff', accent: '#b45a2d', text: '#6d3410', muted: '#a9764f' },
    ['🦌', '🔔'], 'Merry & Bright', 'dots'),
  T('gingerbread', 'Gingerbread', 'cute', 'classic', false,
    { bg: '#7a3b16', panel: '#8f4a1f', accent: '#ffd9a0', text: '#ffffff', muted: '#f3d7b8' },
    ['🍪', '🍬'], 'Sweet Christmas', 'dots'),
  T('snowman', 'Snowman', 'cute', 'arch', false,
    { bg: '#dceefc', panel: '#ffffff', accent: '#e4572e', text: '#1d4e6b', muted: '#5b87a3' },
    ['⛄', '❄️'], 'Let It Snow', 'snow'),
  T('pink-christmas', 'Pink Christmas', 'cute', 'polaroid', false,
    { bg: '#fde7f0', panel: '#ffffff', accent: '#e75480', text: '#8c2450', muted: '#c06a8d' },
    ['🎀', '✨'], 'Merry Pinkmas', 'stars'),

  // ---- Family / couple / pets (4, Pro) ----
  T('family-photo', 'Family Photo', 'family', 'classic', false,
    { bg: '#274156', panel: '#314f68', accent: '#f2c14e', text: '#ffffff', muted: '#cfdde9' },
    ['👨‍👩‍👧', '🎄'], 'From Our Family', 'snow'),
  T('couple', 'Couple', 'family', 'arch', false,
    { bg: '#4a1030', panel: '#5e173f', accent: '#f4b8c1', text: '#ffffff', muted: '#ecc9d4' },
    ['💑', '🌿'], 'Merry Christmas, Love', 'stars'),
  T('pet-christmas', 'Pet Christmas', 'family', 'circle', false,
    { bg: '#e9f5e4', panel: '#ffffff', accent: '#3e7c3a', text: '#27511f', muted: '#6d9468' },
    ['🐾', '🎄'], 'Paw-some Christmas', 'dots'),
  T('party', 'Friends Party', 'family', 'split', false,
    { bg: '#241447', panel: '#32205f', accent: '#ffd166', text: '#ffffff', muted: '#d3c8f2' },
    ['🥳', '🎉'], 'Party Time!', 'stars'),

  // ---- Premium (4, Pro) ----
  T('black-gold', 'Black & Gold', 'premium', 'frame', false,
    { bg: '#101014', panel: '#1a1a20', accent: '#d4af37', text: '#ffffff', muted: '#cbbd8f' },
    ['✨', '🎄'], 'Merry Christmas', 'stars'),
  T('champagne', 'Champagne', 'premium', 'minimal', false,
    { bg: '#f7ecd7', panel: '#fffaf0', accent: '#b08d3e', text: '#5c4514', muted: '#97804f' },
    ['🥂', '✨'], 'Cheers to Christmas', 'dots'),
  T('minimal-white', 'Minimal White', 'premium', 'minimal', false,
    { bg: '#ffffff', panel: '#fafafa', accent: '#c8102e', text: '#1c1c22', muted: '#8a8a93' },
    ['🌿'], 'Merry Christmas', 'none'),
  T('vintage-postcard', 'Vintage Postcard', 'premium', 'postcard', false,
    { bg: '#efe3cb', panel: '#fbf5e6', accent: '#9c4a1f', text: '#5e3418', muted: '#93755a' },
    ['✉️', '🎄'], 'Christmas Post', 'dots'),

  // ---- New Year (4, Pro) — extends life past Dec 25 ----
  T('newyear-gold', 'New Year Gold', 'newyear', 'classic', false,
    { bg: '#14141c', panel: '#1e1e2a', accent: '#f2c14e', text: '#ffffff', muted: '#d8cfae' },
    ['🎆', '🥂'], 'Happy New Year', 'stars'),
  T('fireworks', 'Fireworks', 'newyear', 'frame', false,
    { bg: '#0d1b3e', panel: '#16264d', accent: '#7fd1ff', text: '#ffffff', muted: '#c3dcff' },
    ['🎇', '✨'], 'Happy New Year', 'stars'),
  T('countdown-2027', '2027 Countdown', 'newyear', 'split', false,
    { bg: '#2a0a3d', panel: '#3a1254', accent: '#ffcf5c', text: '#ffffff', muted: '#dec9f2' },
    ['⏳', '🎉'], 'Hello 2027', 'stars'),
  T('winter-wishes', 'Winter Wishes', 'newyear', 'arch', false,
    { bg: '#e8f1f8', panel: '#ffffff', accent: '#3a7ca5', text: '#1d4356', muted: '#5f87a0' },
    ['❄️', '🕊️'], 'Winter Wishes', 'snow')
]

export const templateById = (id) => TEMPLATES.find(t => t.id === id) || TEMPLATES[0]
export const templatesInCategory = (cat) => {
  if (!cat || cat === 'all') return TEMPLATES
  if (cat === 'free') return TEMPLATES.filter(t => t.free)
  return TEMPLATES.filter(t => t.category === cat)
}

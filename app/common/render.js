import { EXPORT_WIDTH as W, EXPORT_HEIGHT as H } from './config.js'
import { styleById } from './ai.js'

// Canvas card renderer. Draws a 1080x1350 (4:5) card from template data:
// background, pattern, photo (cover-cropped into the layout area), local
// style tint, decor, headline, greeting, signature, optional watermark.
// Pure local drawing — no network, works with or without the AI backend.

// Deterministic pseudo-random so preview and export match.
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}
function seedOf(str) {
  let h = 7
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100000
  return h
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.lineTo(x + w - rr, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr)
  ctx.lineTo(x + w, y + h - rr)
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  ctx.lineTo(x + rr, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr)
  ctx.lineTo(x, y + rr)
  ctx.quadraticCurveTo(x, y, x + rr, y)
  ctx.closePath()
}

// Photo area + text anchor per layout.
function geometry(layout) {
  switch (layout) {
    case 'frame':
      return { photo: { x: 0, y: 0, w: W, h: H, r: 0 }, textX: W / 2, headlineY: H - 330, greetingW: 880, align: 'center', overlay: true }
    case 'polaroid':
      return { photo: { x: 110, y: 100, w: 860, h: 800, r: 12 }, textX: W / 2, headlineY: 1010, greetingW: 820, align: 'center', panel: { x: 64, y: 56, w: 952, h: 1238, r: 20 } }
    case 'arch':
      return { photo: { x: 150, y: 80, w: 780, h: 800, r: 390 }, textX: W / 2, headlineY: 985, greetingW: 860, align: 'center', arch: true }
    case 'split':
      return { photo: { x: 0, y: 0, w: 590, h: H, r: 0 }, textX: 835, headlineY: 470, greetingW: 400, align: 'center' }
    case 'circle':
      return { photo: { x: 210, y: 110, w: 660, h: 660, r: 330 }, textX: W / 2, headlineY: 880, greetingW: 860, align: 'center', circle: true }
    case 'postcard':
      return { photo: { x: 90, y: 90, w: 900, h: 700, r: 16 }, textX: 120, headlineY: 905, greetingW: 780, align: 'left', panel: { x: 48, y: 48, w: 984, h: 1254, r: 18 }, stamp: true }
    case 'minimal':
      return { photo: { x: 230, y: 120, w: 620, h: 620, r: 8 }, textX: W / 2, headlineY: 860, greetingW: 780, align: 'center' }
    case 'classic':
    default:
      return { photo: { x: 90, y: 90, w: 900, h: 740, r: 36 }, textX: W / 2, headlineY: 950, greetingW: 880, align: 'center' }
  }
}

function drawPattern(ctx, template) {
  if (!template.pattern || template.pattern === 'none') return
  const rand = seeded(seedOf(template.id))
  const count = template.pattern === 'snow' ? 130 : template.pattern === 'stars' ? 80 : 70
  for (let i = 0; i < count; i++) {
    const x = rand() * W
    const y = rand() * H
    const r = 2 + rand() * (template.pattern === 'snow' ? 6 : 4)
    ctx.setGlobalAlpha(0.18 + rand() * 0.5)
    ctx.setFillStyle('#ffffff')
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.setGlobalAlpha(1)
}

function drawPhoto(ctx, geo, opts) {
  const p = geo.photo
  ctx.save()
  if (geo.circle) {
    ctx.beginPath()
    ctx.arc(p.x + p.w / 2, p.y + p.h / 2, p.w / 2, 0, Math.PI * 2)
    ctx.clip()
  } else if (geo.arch) {
    ctx.beginPath()
    ctx.moveTo(p.x, p.y + p.h)
    ctx.lineTo(p.x, p.y + p.w / 2)
    ctx.arc(p.x + p.w / 2, p.y + p.w / 2, p.w / 2, Math.PI, 0)
    ctx.lineTo(p.x + p.w, p.y + p.h)
    ctx.closePath()
    ctx.clip()
  } else if (p.r > 0) {
    roundRectPath(ctx, p.x, p.y, p.w, p.h, p.r)
    ctx.clip()
  }

  if (opts.photoPath && opts.imgW && opts.imgH) {
    // Cover-crop: scale source so it fills the photo area, crop overflow.
    const scale = Math.max(p.w / opts.imgW, p.h / opts.imgH)
    const sw = p.w / scale
    const sh = p.h / scale
    const sx = (opts.imgW - sw) / 2
    const sy = (opts.imgH - sh) / 2
    try {
      ctx.drawImage(opts.photoPath, sx, sy, sw, sh, p.x, p.y, p.w, p.h)
    } catch (e) {
      ctx.drawImage(opts.photoPath, p.x, p.y, p.w, p.h)
    }
  } else {
    // No photo yet: festive placeholder so template-only cards still export.
    ctx.setFillStyle(opts.template.colors.panel)
    ctx.fillRect(p.x, p.y, p.w, p.h)
    ctx.setTextAlign('center')
    ctx.setFontSize(220)
    ctx.fillText(opts.template.deco[0] || '🎄', p.x + p.w / 2, p.y + p.h / 2 + 60)
    ctx.setFillStyle(opts.template.colors.muted)
    ctx.setFontSize(40)
    ctx.fillText('Add your photo', p.x + p.w / 2, p.y + p.h / 2 + 170)
  }

  const tint = styleById(opts.styleId).tint
  if (tint && opts.photoPath) {
    ctx.setFillStyle(tint)
    ctx.fillRect(p.x, p.y, p.w, p.h)
  }
  ctx.restore()

  // Accent border around the photo area (skip full-bleed layouts).
  if (p.r > 0 && !geo.circle && !geo.arch) {
    roundRectPath(ctx, p.x, p.y, p.w, p.h, p.r)
    ctx.setStrokeStyle(opts.template.colors.accent)
    ctx.setLineWidth(6)
    ctx.stroke()
  }
  if (geo.circle) {
    ctx.beginPath()
    ctx.arc(p.x + p.w / 2, p.y + p.h / 2, p.w / 2, 0, Math.PI * 2)
    ctx.setStrokeStyle(opts.template.colors.accent)
    ctx.setLineWidth(8)
    ctx.stroke()
  }
}

function wrapText(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  for (const word of words) {
    const trial = line ? line + ' ' + word : word
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line)
      line = word
      if (lines.length >= maxLines) break
    } else {
      line = trial
    }
  }
  if (line && lines.length < maxLines) lines.push(line)
  return lines
}

function setFont(ctx, size, weight) {
  ctx.setFontSize(size)
  try { ctx.font = `${weight || 'normal'} ${size}px Georgia, 'Times New Roman', serif` } catch (e) { /* app canvas may ignore */ }
}

// opts: { template, photoPath, imgW, imgH, styleId, headline, greeting,
//         signature, watermark, stickers }
export function drawCard(ctx, opts) {
  const t = opts.template
  const geo = geometry(t.layout)
  const c = t.colors

  ctx.setFillStyle(c.bg)
  ctx.fillRect(0, 0, W, H)
  drawPattern(ctx, t)

  if (geo.panel) {
    roundRectPath(ctx, geo.panel.x, geo.panel.y, geo.panel.w, geo.panel.h, geo.panel.r)
    ctx.setFillStyle(c.panel)
    ctx.fill()
  }

  drawPhoto(ctx, geo, opts)

  if (geo.overlay) {
    // Readability panel over the full-bleed photo.
    ctx.setGlobalAlpha(0.55)
    ctx.setFillStyle('#000000')
    ctx.fillRect(0, H - 430, W, 430)
    ctx.setGlobalAlpha(1)
    ctx.setStrokeStyle(c.accent)
    ctx.setLineWidth(5)
    ctx.strokeRect(36, 36, W - 72, H - 72)
  }
  if (geo.stamp) {
    ctx.setTextAlign('center')
    ctx.setFontSize(84)
    ctx.fillText('🎄', W - 150, 190)
  }

  // Decor / stickers
  if (opts.stickers !== false && t.deco && t.deco.length) {
    ctx.setFontSize(72)
    ctx.setTextAlign('center')
    ctx.fillText(t.deco[0], 96, 120)
    if (t.deco[1]) ctx.fillText(t.deco[1], W - 96, 120)
  }

  const align = geo.align
  ctx.setTextAlign(align)
  const textX = geo.textX

  // Headline
  setFont(ctx, t.layout === 'split' ? 64 : 78, 'bold')
  ctx.setFillStyle(geo.overlay ? '#ffffff' : c.text)
  const headlineLines = wrapText(ctx, opts.headline || t.headline, geo.greetingW, 2)
  let y = geo.headlineY
  headlineLines.forEach((line) => { ctx.fillText(line, textX, y); y += 88 })

  // Accent divider
  const divW = 140
  ctx.setFillStyle(c.accent)
  ctx.fillRect(align === 'left' ? textX : textX - divW / 2, y - 58, divW, 6)

  // Greeting
  setFont(ctx, 42, 'normal')
  ctx.setFillStyle(geo.overlay ? '#f2f2f2' : c.muted)
  const greetingLines = wrapText(ctx, opts.greeting || '', geo.greetingW, 4)
  y += 6
  greetingLines.forEach((line) => { ctx.fillText(line, textX, y); y += 58 })

  // Signature
  if (opts.signature) {
    setFont(ctx, 40, 'italic')
    ctx.setFillStyle(geo.overlay ? '#ffffff' : c.text)
    ctx.fillText('— ' + opts.signature, textX, Math.min(y + 26, H - 64))
  }

  // Free-tier watermark
  if (opts.watermark) {
    ctx.setGlobalAlpha(0.85)
    ctx.setFillStyle('rgba(0,0,0,0.45)')
    ctx.fillRect(0, H - 62, W, 62)
    ctx.setGlobalAlpha(1)
    ctx.setFillStyle('#ffffff')
    ctx.setTextAlign('center')
    ctx.setFontSize(32)
    ctx.fillText('Made with MerryCard', W / 2, H - 22)
  }
}

export function exportCard(canvasId, destWidth) {
  const ratio = H / W
  return new Promise((resolve, reject) => {
    uni.canvasToTempFilePath({
      canvasId,
      x: 0,
      y: 0,
      width: W,
      height: H,
      destWidth,
      destHeight: Math.round(destWidth * ratio),
      fileType: 'jpg',
      quality: 0.92,
      success: (res) => resolve(res.tempFilePath),
      fail: reject
    })
  })
}

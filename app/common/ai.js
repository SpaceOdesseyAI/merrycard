import { AI_STYLE_ENDPOINT, AI_GREETING_ENDPOINT } from './config.js'
import { randomGreeting } from './greetings.js'
import { isPro } from './store.js'

// Local photo styles: tint overlays drawn by render.js. Always available,
// no network, no cost — this is the fallback that keeps the full flow
// working when the AI backend is not configured or fails.
export const PHOTO_STYLES = [
  { id: 'original', name: 'Original', tint: null },
  { id: 'warm', name: 'Warm Glow', tint: 'rgba(255,150,60,0.16)' },
  { id: 'snowy', name: 'Snowy', tint: 'rgba(140,190,255,0.18)' },
  { id: 'golden', name: 'Golden', tint: 'rgba(242,193,78,0.20)' },
  { id: 'vintage', name: 'Vintage', tint: 'rgba(160,110,60,0.22)' },
  { id: 'pink', name: 'Pink', tint: 'rgba(255,140,180,0.16)' }
]
export const styleById = (id) => PHOTO_STYLES.find(s => s.id === id) || PHOTO_STYLES[0]

// Server AI styles (image-to-image). Only shown in UI when
// AI_STYLE_ENDPOINT is configured; the backend relay holds the API key.
// Expected backend contract:
//   POST multipart: file=<photo>, style=<id>
//   200 JSON: { "imageUrl": "https://..." }
export const AI_STYLES = [
  { id: 'santa-hat', name: '🎅 Santa Hat' },
  { id: 'snow-scene', name: '❄️ Snow Scene' },
  { id: 'fireplace', name: '🔥 Fireplace' },
  { id: 'christmas-tree', name: '🎄 By the Tree' }
]
export const aiStyleEnabled = () => !!AI_STYLE_ENDPOINT
export const aiGreetingEnabled = () => !!AI_GREETING_ENDPOINT

export function stylizePhoto(filePath, styleId) {
  return new Promise((resolve, reject) => {
    if (!isPro()) return reject(new Error('AI styles are a Pro feature.'))
    if (!AI_STYLE_ENDPOINT) return reject(new Error('AI style is not configured.'))
    uni.uploadFile({
      url: AI_STYLE_ENDPOINT,
      filePath,
      name: 'file',
      formData: { style: styleId },
      timeout: 60000,
      success: (res) => {
        try {
          const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data
          if (res.statusCode >= 200 && res.statusCode < 300 && data && data.imageUrl) {
            resolve(data.imageUrl)
          } else {
            reject(new Error('AI style failed. Please try again.'))
          }
        } catch (e) {
          reject(new Error('AI style failed. Please try again.'))
        }
      },
      fail: () => reject(new Error('Network error. Your photo is unchanged.'))
    })
  })
}

// Greeting generation with local-library fallback. Never rejects:
// worst case the user gets a library greeting.
export function generateGreeting(tone) {
  if (!AI_GREETING_ENDPOINT || !isPro()) return Promise.resolve(randomGreeting(tone))
  return new Promise((resolve) => {
    uni.request({
      url: AI_GREETING_ENDPOINT,
      method: 'POST',
      data: { tone: tone || 'warm' },
      timeout: 15000,
      success: (res) => {
        const text = res && res.data && res.data.greeting
        resolve(text ? String(text).slice(0, 220) : randomGreeting(tone))
      },
      fail: () => resolve(randomGreeting(tone))
    })
  })
}

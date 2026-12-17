import { FREE_CARD_LIMIT } from './config.js'

const K = {
  freeUsed: 'mc_free_used',
  pro: 'mc_pro',
  proExpiry: 'mc_pro_expiry',
  proPlan: 'mc_pro_plan',
  signature: 'mc_signature'
}
const PERIOD_DAYS = { weekly: 7 }

export const isPro = () => {
  if (!uni.getStorageSync(K.pro)) return false
  if (uni.getStorageSync(K.proPlan) === 'lifetime') return true // only lifetime has no expiry
  const exp = Number(uni.getStorageSync(K.proExpiry) || 0)
  return exp > Date.now() // subscription with missing/invalid expiry = not entitled
}

// plan: 'weekly' | 'lifetime'; fromTs: transaction time (ms) when known (restore).
export const setPro = (v, plan, fromTs) => {
  if (!v) {
    uni.setStorageSync(K.pro, '')
    uni.setStorageSync(K.proExpiry, '')
    uni.setStorageSync(K.proPlan, '')
    return
  }
  uni.setStorageSync(K.pro, 1)
  if (plan) uni.setStorageSync(K.proPlan, plan)
  if (plan === 'lifetime') uni.setStorageSync(K.proExpiry, '')
  else if (PERIOD_DAYS[plan]) {
    const cur = Number(uni.getStorageSync(K.proExpiry) || 0)
    const next = (fromTs || Date.now()) + PERIOD_DAYS[plan] * 86400000
    uni.setStorageSync(K.proExpiry, Math.max(cur, next))
  }
}

export const getProState = () => ({
  hasProMarker: !!uni.getStorageSync(K.pro),
  plan: uni.getStorageSync(K.proPlan) || '',
  expiry: Number(uni.getStorageSync(K.proExpiry) || 0)
})

export const clearExpiredPro = () => {
  const state = getProState()
  if (!state.hasProMarker || state.plan === 'lifetime') return false
  if (state.expiry > Date.now()) return false
  setPro(false)
  return true
}

// Free cards: FREE_CARD_LIMIT watermarked exports, counted only after a
// successful export so a cancelled share never burns a free card.
export const freeUsedCount = () => Number(uni.getStorageSync(K.freeUsed) || 0)
export const freeRemaining = () => Math.max(0, FREE_CARD_LIMIT - freeUsedCount())
export const markFreeCardUsed = () => {
  const next = freeUsedCount() + 1
  uni.setStorageSync(K.freeUsed, next)
  return next
}

export const getSignature = () => uni.getStorageSync(K.signature) || ''
export const setSignature = (v) => uni.setStorageSync(K.signature, v || '')

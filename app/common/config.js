// MerryCard config. Bundle ID com.yuchetech.merrycard and product IDs below
// were confirmed by the user and created in App Store Connect on 2026-12-17:
// App Apple ID 6848577748, both IAPs Ready to Submit (Family Sharing off,
// no trial). Keep in sync with ASC.
export const BUNDLE_ID = 'com.yuchetech.merrycard'
export const PRODUCT_IDS = {
  weekly: 'merrycard.pro.weekly', // auto-renewable subscription, $9.99/week, NO trial
  lifetime: 'merrycard.pro.lifetime' // non-consumable, $19.99 one-time
}
// Display prices must come from Apple requestProduct so currency and region
// always match the actual checkout. Do not add hard-coded fallback prices.
export const TERMS_URL = 'https://ykp.yuchetech.com/merrycard/terms.html'
export const PRIVACY_URL = 'https://ykp.yuchetech.com/merrycard/privacy.html'
export const SUPPORT_URL = 'https://ykp.yuchetech.com/merrycard/support.html'

// AI photo stylization / greeting generation go through OUR backend relay.
// The API key lives on the server only — never put a key in this client.
// Empty endpoint = feature hidden in UI, local filters/greeting library
// carry the full flow (review-safe fallback).
export const AI_STYLE_ENDPOINT = '' // e.g. 'https://ykp.yuchetech.com/merrycard/ai-style'
export const AI_GREETING_ENDPOINT = '' // e.g. 'https://ykp.yuchetech.com/merrycard/ai-greeting'

export const FREE_CARD_LIMIT = 3
export const EXPORT_WIDTH = 1080
export const EXPORT_HEIGHT = 1350
export const FREE_EXPORT_WIDTH = 720 // free exports are watermarked + smaller; Pro = full 1080 HD

<template>
  <view class="page">
    <view class="close" @click="close">✕</view>
    <text class="eyebrow">🎄 MERRYCARD PRO</text>
    <text class="h">{{ headline }}</text>
    <text class="sub">All 24 templates, no watermark, HD export — ready before Christmas.</text>

    <view class="compare card">
      <view class="cmp-head"><text></text><text class="cmp-col">Free</text><text class="cmp-col pro-col">Pro</text></view>
      <view v-for="r in rows" :key="r.label" class="cmp-row">
        <text class="cmp-label">{{ r.label }}</text>
        <text class="cmp-col">{{ r.free === true ? '✓' : (r.free || '—') }}</text>
        <text class="cmp-col pro-col">✓</text>
      </view>
    </view>

    <view class="plan lifetime" :class="{ sel: plan === 'lifetime' }" @click="plan = 'lifetime'">
      <text class="badge">BEST VALUE</text>
      <view class="plan-main">
        <text class="plan-name">Lifetime</text>
        <text class="plan-price">{{ prices.lifetime }}<text class="per"> once</text></text>
      </view>
      <text class="plan-note">One-time purchase. Yours forever, no subscription.</text>
    </view>
    <view class="plan" :class="{ sel: plan === 'weekly' }" @click="plan = 'weekly'">
      <view class="plan-main">
        <text class="plan-name">Weekly</text>
        <text class="plan-price">{{ prices.weekly }}<text class="per">/week</text></text>
      </view>
      <text class="plan-note">Flexible for the holiday week. No free trial.</text>
    </view>

    <view class="btn-primary cta" @click="buy">{{ ctaText }}</view>
    <text class="muted cta-note">{{ ctaNote }}</text>

    <view class="legal">
      <text class="legal-t" v-if="productsReady">
        Weekly plan is {{ prices.weekly }}/week with no free trial and auto-renews unless cancelled at least
        24 hours before the current period ends. Manage or cancel anytime in iPhone Settings &gt; your name
        &gt; Subscriptions. Payment is charged to your Apple ID. Lifetime is a one-time purchase, not a subscription.
      </text>
      <text class="legal-t" v-else>
        Prices are loaded from the App Store before purchase. The weekly plan has no free trial and auto-renews
        unless cancelled at least 24 hours before the current period ends. Manage or cancel anytime in iPhone
        Settings &gt; your name &gt; Subscriptions. Payment is charged to your Apple ID. Lifetime is a one-time
        purchase, not a subscription.
      </text>
      <view class="legal-links">
        <text class="link" @click="restore">Restore Purchases</text>
        <text class="link" @click="open(terms)">Terms of Use</text>
        <text class="link" @click="open(privacy)">Privacy Policy</text>
      </view>
    </view>
  </view>
</template>
<script>
import { loadProducts, purchase, restoreDetailed } from '../../common/iap.js'
import { TERMS_URL, PRIVACY_URL } from '../../common/config.js'
export default {
  data() {
    return {
      plan: 'lifetime', busy: false, productsReady: false, productsLoading: true,
      prices: { weekly: '—', lifetime: '—' }, from: '', terms: TERMS_URL, privacy: PRIVACY_URL,
      rows: [
        { label: 'Christmas templates', free: '4 of 24' },
        { label: 'All 24 templates incl. New Year', free: false },
        { label: 'No watermark', free: false },
        { label: 'HD export (1080 × 1350)', free: false },
        { label: 'Unlimited cards', free: false },
        { label: 'AI Christmas styling', free: false },
        { label: 'Greeting ideas', free: true }
      ]
    }
  },
  computed: {
    headline() {
      if (this.from === 'ai-style') return 'AI styling is a Pro feature.'
      if (this.from === 'after-free' || this.from === 'free-limit') return 'Your cards deserve the full set.'
      if (this.from && this.from !== 'home' && this.from !== 'settings') return `Unlock ${this.from} and every template.`
      return 'Make this Christmas unforgettable.'
    },
    ctaText() {
      if (this.productsLoading) return 'Loading App Store prices…'
      if (!this.productsReady) return 'Prices unavailable — tap to retry'
      if (this.plan === 'lifetime') return `Get Lifetime — ${this.prices.lifetime}`
      return `Subscribe — ${this.prices.weekly}/week`
    },
    ctaNote() {
      if (!this.productsReady) return 'Checkout opens only after Apple returns both prices.'
      if (this.plan === 'lifetime') return 'Pay once, yours forever. No auto-renewal.'
      return 'Auto-renews weekly. Cancel anytime in Settings.'
    }
  },
  async onLoad(q) {
    this.from = decodeURIComponent(q.from || '')
    await this.refreshProducts()
  },
  methods: {
    async refreshProducts() {
      this.productsLoading = true
      try {
        const result = await loadProducts()
        this.prices = result.prices
        this.productsReady = result.ready
        return result.ready
      } finally {
        this.productsLoading = false
      }
    },
    close() { uni.navigateBack({ fail: () => uni.switchTab({ url: '/pages/home/home' }) }) },
    open(url) {
      // #ifdef APP-PLUS
      plus.runtime.openURL(url)
      // #endif
      // #ifndef APP-PLUS
      uni.showToast({ title: url, icon: 'none' })
      // #endif
    },
    async buy() {
      if (this.busy) return
      if (!this.productsReady) {
        await this.refreshProducts()
        if (!this.productsReady) {
          uni.showToast({ title: 'Prices unavailable. Check your connection and try again.', icon: 'none' })
        }
        return
      }
      this.busy = true
      uni.showLoading({ title: 'Processing…' })
      try {
        await purchase(this.plan)
        uni.hideLoading()
        uni.showToast({ title: 'Welcome to Pro ✨', icon: 'none' })
        setTimeout(() => this.close(), 700)
      } catch (e) {
        uni.hideLoading()
        const msg = (e && (e.errMsg || e.message)) || ''
        if (!/cancel/i.test(msg)) {
          uni.showToast({ title: 'Purchase failed. Please try again or Restore Purchases.', icon: 'none' })
        }
      } finally {
        this.busy = false
      }
    },
    async restore() {
      if (this.busy) return
      this.busy = true
      uni.showLoading({ title: 'Restoring…' })
      try {
        const result = await restoreDetailed()
        uni.hideLoading()
        if (result.owned) {
          uni.showToast({ title: 'Pro restored ✨', icon: 'none' })
          setTimeout(() => this.close(), 700)
        } else {
          uni.showToast({ title: 'No previous purchase found', icon: 'none' })
        }
      } catch (e) {
        uni.hideLoading()
        uni.showToast({ title: 'Restore failed. Please try again.', icon: 'none' })
      } finally {
        this.busy = false
      }
    }
  }
}
</script>
<style>
.page { padding: 54px 16px 40px; position: relative; }
.close { position: absolute; top: 48px; right: 20px; width: 34px; height: 34px; line-height: 34px; text-align: center; border-radius: 50%; background: rgba(0,0,0,.06); color: #8a7a7d; font-size: 16px; }
.eyebrow { color: #c8102e; font-size: 13px; font-weight: 800; letter-spacing: 2px; display: block; text-align: center; }
.h { font-size: 28px; font-weight: 800; display: block; text-align: center; margin-top: 12px; line-height: 1.25; }
.sub { color: #8a7a7d; font-size: 15px; display: block; text-align: center; margin-top: 10px; }
.compare { margin: 24px 0 18px; }
.cmp-head, .cmp-row { display: flex; align-items: center; padding: 7px 0; }
.cmp-head { border-bottom: 1px solid #f3e7e4; padding-bottom: 10px; }
.cmp-label { flex: 1; font-size: 14px; }
.cmp-col { width: 64px; text-align: center; font-size: 13px; color: #8a7a7d; font-weight: 700; }
.cmp-row .cmp-col { font-size: 15px; }
.pro-col { color: #c8102e !important; }
.plan { background: #fff; border: 2px solid #f0e2df; border-radius: 18px; padding: 18px; margin-top: 12px; position: relative; }
.plan.sel { border-color: #c8102e; background: #fff7f7; }
.badge { position: absolute; top: -11px; left: 16px; background: #f2c14e; color: #6d0a18; font-size: 10px; font-weight: 800; padding: 4px 10px; border-radius: 999px; letter-spacing: 1px; }
.plan-main { display: flex; justify-content: space-between; align-items: baseline; }
.plan-name { font-size: 18px; font-weight: 800; }
.plan-price { font-size: 22px; font-weight: 800; color: #c8102e; }
.per { font-size: 13px; font-weight: 600; color: #8a7a7d; }
.plan-note { color: #8a7a7d; font-size: 13px; display: block; margin-top: 6px; }
.cta { margin-top: 24px; }
.cta-note { display: block; text-align: center; margin-top: 10px; }
.legal { margin-top: 26px; }
.legal-t { color: #b3a1a3; font-size: 11px; line-height: 1.55; display: block; }
.legal-links { display: flex; justify-content: center; gap: 22px; margin-top: 16px; }
.link { color: #8a7a7d; font-size: 13px; font-weight: 600; text-decoration: underline; }
</style>

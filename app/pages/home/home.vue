<template>
  <view class="page">
    <view class="hero">
      <text class="hero-emoji">🎄</text>
      <text class="hero-h">Turn your photo into a Christmas card</text>
      <text class="hero-sub">24 festive templates · greetings in one tap · share in seconds</text>
      <view class="btn-primary hero-cta" @click="goTemplates">Create My Card</view>
      <text class="hero-note" v-if="!pro">{{ freeLeft }} free cards left · watermarked</text>
      <text class="hero-note" v-else>✨ MerryCard Pro active — all 24 templates unlocked</text>
    </view>

    <view class="section-head">
      <text class="section-t">Featured templates</text>
      <text class="section-link" @click="goTemplates">See all 24 ›</text>
    </view>
    <scroll-view scroll-x class="rail">
      <view v-for="t in featured" :key="t.id" class="mini" :style="{ background: t.colors.bg }" @click="openTemplate(t)">
        <text class="mini-deco">{{ t.deco[0] }}</text>
        <text class="mini-head" :style="{ color: t.colors.text }">{{ t.headline }}</text>
        <text class="mini-name" :style="{ color: t.colors.muted }">{{ t.name }}</text>
        <text class="lock" v-if="!t.free && !pro">🔒 PRO</text>
        <text class="free-badge" v-else-if="t.free">FREE</text>
      </view>
    </scroll-view>

    <view class="card steps">
      <text class="steps-t">How it works</text>
      <view class="step"><text class="step-n">1</text><text class="step-x">Pick a template and add your photo</text></view>
      <view class="step"><text class="step-n">2</text><text class="step-x">Add a greeting — or let us write one for you</text></view>
      <view class="step"><text class="step-n">3</text><text class="step-x">Export in HD and share with family &amp; friends</text></view>
    </view>

    <view class="pro-banner" v-if="!pro" @click="goPaywall">
      <text class="pro-h">✨ Unlock all 24 templates</text>
      <text class="pro-sub">No watermark · HD export · New Year templates included</text>
      <text class="pro-cta">See Pro ›</text>
    </view>
  </view>
</template>
<script>
import { TEMPLATES } from '../../common/templates.js'
import { isPro, freeRemaining } from '../../common/store.js'
export default {
  data() {
    return { pro: false, freeLeft: 3, featured: TEMPLATES.slice(0, 8) }
  },
  onShow() {
    this.pro = isPro()
    this.freeLeft = freeRemaining()
  },
  methods: {
    goTemplates() { uni.switchTab({ url: '/pages/templates/templates' }) },
    goPaywall() { uni.navigateTo({ url: '/pages/paywall/paywall?from=home' }) },
    openTemplate(t) {
      if (!t.free && !this.pro) {
        uni.navigateTo({ url: '/pages/paywall/paywall?from=' + encodeURIComponent(t.name) })
      } else {
        uni.navigateTo({ url: '/pages/editor/editor?template=' + t.id })
      }
    }
  }
}
</script>
<style>
.page { padding-bottom: 32px; }
.hero { background: linear-gradient(160deg, #a31626, #6d0a18); margin: 14px 16px; border-radius: 24px; padding: 30px 22px; text-align: center; }
.hero-emoji { font-size: 54px; display: block; }
.hero-h { color: #fff; font-size: 26px; font-weight: 800; display: block; margin-top: 12px; line-height: 1.25; }
.hero-sub { color: #f6d9dc; font-size: 14px; display: block; margin-top: 10px; }
.hero-cta { margin-top: 22px; background: #f2c14e; color: #6d0a18; }
.hero-note { color: #f6d9dc; font-size: 13px; display: block; margin-top: 12px; }
.section-head { display: flex; justify-content: space-between; align-items: center; margin: 20px 16px 10px; }
.section-t { font-size: 18px; font-weight: 700; }
.section-link { color: #c8102e; font-size: 14px; font-weight: 600; }
.rail { white-space: nowrap; padding: 0 10px; }
.mini { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; width: 150px; height: 188px; border-radius: 18px; margin: 0 6px; position: relative; vertical-align: top; padding: 14px; box-sizing: border-box; }
.mini-deco { font-size: 44px; }
.mini-head { font-size: 16px; font-weight: 700; text-align: center; margin-top: 10px; white-space: normal; }
.mini-name { font-size: 12px; margin-top: 6px; }
.lock, .free-badge { position: absolute; top: 10px; right: 10px; font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 999px; }
.lock { background: #f2c14e; color: #6d0a18; }
.free-badge { background: #1d9e62; color: #fff; }
.steps-t { font-size: 17px; font-weight: 700; display: block; margin-bottom: 14px; }
.step { display: flex; align-items: center; margin-top: 12px; }
.step-n { width: 28px; height: 28px; line-height: 28px; text-align: center; border-radius: 50%; background: #c8102e; color: #fff; font-weight: 800; font-size: 14px; margin-right: 12px; flex-shrink: 0; }
.step-x { font-size: 15px; }
.pro-banner { background: linear-gradient(150deg, #0e3b2e, #14532d); border-radius: 20px; margin: 0 16px; padding: 22px; text-align: center; }
.pro-h { color: #fff; font-size: 19px; font-weight: 800; display: block; }
.pro-sub { color: #cfe8d8; font-size: 13px; display: block; margin-top: 8px; }
.pro-cta { color: #f2c14e; font-size: 15px; font-weight: 700; display: block; margin-top: 14px; }
</style>

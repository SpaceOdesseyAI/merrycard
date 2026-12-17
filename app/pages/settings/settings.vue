<template>
  <view class="page">
    <view class="card status">
      <text class="status-emoji">{{ pro ? '✨' : '🎄' }}</text>
      <text class="status-h">{{ pro ? 'MerryCard Pro' : 'Free plan' }}</text>
      <text class="muted status-sub" v-if="pro">{{ planLabel }}</text>
      <text class="muted status-sub" v-else>{{ freeLeft }} of 3 free cards left · 4 free templates</text>
      <view class="btn-primary status-cta" v-if="!pro" @click="goPaywall">Unlock All 24 Templates</view>
    </view>

    <view class="card list">
      <view class="row" @click="restore"><text>Restore Purchases</text><text class="chev">›</text></view>
      <view class="row" @click="open(terms)"><text>Terms of Use</text><text class="chev">›</text></view>
      <view class="row" @click="open(privacy)"><text>Privacy Policy</text><text class="chev">›</text></view>
      <view class="row last" @click="open(support)"><text>Support</text><text class="chev">›</text></view>
    </view>

    <text class="version">MerryCard 1.0.0 · Merry Christmas 🎅</text>
  </view>
</template>
<script>
import { TERMS_URL, PRIVACY_URL, SUPPORT_URL } from '../../common/config.js'
import { isPro, freeRemaining, getProState } from '../../common/store.js'
import { restoreDetailed } from '../../common/iap.js'
export default {
  data() {
    return { pro: false, freeLeft: 3, plan: '', terms: TERMS_URL, privacy: PRIVACY_URL, support: SUPPORT_URL }
  },
  computed: {
    planLabel() {
      if (this.plan === 'lifetime') return 'Lifetime · all templates, no watermark, HD export'
      if (this.plan === 'weekly') return 'Weekly · manage or cancel in iPhone Settings › Subscriptions'
      return 'All templates, no watermark, HD export'
    }
  },
  onShow() { this.refresh() },
  methods: {
    refresh() {
      this.pro = isPro()
      this.freeLeft = freeRemaining()
      this.plan = getProState().plan
    },
    goPaywall() { uni.navigateTo({ url: '/pages/paywall/paywall?from=settings' }) },
    open(url) {
      // #ifdef APP-PLUS
      plus.runtime.openURL(url)
      // #endif
      // #ifndef APP-PLUS
      uni.showToast({ title: url, icon: 'none' })
      // #endif
    },
    async restore() {
      uni.showLoading({ title: 'Restoring…' })
      try {
        const result = await restoreDetailed()
        uni.hideLoading()
        this.refresh()
        uni.showToast({
          title: result.owned ? 'Pro restored ✨' : 'No previous purchase found',
          icon: 'none'
        })
      } catch (e) {
        uni.hideLoading()
        uni.showToast({ title: 'Restore failed. Please try again.', icon: 'none' })
      }
    }
  }
}
</script>
<style>
.page { padding: 6px 0 32px; }
.status { text-align: center; padding: 28px 20px; }
.status-emoji { font-size: 46px; display: block; }
.status-h { font-size: 21px; font-weight: 800; display: block; margin-top: 10px; }
.status-sub { display: block; margin-top: 8px; }
.status-cta { margin-top: 20px; }
.list { padding: 6px 20px; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 17px 0; border-bottom: 1px solid #f3e7e4; font-size: 16px; }
.row.last { border-bottom: none; }
.chev { color: #c9b8ba; font-size: 20px; }
.version { display: block; text-align: center; color: #b3a1a3; font-size: 12px; margin-top: 22px; }
</style>

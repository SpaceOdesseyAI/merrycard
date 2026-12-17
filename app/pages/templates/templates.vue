<template>
  <view class="page">
    <text class="head">24 festive templates</text>
    <text class="sub" v-if="!pro">4 free · 20 with Pro · {{ freeLeft }} free cards left</text>
    <text class="sub" v-else>✨ Pro active — every template unlocked</text>

    <scroll-view scroll-x class="chips">
      <text v-for="c in categories" :key="c.id" class="chip" :class="{ sel: cat === c.id }" @click="cat = c.id">{{ c.name }}</text>
    </scroll-view>

    <view class="grid">
      <view v-for="t in list" :key="t.id" class="tpl" :style="{ background: t.colors.bg }" @click="openTemplate(t)">
        <text class="tpl-deco">{{ t.deco[0] }}</text>
        <text class="tpl-head" :style="{ color: t.colors.text }">{{ t.headline }}</text>
        <text class="tpl-name" :style="{ color: t.colors.muted }">{{ t.name }}</text>
        <text class="lock" v-if="!t.free && !pro">🔒 PRO</text>
        <text class="free-badge" v-else-if="t.free">FREE</text>
      </view>
    </view>
  </view>
</template>
<script>
import { CATEGORIES, templatesInCategory } from '../../common/templates.js'
import { isPro, freeRemaining } from '../../common/store.js'
export default {
  data() {
    return { cat: 'all', categories: CATEGORIES, pro: false, freeLeft: 3 }
  },
  computed: {
    list() { return templatesInCategory(this.cat) }
  },
  onShow() {
    this.pro = isPro()
    this.freeLeft = freeRemaining()
  },
  methods: {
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
.page { padding: 18px 16px 32px; }
.head { font-size: 24px; font-weight: 800; display: block; }
.sub { color: #8a7a7d; font-size: 14px; display: block; margin-top: 6px; }
.chips { white-space: nowrap; margin: 16px -16px 6px; padding: 0 12px; }
.chip { display: inline-block; padding: 8px 16px; border-radius: 999px; background: #fff; color: #5c4a4d; font-size: 14px; font-weight: 600; margin: 0 4px; }
.chip.sel { background: #c8102e; color: #fff; }
.grid { display: flex; flex-wrap: wrap; justify-content: space-between; }
.tpl { width: 48.5%; height: 230px; border-radius: 18px; margin-top: 14px; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box; }
.tpl-deco { font-size: 52px; }
.tpl-head { font-size: 17px; font-weight: 700; text-align: center; margin-top: 12px; }
.tpl-name { font-size: 12px; margin-top: 6px; }
.lock, .free-badge { position: absolute; top: 10px; right: 10px; font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 999px; }
.lock { background: #f2c14e; color: #6d0a18; }
.free-badge { background: #1d9e62; color: #fff; }
</style>

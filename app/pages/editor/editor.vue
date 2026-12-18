<template>
  <view class="page">
    <view class="canvas-wrap" :style="{ height: wrapH + 'px' }">
      <image v-if="preview" :src="preview" class="preview" mode="aspectFill"></image>
    </view>
    <canvas v-if="canvasOn" canvas-id="cardCanvas" class="card-canvas"></canvas>
    <text class="free-note" v-if="!pro">{{ freeLeft }} free cards left · exports include a watermark</text>
    <text class="free-note pro" v-else>✨ Pro · HD export, no watermark</text>

    <view class="actions">
      <view class="btn-ghost act" @click="choosePhoto">📷 {{ photoPath ? 'Change Photo' : 'Add Photo' }}</view>
      <view class="btn-ghost act" @click="toggleStickers">{{ stickers ? '✨ Stickers On' : 'Stickers Off' }}</view>
    </view>

    <view v-if="aiEnabled">
      <text class="label">AI Christmas style</text>
      <scroll-view scroll-x class="rail">
        <text v-for="s in aiStyles" :key="s.id" class="chip ai" @click="applyAiStyle(s)">{{ s.name }}</text>
      </scroll-view>
    </view>

    <text class="label">Template</text>
    <scroll-view scroll-x class="rail">
      <view v-for="t in templates" :key="t.id" class="mini" :class="{ sel: t.id === template.id }"
        :style="{ background: t.colors.bg }" @click="switchTemplate(t)">
        <text class="mini-deco">{{ t.deco[0] }}</text>
        <text class="mini-name" :style="{ color: t.colors.text }">{{ t.name }}</text>
        <text class="lock" v-if="!t.free && !pro">🔒</text>
      </view>
    </scroll-view>

    <text class="label">Photo style</text>
    <scroll-view scroll-x class="rail">
      <text v-for="s in styles" :key="s.id" class="chip" :class="{ sel: styleId === s.id }" @click="setStyle(s.id)">{{ s.name }}</text>
    </scroll-view>


    <text class="label">Headline</text>
    <input class="field" v-model="headline" maxlength="40" placeholder="Merry Christmas" @input="redrawSoon" />

    <view class="label-row">
      <text class="label inline">Greeting</text>
      <text class="shuffle" @click="shuffleGreeting">🎲 {{ aiGreeting ? 'Generate' : 'Shuffle' }}</text>
    </view>
    <scroll-view scroll-x class="rail">
      <text v-for="tone in tones" :key="tone.id" class="chip" :class="{ sel: greetingTone === tone.id }"
        @click="setTone(tone.id)">{{ tone.name }}</text>
    </scroll-view>
    <textarea class="field area" v-model="greeting" maxlength="220" placeholder="Write your greeting…" @input="redrawSoon" />

    <text class="label">From</text>
    <input class="field" v-model="signature" maxlength="30" placeholder="Your name" @input="onSignature" />

    <view class="export-row">
      <view class="btn-ghost exp" @click="exportAnd('save')">Save</view>
      <view class="btn-primary exp" @click="exportAnd('share')">{{ pro ? 'Share HD Card' : 'Share Card' }}</view>
    </view>
  </view>
</template>
<script>
import { TEMPLATES, templateById } from '../../common/templates.js'
import { GREETING_TONES, randomGreeting } from '../../common/greetings.js'
import { PHOTO_STYLES, AI_STYLES, aiStyleEnabled, aiGreetingEnabled, stylizePhoto, generateGreeting } from '../../common/ai.js'
import { drawCard, exportCard } from '../../common/render.js'
import { EXPORT_WIDTH, FREE_EXPORT_WIDTH } from '../../common/config.js'
import { isPro, freeRemaining, markFreeCardUsed, getSignature, setSignature } from '../../common/store.js'

export default {
  data() {
    const sys = uni.getSystemInfoSync()
    const displayW = sys.windowWidth - 32
    return {
      templates: TEMPLATES,
      template: TEMPLATES[0],
      photoPath: '',
      imgW: 0,
      imgH: 0,
      styleId: 'original',
      styles: PHOTO_STYLES,
      aiStyles: AI_STYLES,
      aiEnabled: aiStyleEnabled(),
      aiGreeting: aiGreetingEnabled(),
      stickers: true,
      headline: '',
      greeting: '',
      greetingTone: 'family',
      tones: GREETING_TONES,
      signature: '',
      pro: false,
      freeLeft: 3,
      busy: false,
      preview: '',
      canvasOn: false,
      redrawTimer: null,
      scale: displayW / EXPORT_WIDTH,
      wrapH: Math.round(displayW * 1.25)
    }
  },
  onLoad(q) {
    this.template = templateById(q.template)
    this.headline = this.template.headline
    this.greetingTone = this.template.category === 'newyear' ? 'new_year' : 'family'
    this.greeting = randomGreeting(this.greetingTone)
    this.signature = getSignature()
  },
  onShow() {
    this.pro = isPro()
    this.freeLeft = freeRemaining()
    // A locked template can only be reached if Pro expired mid-session.
    if (!this.template.free && !this.pro) {
      uni.redirectTo({ url: '/pages/paywall/paywall?from=' + encodeURIComponent(this.template.name) })
      return
    }
    this.$nextTick(() => this.redraw())
  },
  methods: {
    redraw() {
      this.canvasOn = true
      this.$nextTick(() => {
        const ctx = uni.createCanvasContext('cardCanvas', this)
        drawCard(ctx, {
          template: this.template,
          photoPath: this.photoPath,
          imgW: this.imgW,
          imgH: this.imgH,
          styleId: this.styleId,
          headline: this.headline,
          greeting: this.greeting,
          signature: this.signature,
          stickers: this.stickers,
          watermark: !this.pro
        })
        ctx.draw(false, () => {
          uni.canvasToTempFilePath({
            canvasId: 'cardCanvas', destWidth: 540, destHeight: 675,
            success: (r) => { this.preview = r.tempFilePath },
            complete: () => { this.canvasOn = false }
          }, this)
        })
      })
    },
    redrawSoon() {
      clearTimeout(this.redrawTimer)
      this.redrawTimer = setTimeout(() => this.redraw(), 350)
    },
    choosePhoto() {
      uni.showActionSheet({
        itemList: ['Photo Library', 'Camera'],
        success: (r) => this.pickPhoto(r.tapIndex === 1 ? 'camera' : 'album')
      })
    },
    pickPhoto(source) {
      uni.chooseImage({
        count: 1,
        sizeType: ['original'],
        sourceType: [source],
        success: (res) => {
          const path = res.tempFilePaths[0]
          uni.getImageInfo({
            src: path,
            success: (info) => {
              // Bake EXIF orientation so AI upload keeps direction.
              if (info.orientation && info.orientation !== 'up') {
                uni.compressImage({
                  src: path, quality: 90,
                  success: (c) => this.setPhoto(c.tempFilePath),
                  fail: () => this.setPhoto(path)
                })
              } else this.setPhoto(path)
            },
            fail: () => uni.showToast({ title: 'Could not load that photo', icon: 'none' })
          })
        },
        fail: (e) => {
          if (e && !/cancel/i.test(e.errMsg || '')) {
            uni.showToast({ title: source === 'camera' ? 'Camera unavailable. Check permission in Settings.' : 'Could not open photos', icon: 'none' })
          }
        }
      })
    },
    setPhoto(path) {
      uni.getImageInfo({
        src: path,
        success: (info) => {
          this.photoPath = path
          this.imgW = info.width
          this.imgH = info.height
          this.redraw()
        },
        fail: () => uni.showToast({ title: 'Could not load that photo', icon: 'none' })
      })
    },
    switchTemplate(t) {
      if (!t.free && !this.pro) {
        uni.navigateTo({ url: '/pages/paywall/paywall?from=' + encodeURIComponent(t.name) })
        return
      }
      this.template = t
      this.headline = t.headline
      this.redraw()
    },
    setStyle(id) { this.styleId = id; this.redraw() },
    toggleStickers() { this.stickers = !this.stickers; this.redraw() },
    setTone(id) {
      this.greetingTone = id
      this.shuffleGreeting()
    },
    async shuffleGreeting() {
      this.greeting = await generateGreeting(this.greetingTone)
      this.redraw()
    },
    onSignature() {
      setSignature(this.signature)
      this.redrawSoon()
    },
    async applyAiStyle(style) {
      if (!isPro()) {
        uni.navigateTo({ url: '/pages/paywall/paywall?from=ai-style' })
        return
      }
      if (!this.photoPath) {
        uni.showToast({ title: 'Add a photo first', icon: 'none' })
        return
      }
      if (this.busy) return
      this.busy = true
      uni.showLoading({ title: 'Creating AI style…' })
      try {
        const url = await stylizePhoto(this.photoPath, style.id)
        const info = await new Promise((resolve, reject) =>
          uni.getImageInfo({ src: url, success: resolve, fail: reject }))
        this.photoPath = info.path || url
        this.imgW = info.width
        this.imgH = info.height
        this.redraw()
      } catch (e) {
        uni.showToast({ title: e.message || 'AI style failed', icon: 'none' })
      } finally {
        this.busy = false
        uni.hideLoading()
      }
    },
    async exportAnd(action) {
      if (this.busy) return
      if (!this.pro && freeRemaining() <= 0) {
        uni.navigateTo({ url: '/pages/paywall/paywall?from=free-limit' })
        return
      }
      this.busy = true
      try {
        this.redraw()
        await new Promise(r => setTimeout(r, 600)) // preview renders, canvas unmounts
        this.canvasOn = true
        await new Promise(r => this.$nextTick(r))
        const ctx2 = uni.createCanvasContext('cardCanvas', this)
        drawCard(ctx2, { template: this.template, photoPath: this.photoPath, imgW: this.imgW, imgH: this.imgH, styleId: this.styleId, headline: this.headline, greeting: this.greeting, signature: this.signature, stickers: this.stickers, watermark: !this.pro })
        await new Promise(r => ctx2.draw(false, r))
        const filePath = await exportCard('cardCanvas', this.pro ? EXPORT_WIDTH : FREE_EXPORT_WIDTH)
        this.canvasOn = false
        if (action === 'save') {
          await new Promise((resolve, reject) =>
            uni.saveImageToPhotosAlbum({ filePath, success: resolve, fail: reject }))
          uni.showToast({ title: 'Saved to Photos 🎄', icon: 'none' })
        } else {
          await new Promise((resolve, reject) =>
            uni.shareWithSystem({
              type: 'image',
              imageUrl: filePath,
              success: resolve,
              fail: reject
            }))
        }
        this.afterSuccessfulExport()
      } catch (e) {
        const msg = (e && e.errMsg) || ''
        if (!/cancel/i.test(msg)) {
          uni.showToast({ title: 'Export failed. Please try again.', icon: 'none' })
        }
      } finally {
        this.busy = false
      }
    },
    afterSuccessfulExport() {
      if (this.pro) return
      const used = markFreeCardUsed()
      this.freeLeft = freeRemaining()
      if (used >= 3) {
        // Paywall right after the 3rd free result.
        setTimeout(() => {
          uni.showModal({
            title: 'That was your last free card 🎄',
            content: 'Unlock all 24 templates, remove the watermark, and export in HD with MerryCard Pro.',
            confirmText: 'See Pro',
            cancelText: 'Later',
            success: (res) => {
              if (res.confirm) uni.navigateTo({ url: '/pages/paywall/paywall?from=after-free' })
            }
          })
        }, 600)
      }
    }
  }
}
</script>
<style>
.page { padding: 16px 16px 40px; }
.canvas-wrap { width: 100%; overflow: hidden; border-radius: 18px; box-shadow: 0 6px 24px rgba(90,10,20,.18); background: #eee; }
.preview { width: 100%; height: 100%; }
.card-canvas { position: fixed; left: -2000px; top: 0; width: 1080px; height: 1350px; }
.free-note { display: block; text-align: center; color: #8a7a7d; font-size: 13px; margin-top: 12px; }
.free-note.pro { color: #b8860b; font-weight: 600; }
.actions { display: flex; gap: 12px; margin-top: 16px; }
.act { flex: 1; }
.label { display: block; font-size: 15px; font-weight: 700; margin: 22px 0 10px; }
.label.inline { margin: 0; }
.label-row { display: flex; justify-content: space-between; align-items: center; margin: 22px 0 10px; }
.shuffle { color: #c8102e; font-weight: 700; font-size: 14px; }
.rail { white-space: nowrap; margin: 0 -16px; padding: 2px 12px; }
.mini { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; width: 84px; height: 105px; border-radius: 12px; margin: 0 4px; position: relative; vertical-align: top; box-sizing: border-box; padding: 8px; }
.mini.sel { border: 3px solid #c8102e; }
.mini-deco { font-size: 28px; }
.mini-name { font-size: 10px; font-weight: 600; text-align: center; white-space: normal; margin-top: 5px; }
.lock { position: absolute; top: 4px; right: 6px; font-size: 12px; }
.chip { display: inline-block; padding: 8px 16px; border-radius: 999px; background: #fff; color: #5c4a4d; font-size: 14px; font-weight: 600; margin: 0 4px; }
.chip.sel { background: #0e3b2e; color: #fff; }
.chip.ai { background: #fff3d6; color: #7a5200; }
.field { background: #fff; border-radius: 14px; padding: 14px 16px; font-size: 16px; width: 100%; box-sizing: border-box; }
.field.area { height: 92px; margin-top: 10px; }
.export-row { display: flex; gap: 12px; margin-top: 28px; }
.exp { flex: 1; }
.export-row .btn-primary { flex: 1.6; }
</style>

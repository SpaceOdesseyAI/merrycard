<script>
import { restoreAuto } from './common/iap.js'
export default {
  onShow() { restoreAuto() },
  onLaunch() {}
}
</script>
<style>
page { background: #fdf6ec; color: #2a1418; font-family: -apple-system, 'SF Pro Text', Helvetica, Arial, sans-serif; }
.card { background: #fff; border-radius: 20px; padding: 20px; margin: 14px 16px; box-shadow: 0 2px 14px rgba(90,10,20,.07); }
.btn-primary { background: #c8102e; color: #fff; border-radius: 16px; font-size: 17px; font-weight: 700; padding: 15px 0; text-align: center; }
.btn-ghost { background: #fff; color: #c8102e; border: 1.5px solid #c8102e; border-radius: 16px; font-size: 16px; font-weight: 600; padding: 13px 0; text-align: center; }
.muted { color: #8a7a7d; font-size: 13px; }
</style>

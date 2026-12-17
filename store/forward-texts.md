# MerryCard 可直接转发文本（2026-12-17 晚更新版）

使用说明（不要转发这一段）：下面两段分别复制发送即可。最新状态：用户已于 2026-12-17 晚明确确认不可逆字段（Bundle ID / IAP 产品 ID / Family Sharing 关闭），Muse 正在用户浏览器 App Store Connect 创建应用记录和两个 IAP（结果未回），ASO 不用重复建。排期已压缩：苹果审核圣诞慢窗口约 12-18/19 起，争取 12-19 上午提交。代码在 `~/workspace/merrycard/app/`，尚未推 GitHub，仓库地址待补、代码包可先发。AI 图生图已决定用猫哥的中转线。

---

## 一、给 ASO 同事

```text
MerryCard 圣诞冲刺项目，排期压缩了，麻烦配合一下：苹果审核圣诞慢窗口大概 12 月 18/19 号就开始，我们争取 12 月 19 日上午提交审核、赶 12 月 25 日圣诞，时间很紧。

产品：MerryCard: Christmas Cards（副标题 Card Maker & Photo Editor）
功能：AI 圣诞照片风格化 + 24 套模板（免费 4 套 + 付费锁定 20 套，含 4 套新年）+ 祝福语生成 + 高清导出。免费做 3 张带水印，第 3 张结果后弹付费墙。
定价：周付 $9.99 无试用（自动续费订阅）/ 终身 $19.99（一次性非消耗型）。

后台记录我们这边正在建，你不用重复建：Bundle ID com.yuchetech.merrycard，IAP 两个产品 ID 是 merrycard.pro.weekly（周付订阅 $9.99，无试用，放订阅组）和 merrycard.pro.lifetime（终身 $19.99，非消耗型，在组外），Family Sharing 都关闭，IAP 显示名 MerryCard Pro Weekly / MerryCard Pro Lifetime。建完我把 App ID 发你。

请你 12 月 18 日做这几件：
1. 用点点数据查美区以下词的热度，查完把热度、ASA 广告主数、前十名评分中位数、精确同名产品数发我一张表：
   christmas card maker / christmas photo editor / christmas card / holiday greeting / santa / xmas / new year wishes / christmas frame / greeting card maker
   这批词我们还没验证过热度，查完再定打词投入和关键词字段要不要调整。名称 MerryCard: Christmas Cards 我们 12-17 查美区 iTunes 无精确同名，最终以 ASC 预留结果为准，我们建记录时一起确认。
2. 类目确认：我们建议主类目 Photo & Video、副类目 Entertainment，你看有没有更合适的，有意见直接说。
3. 元数据包（名称/副标题/关键词 100/100/推广文案/描述/截图文案）我们这边已经写好，12 月 18 日发你，麻烦你核对一遍并准备填后台；真机截图 12 月 18 日出来后一起填，12 月 19 日上午提交审核，麻烦把 18、19 两天的时间留出来。

另外你提醒的苹果审核放假/变慢，具体横幅上写的日期麻烦截图发我确认一下，我们好定最晚提交时间。
```

---

## 二、给猫哥

```text
猫哥，MerryCard 圣诞冲刺项目，排期压缩了：苹果审核圣诞慢窗口大概 12 月 18/19 号就开始，我们争取 12 月 19 日上午提交审核、赶 12 月 25 日圣诞。麻烦你 12 月 18 日打包、sandbox 测内购、出真机截图，18 日晚上之前要拿到能测的 TestFlight 包。

产品：MerryCard: Christmas Cards，AI 圣诞照片风格化 + 24 套模板（免费 4 + 付费锁定 20，含 4 套新年）+ 祝福语生成 + 高清导出。免费 3 张带水印，第 3 张结果后弹付费墙。周付 $9.99 无试用 / 终身 $19.99。
代码在我们这边本地 ~/workspace/merrycard/app/（uni-app 工程，HBuilderX 导入 app/ 目录），还没推 GitHub，仓库地址待补，代码包我可以先发你。
Bundle ID 已定 com.yuchetech.merrycard，IAP 产品 ID merrycard.pro.weekly / merrycard.pro.lifetime，我们这边正在 App Store Connect 建记录和 IAP。

AI 图生图决定用你的中转线，麻烦你确认并准备：
1. 你的中转支持哪个图生图模型？单张成本多少、延迟大概多久？请把模型名、单价、延迟发我。
2. 请在 ykp.yuchetech.com 下加 /merrycard/ 接口做 AI 风格化中转：App 传照片+风格参数，服务端调模型返回图片。Key 只放服务端，绝不进客户端。照片只做临时处理、不保留、不用于训练，要和我们隐私页的承诺一致。
3. AI 风格我们建议 Pro 专属，或者免费用户给 1 次体验；Pro 用户也设每日封顶防成本失控。具体额度请你按中转单价给个建议（比如每天多少张成本可控），我们再定。
4. Terms/Privacy/Support 三页我们写好了，请部署到 ykp.yuchetech.com/merrycard/ 下面（terms.html / privacy.html / support.html），部署方式和 TonePurge 一样，部署完把三个链接发我确认能打开。

打包准备：
1. DCloud 用你的账号新建一个应用拿新的 appid，不要复用 TonePurge 的 appid，代码里现在是占位符 __UNI__MERRYCARD_PLACEHOLDER。拿到后把 appid 发我写回代码（或者你直接写回 manifest 并提交）。
2. iOS 证书和描述文件对应 Bundle ID com.yuchetech.merrycard。

12 月 18 日打包后请真机测这一套清单，测完逐项回我结果：
- 选图（相册+拍照）、套 24 套模板逐套预览、改祝福语和署名、导出 1080×1350 高清图、系统分享表分享
- 免费逻辑：前 3 张带水印，第 3 张结果后弹付费墙；点带锁模板弹付费墙；分享表点取消会不会误扣免费次数
- Sandbox 内购：周付和终身两档都能买、价格显示正确（本地化价格）、买完去水印+20 套解锁、恢复购买正常、续订后权限延期正常（用 sandbox 账号，不要用主 Apple ID）
- AI 风格化走你的中转：延迟多久、失败时本地滤镜/贴纸兜底能不能完整出图、断网时模板导出分享是否正常
- 照片权限拒绝后有没有引导去设置打开
- 付费墙两档价格和自动续费/取消小字是否完整显示

截图：真机截 1179×2556 共 6 张（首页模板、模板列表、AI 编辑、祝福语编辑、成品分享、付费墙），保留真机状态栏（时间/信号/Wi-Fi/电量），只去掉 TestFlight 标识。IAP 审核截图单独截付费墙上下两半，要包含小字。

打包如果报错，把失败阶段、HBuilderX 版本、完整报错日志发我，不要只发截图。12 月 19 日上午要提交审核，麻烦了。
```

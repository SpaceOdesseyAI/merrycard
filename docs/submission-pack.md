# MerryCard 提交审核资料包（2026-12-17 晚备齐，目标 2026-12-18 提交）

已确认状态：App Store Connect App Apple ID `6848577748`，Bundle ID `com.yuchetech.merrycard`，SKU `merrycard001`；周付 `merrycard.pro.weekly` $9.99/周自动续订无试用、终身 `merrycard.pro.lifetime` $19.99 非消耗型，Family Sharing 关闭，175 地区，两 IAP 状态 Ready to Submit（审核截图未传）；元数据包见 `store/app-store-metadata-EN.md`；三页源文件在 `web-pages/`，待部署到 `ykp.yuchetech.com/merrycard/`；AI 图生图走中转线，模型/单价/延迟待确认。

## 1. 缺口清单

| 项目 | 状态 | 负责人 | 何时 |
|---|---|---|---|
| 构建包（TestFlight/正式构建上传 ASC） | 未打包；代码骨架完成，DCloud appid 仍为占位符需换真实 appid | 猫哥 | 12-18 打包+sandbox+真机测试，18 日晚前出包 |
| 真机截图 1179×2556（6 张，保留状态栏） | 未截；截图文案已备（元数据包 §5） | 猫哥真机截，Muse 核对文案匹配 | 12-18 真机测试时截 |
| IAP 审核截图（付费墙上下两半含小字，周付/终身各一份） | 未传（两 IAP 均缺） | 猫哥截，填后台时上传 | 12-18 截，12-18 提交前传 |
| Icon 定稿 | 已定稿（2026-12-17，圣诞帽+冬青框+家庭照片卡+金星），1024 及各尺寸已替换进 `app/static/` 与 `store/icon-1024.png` | Muse | 已完成 |
| 类目 | Photo & Video（主）+ Entertainment（副），2026-12-18 已定 | 填后台 | 12-18 |
| 点点词热度 | christmas card maker 等词热度未验证；关键词字段已填 100/100 | ASO 同事查点点数据（热度/ASA 广告主/前十评分中位数/精确同名数） | 12-18；只按验证数据调整关键词 |
| AI 接口（中转图生图） | 提示词包已备（`docs/ai-prompts.md`）；中转模型/单价/延迟未确认，接口未接，客户端端点为空时 AI 入口隐藏、本地滤镜兜底 | 猫哥确认并加接口 | 12-18 前确认；若赶不上，提交版须去掉 AI 宣称或确保入口隐藏且文案一致 |
| 三页部署（terms/privacy/support） | 源文件已备，未部署，链接未验证 | 猫哥部署到 `ykp.yuchetech.com/merrycard/` | 12-18，部署后逐个打开验证 |
| App 隐私标签 | 建议答案已备（本文 §2.3，两种情形）；待按最终 AI 数据流定稿 | Muse/ASO 填后台时定 | 12-18 提交前 |
| 年龄分级 | 建议答案已备（本文 §2.2），预计 4+ | 填后台时按问卷填 | 12-18 提交前 |
| 审核备注 | 英文草稿已备（本文 §2.1） | 填后台时粘贴，提交前与真机流程核对 | 12-18 |
| 联系人信息（审核联系人姓名/电话/邮箱） | 已提供（2026-12-18），电话为个人隐私只存本地待办、不入公开仓库，填后台时直接用 | Muse 填后台 | 12-18 提交前 |
| 版权行 | 草稿已备（本文 §2.5） | 填后台时粘贴 | 12-18 |
| 出口合规/加密声明 | 建议答案已备（本文 §2.7）：仅用系统 HTTPS、无自研加密，通常选「不使用非豁免加密」；打包时 Info.plist 声明与后台回答须一致 | 猫哥打包确认 + 填后台 | 12-18 打包时定 |
| 内容权利 | 建议答案已备（本文 §2.7）：模板/文案为自有或生成内容，不含第三方版权内容 | 填后台时确认 | 12-18 |
| 广告标识 IDFA 声明 | 建议答案已备（本文 §2.7）：无广告、无追踪 SDK，不使用 IDFA | 填后台时确认（与隐私标签一致） | 12-18 |
| 元数据填后台（名称/副标题/关键词/推广文案/描述/What's New） | 文案已备（元数据包），未填 | ASO/Muse | 12-18 起填，12-18 提交前齐 |
| 加急审核申请 | 英文草稿已备（本文 §3） | 提交后视审核进度决定是否申请 | 12-18 提交后 |

## 2. 可直接填后台的草稿

### 2.1 审核备注（App Review Notes，英文，粘贴前与真机流程核对）

```text
Hello, and thank you for reviewing MerryCard.

MerryCard turns a user's own photo into a Christmas / New Year greeting card using 24 templates, frames, stickers, Pro AI Christmas photo styling and generated greeting text. No account or login is required; all features can be tested immediately.

Free flow and paywall:
- 4 templates are free. Free users can export their first 3 cards (720px, with a small watermark). The free count is only deducted after a successful save/share.
- After the 3rd free card is exported, the paywall appears. Tapping any template with a lock badge, or trying to export after the free quota is used up, also opens the paywall.
- MerryCard Pro Weekly (US$9.99/week, auto-renewing subscription, no free trial) and MerryCard Pro Lifetime (US$19.99 one-time non-consumable) unlock all 24 templates, remove the watermark and enable HD (1080x1350) export. Prices are loaded from the App Store and shown on the paywall before purchase, together with auto-renewal and cancellation terms. "Restore Purchases" is available on the paywall and in Settings.

How to test:
1. Home > pick a free template > choose a photo from the library or camera > edit the greeting and signature > export or share via the system share sheet.
2. Repeat to export 3 free cards; the paywall appears after the 3rd. Or tap a locked template at any time to see the paywall.
3. Sandbox purchase: buy Weekly or Lifetime on the paywall, then confirm all 24 templates unlock, the watermark is gone and HD export works. Use Restore Purchases to verify restoration.

AI styling and fallback:
- AI Christmas styling is Pro-only: free users tapping an AI style see the paywall and no photo is uploaded. For Pro users, in the editor tap an AI style (Santa Hat, Snow Scene, Fireplace, By the Tree); only then is the selected photo uploaded to our server for processing and the styled image returned; faces and identity are preserved by design. Photos are not retained and not used for training, advertising or tracking.
- If the network or AI service is unavailable, the app falls back to local filters, frames and stickers; card creation and export work fully on device. Greeting generation produces editable text the user can change or delete before exporting (a built-in greeting library works offline).

Privacy: no account, no ads, no tracking. Template editing and export happen on device; a photo leaves the device only when the user explicitly uses AI styling. Privacy policy: https://ykp.yuchetech.com/merrycard/privacy.html
Terms: https://ykp.yuchetech.com/merrycard/terms.html

Time sensitivity: this is a Christmas greeting card app. We are submitting ahead of December 25 so users can send cards before Christmas Day, and we would be grateful for review in time for the holiday. Thank you.
```

注：AI 只给 Pro（2026-12-18 定，备注已写明）。若提交版 AI 接口未接通，删除/改写 AI 段落并同步改副标题、描述与截图文案，不得宣称未上线功能。

### 2.2 年龄分级问卷建议答案

按实际功能（照片贺卡编辑、无用户生成内容社区、无聊天、无网页浏览）：

- 卡通/幻想暴力、写实暴力、性内容/裸露、亵渎/粗俗幽默、恐怖/惊悚题材、赌博（模拟或真实）、酒精/烟草/药物引用、医疗信息：全部「无 / None」。
- 不受限网络访问：否（仅访问自有 AI 接口与苹果服务）。
- 用户生成内容：用户仅编辑自己的照片并经系统分享表导出，App 内无公开 UGC、无社交 feed——按问卷口径如实选择；若问卷问及 UGC/社交功能，答无公开分享社区。
- 预期分级：4+（以问卷计算结果为准）。

### 2.3 App 隐私标签建议（两种情形，提交前按最终构建二选一）

共同项：无账号、无广告、无第三方追踪 SDK（打包时确认未捆绑）、不使用 IDFA、不跨 App/网站追踪；购买由 Apple 处理，App/后端不记录购买历史则不声明 Purchase History。

情形 A：AI 接口已接通（照片上传中转处理）
- 收集数据类型：Photos or Videos（用户照片）。
- 用途：App Functionality（AI 风格化处理并返回结果图）。
- 与用户身份关联：否（无账号、不绑定身份）。
- 用于追踪：否。
- 前提：中转不保留照片、不用于训练/广告，与隐私页承诺一致；若中转有临时技术副本，在隐私页写明并确保标签口径一致。若祝福语生成把用户输入文本发服务端，另声明相应数据类型（如 Other User Content，App Functionality，不关联、不追踪）。

情形 B：AI 接口未接通（端点为空、AI 入口隐藏、全本地）
- 选择「Data Not Collected / 不收集数据」（前提：无任何网络上传、无 analytics、无崩溃收集 SDK；打包时逐项确认）。
- 同时描述/截图/审核备注不得宣称 AI 功能。

### 2.4 类目与 URL

- 主类目：Photo & Video；副类目：Entertainment（2026-12-18 已定）。
- Support URL：`https://ykp.yuchetech.com/merrycard/support.html`
- Privacy Policy URL：`https://ykp.yuchetech.com/merrycard/privacy.html`
- Marketing URL：v1.0 留空（可选）。
- EULA：用自有 Terms 页 `https://ykp.yuchetech.com/merrycard/terms.html`（描述内已含链接）；或选 Apple 标准 EULA，二选一保持描述与后台一致。

### 2.5 版权行

```text
© 2026 Space Odyssey AI
```

（主体名称如与开发者账号主体不一致，提交前改成账号主体名。）

### 2.6 审核联系人（已提供，2026-12-18）

- 姓名、电话、邮箱已由用户提供，存本地待办（电话为个人隐私，不入公开仓库），填后台时直接填入。

### 2.7 合规声明建议

- 出口合规/加密：App 仅通过系统 HTTPS 访问自有接口，无自研/非豁免加密。后台问「是否使用加密」按实际构建回答；若仅用豁免加密（系统 HTTPS），选相应豁免项，Info.plist `ITSAppUsesNonExemptEncryption` 与后台回答一致（通常为 false）。打包时由猫哥确认。
- 内容权利：声明拥有或有权使用 App 内全部内容（模板、文案、图标为自有/生成内容；用户照片归用户所有，App 仅按用户操作处理）。
- 广告标识 IDFA：不使用 IDFA、无广告投放与归因，声明不使用；与隐私标签「不追踪」一致。若构建捆绑了任何含 IDFA 的 SDK，此答案作废，须重新核对。

## 3. 加急审核申请草稿（英文，提交后在 ASC 申请，理由选时间敏感/节日）

```text
Subject: Expedited review request — MerryCard: Christmas Cards (Apple ID 6848577748), Christmas time-sensitive release

Hello App Review team,

We respectfully request an expedited review for MerryCard: Christmas Cards, our new iOS app that lets users turn their own photos into Christmas and New Year greeting cards.

This release is time-sensitive: the app is built specifically for the Christmas holiday, and users need it live before December 25 to create and send cards to family and friends. Missing the Christmas window would mean missing the entire season this app was made for. We have completed our metadata, in-app purchases and review notes in advance to make review as smooth as possible, and no account is required to test any feature.

We understand expedited reviews are limited and sincerely appreciate your consideration during the busy holiday period. Thank you for your time.

— The MerryCard team
```

## 4. 提交日检查顺序（2026-12-18 上午）

1. 构建包已上传并在 ASC 处理完成（状态可选取），版本号/构建号正确，DCloud 真实 appid、Bundle ID 与后台一致。
2. 真机最终冒烟：免费 3 张水印流程、付费墙触发、sandbox 两档购买+恢复、本地化价格显示、分享取消不误扣、AI 风格（若接通）或本地兜底、权限拒绝引导。
3. 三页链接逐个打开验证：terms / privacy / support 均可访问且内容为最新版。
4. 元数据齐：名称、副标题、关键词 100/100、推广文案、描述、What's New、类目、版权行、Support/Privacy URL；描述内价格与后台 IAP 一致。
5. 截图齐：6 张真机 1179×2556，文案与画面匹配、状态栏保留、付费墙两档价格完整可见。
6. 两 IAP：状态 Ready to Submit、价格/地区/无试用/Family Sharing 关无误，审核截图已上传，随版本一起提交。
7. 隐私标签与最终构建一致（情形 A/B 二选一），年龄分级问卷完成，出口合规/内容权利/IDFA 声明完成。
8. 审核备注粘贴（与真机流程核对后），审核联系人姓名/电话/邮箱已填且能接通。
9. 发布方式确认：手动发布或审核通过自动发布（赶 12-25 建议自动或专人盯守手动）。
10. 点击提交审核，截图留存提交状态；视进度提交加急审核申请（§3）。
11. 提交后盯审核状态与邮箱，预留一次被拒修改重提的时间窗（12-25 前）。

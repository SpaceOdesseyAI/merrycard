# MerryCard SYNC — 状态同步（2026-12-17 晚）

## 已确认字段（用户 2026-12-17 17:48 明确确认，ASC 创建中）

- 应用名：MerryCard: Christmas Cards（主语言 English U.S.）
- Bundle ID：`com.yuchetech.merrycard`
- 周付订阅：`merrycard.pro.weekly`，$9.99/周，自动续订，无试用，无促销价
- 终身：`merrycard.pro.lifetime`，$19.99，非消耗型（不在订阅组内）
- 订阅组：MerryCard Pro；IAP 显示名 MerryCard Pro Weekly / MerryCard Pro Lifetime
- Family Sharing：两个 IAP 都关闭
- ASC 创建结果（Apple ID、IAP 状态）待回填本页

## 排期（最终版，2026-12-18 一天内提交）

- 12-17 晚：代码骨架、24 模板、120 祝福语、元数据包、三页草稿、Stitch 原型 6 屏完成
- 12-18：猫哥打包（先换真实 DCloud appid）+ sandbox 两档 + 真机截图 1179×2556；
  ASO 点点查词 + 类目已定 Photo & Video / Entertainment+ 元数据填后台；
  三页部署 ykp.yuchetech.com/merrycard/ 并验证可打开
- 12-18：四线汇合提交审核，必要时申请 expedited review（节日时效）
- 风险：苹果审核圣诞慢窗口约 12-18/19 起；被拒需当天修当天重提；新年模板续命一周

## AI 路线

- 图生图走猫哥中转线（用户决定，不预付 Nano Banana）
- 待猫哥确认：中转支持的图生图模型、单张成本、延迟；接口加在 ykp.yuchetech.com/merrycard/ 下
- Key 只放服务端；照片不保留、不训练（与隐私页承诺一致）
- AI 只给 Pro（2026-12-18 定，免费点 AI 弹付费墙，代码已加门槛）；Pro 每日封顶，额度按单价定、服务端执行
- 代码侧 `AI_STYLE_ENDPOINT` 为空时 AI 入口隐藏、本地兜底全流程可用；
  若商店文案 claim AI，提审前接口必须真实可用，否则改文案

## 未验证 / 占位（如实声明，不 claim ready）

- DCloud appid 仍是占位符 `__UNI__MERRYCARD_PLACEHOLDER`，猫哥 HBuilderX 换真实 appid
- 未真机验证：canvas 裁剪/预览缩放、emoji canvas 渲染、权限弹窗
- 未 sandbox 验证 IAP；价格显示依赖 Apple 返回，本地化解析不出币种时禁购（fail-closed）
- 图标为程序生成占位图（尺寸齐全），可整套替换
- 点点热度未验证（christmas card maker 等），不 claim 搜索流量，ASO 查完再定打词
- 三页未部署；代码链接指向 ykp.yuchetech.com/merrycard/*.html，部署后逐个验证

## 真机必测清单（12-18，猫哥 + 用户）

1. 选图（相册+拍照、权限拒绝引导）、24 模板逐套预览、改祝福语/署名、1080×1350 导出、系统分享
2. 免费逻辑：前 3 张带水印、第 3 张结果后付费墙、锁模板点选进付费墙、取消分享不误扣次数
3. Sandbox：两档购买、本地化价格、去水印+20 套解锁、恢复购买（sandbox 账号，不用主 Apple ID）
4. 审计遗留四项：transactionState 是否必带、shareWithSystem 取消语义、交易日期时区、续订 restoreAuto 延期
5. AI 中转延迟与失败兜底；断网时模板导出分享正常
6. 真机截图 6 张 1179×2556（保留状态栏，只去 TestFlight 标识）；IAP 审核截图单独截付费墙上下半含小字

## 排期更新 2026-12-17 晚（Xin 决定）
- 不等 12-19：打包、沙盒、真机、后台填写、提交全部压缩到 2026-12-18 一天内完成。
- 宣传图定稿：Stitch 6 张（浓圣诞装饰 + 大标题版），Xin 2026-12-17 晚确认，导出核 1179×2556 后入 store/screenshots-1179x2556/。

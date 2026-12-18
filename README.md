# MerryCard: Christmas Cards

AI 圣诞贺卡 + 照片编辑 iOS 应用（uni-app Vue 3）。2026-12-17 立项开工，赌圣诞节点：
**2026-12-18 一天内打包测试填后台提交审核**（苹果审核圣诞慢窗口约 12-18/19 起），赶 12-25 上线。

- 名称 **MerryCard: Christmas Cards**，副标题 AI Card Maker & Photo Editor
- 核心流程：上传家人照片 → 套模板 → 加祝福语/署名 → 导出分享
- 24 套模板（免费 4 + Pro 锁定 20，含 4 套新年），参数化数据驱动
- 免费 3 张带水印（720px），第 3 张成功导出后弹付费墙
- 周付 **$9.99** 无试用（自动续订订阅）/ 终身 **$19.99**（非消耗型），Family Sharing 关闭
- AI 照片风格化走技术同事（猫哥）服务器中转；无 AI 接口时本地滤镜/贴纸/模板全流程兜底
- 祝福语库 120 条英文、8 分类（本地，`store/greetings-en.json` 与 `app/common/greetings.js`）

## 当前状态（2026-12-17 晚）

- 代码骨架完成，静态检查与 24 模板渲染冒烟通过；未真机、未 sandbox 验证
- App Store Connect 记录与两个 IAP 正在创建中（字段已由用户确认，见 `SYNC.md`）
- 元数据包、三页草稿、Stitch 原型 6 屏已备
- 待办：猫哥 12-18 打包 + sandbox + 真机截图，ASO 查点点词 + 确认类目，12-18 提交

## 目录导览

```
app/          uni-app 工程（HBuilderX 导入 app/ 文件夹）
  common/     config / templates(24套) / greetings(120条) / render(canvas导出)
              ai(本地兜底+接口占位) / store(免费计数) / iap(fail-closed)
  pages/      home / templates / editor / paywall / settings
docs/         PRD、测试用例、AI 提示词包、立项包、模板计划、代办清单、Stitch brief
store/        App Store 元数据包、给 ASO/猫哥的转发文本、祝福语 JSON
web-pages/    Terms / Privacy / Support（待部署 ykp.yuchetech.com/merrycard/）
prototype/    Stitch 原型 6 屏 HTML，打开 index.html 预览
SYNC.md       当前状态同步页（确认字段、排期、未验证项、真机必测）
```

## 分工

- Muse：代码、素材、文案、元数据、验证汇报
- 猫哥（技术同事）：DCloud appid、证书、打包签名、TestFlight、真机/sandbox、AI 中转接口、三页部署
- ASO 同事：点点查词、类目、后台元数据、打词
- 用户：拍板、真机体验、提交确认

详细待办见 `docs/merrycard-todo-2026-12-17.md`，状态同步见 `SYNC.md`。
密钥只放服务器，绝不进客户端和仓库。

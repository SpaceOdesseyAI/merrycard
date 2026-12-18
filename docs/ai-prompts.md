# MerryCard AI 提示词包（给猫哥中转接口用）

接口契约（客户端已按此写好）：`POST https://ykp.yuchetech.com/merrycard/ai-style`，multipart：`file`=照片，`style`=风格 id；成功返回 JSON `{"imageUrl":"https://..."}`。Key 只放服务端；照片不保留、不用于训练（隐私页已承诺）。

## 通用约束（每个风格都拼在提示词前面）

```text
Edit this photo into a festive Christmas greeting-card photo. Preserve every person's identity exactly: same face, facial features, skin tone, age, hairstyle, expression, glasses and pose as the original — do not change, beautify, slim, age or replace any face, especially children's faces. Keep the same number of people and pets, same body proportions, natural hands with correct fingers. Keep the original composition and framing; do not crop heads or bodies. Photorealistic, warm natural lighting, sharp focus on faces, high quality. Do not add any text, words, letters, numbers, watermark or logo.
```

## 四个风格（style id 与客户端一致）

### santa-hat（🎅 Santa Hat）
```text
Add a realistic red Santa hat with white fur trim on each person's head, fitted naturally to their hairstyle and head angle. Add soft warm Christmas bokeh lights in the background. Cozy, joyful holiday mood.
```

### snow-scene（❄️ Snow Scene）
```text
Place the people in a gentle falling-snow winter scene at dusk: soft snowflakes in the air, snow-covered pine trees and warm glowing string lights behind them. Keep their clothing and faces unchanged. Magical, serene Christmas mood.
```

### fireplace（🔥 Fireplace）
```text
Move the scene indoors in front of a cozy lit fireplace with stockings hanging on the mantel, a decorated Christmas tree with warm lights to the side, soft golden firelight on the subjects. Faces, poses and clothing unchanged.
```

### christmas-tree（🎄 By the Tree）
```text
Place the people beside a large beautifully decorated Christmas tree with red and gold ornaments and warm fairy lights, wrapped gift boxes at the base, elegant living-room background. Faces, poses and clothing unchanged.
```

## 负面提示词（模型支持 negative prompt 时用）

```text
changed face, different person, altered identity, beautified face, changed skin tone, changed age, deformed hands, extra fingers, missing fingers, extra limbs, extra people, missing people, cropped head, blurry, distorted, cartoon, illustration, painting, text, letters, watermark, logo, low quality
```

## 祝福语生成（可选接口 /merrycard/ai-greeting，POST JSON {tone}，返回 {greeting}）

```text
Write one short, warm Christmas greeting in English for a greeting card, 8-18 words, tone: {tone}. Make it specific and heartfelt, not generic. No hashtags, no emoji, no quotation marks, no placeholder names. Output only the greeting sentence.
```
客户端已有 120 条本地祝福语库兜底，此接口不接也不影响上线。

## 成本控制建议
- AI 风格化只给 Pro（2026-12-18 定，免费用户点 AI 弹付费墙），Pro 每日封顶（按中转单价定，如 20 次/天），防成本失控。
- 失败/超时客户端自动回退本地滤镜，不阻塞出图。

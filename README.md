# sd-anon

Xabarlarni bot egasiga yetkazadigan va unga reply orqali javob berish imkonini
beradigan Telegram bot. [Telegram Serverless](https://core.telegram.org/bots/serverless)'da ishlaydi.

## Deploy

Node.js 18+ kerak.

1. Eski botni (Railway, Render va h.k.) to'xtating. U ishga tushganda webhookni
   o'chirib yuboradi va Serverless'dagi bot xabar olmay qoladi.
2. @BotFather → botingiz → **Serverless** bo'limini yoqing.
3. `tgcloud/lib/config.js` faylida `OWNER_ID` ga o'z Telegram ID'ingizni yozing.
4. Loyiha papkasida:

   ```
   npm install
   npx tgcloud login     # token: BotFather → Serverless → CLI Access
   npx tgcloud push      # kodni yuklaydi
   npx tgcloud migrate   # jadvallarni yaratadi
   ```

Bot xabar olmay qolsa: `npx tgcloud webhook` holatni ko'rsatadi,
`npx tgcloud webhook sync` tuzatadi.

## Tuzilishi

- `tgcloud/schema.js` — baza jadvallari
- `tgcloud/handlers/message.js` — kirish nuqtasi
- `tgcloud/lib/` — owner va foydalanuvchi logikasi, so'rovlar, sozlama
- `tgcloud/lib/facts.js` — javob kutayotganda chiqadigan tarix va san'at ma'lumotlari
- `webapp/` va `tgcloud/endpoints/facts.js` — shu ma'lumotlarni ko'rsatadigan sahifa (`/facts`, faqat bot egasi uchun)

Ildizdagi va `handlers/`, `database/` papkalaridagi Python fayllar — eski
(Railway) versiya, Serverless ularni ishlatmaydi.

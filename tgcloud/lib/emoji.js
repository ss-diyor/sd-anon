// Oddiy emoji -> premium emoji ID'si. Boshqasiga almashtirish uchun botga
// /emoji yuborib ID oling va shu yerga yozing. Qatorni o'chirsangiz, oddiy emoji chiqadi.
// Ishlashi uchun bot egasida (BotFather'dagi akkauntda) Telegram Premium bo'lishi kerak.
const PREMIUM = {
  '✅': '5427009714745517609',
  '❌': '5465665476971471368',
  '⚠️': '5447644880824181073',
  'ℹ️': '5334544901428229844',
  '📩': '5406631276042002796',
  '📍': '5391032818111363540',
  '↩️': '5443038326535759644',
  '🔎': '5188311512791393083',
  '👤': '5373012449597335010',
  '👥': '5372926953978341366',
  '🆔': '5422683699130933153',
  '🕒': '5413704112220949842',
  '📊': '5431577498364158238',
  '📈': '5373001317042101552',
  '✉️': '5253742260054409879',
  '🔗': '5375129357373165375',
  '🏷': '5222444124698853913',
  '👋': '5472055112702629499',
};

// <code> va tayyor <tg-emoji> ichiga tegilmaydi: ularning ichida teg bo'lishi mumkin emas.
const pattern = new RegExp(
  `<(code|tg-emoji)\\b[^>]*>[\\s\\S]*?</\\1>|${Object.keys(PREMIUM).join('|')}`, 'g');

/** HTML matndagi oddiy emojilarni premium emojilarga almashtiradi (parse_mode: 'HTML' kerak). */
export function premium(html) {
  return html.replace(pattern, (match) =>
    Object.hasOwn(PREMIUM, match)
      ? `<tg-emoji emoji-id="${PREMIUM[match]}">${match}</tg-emoji>`
      : match);
}

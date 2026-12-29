import { kv } from 'sdk';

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
  '🏛': '5359778044745622115',
  '🎨': '5431456208487716895',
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

// Foydalanuvchi xabarlarida navbat bilan almashadigan emojilar: [ID, zaxira emoji].
// Har bir foydalanuvchi ro'yxatni boshidan oxirigacha ko'radi, keyin yana boshidan.
export const ROTATING = {
  startBegin: [
    ['5785135405124816443', '👋'],
    ['5402383085234822937', '🐶'],
    ['5382124420284296102', '👋'],
    ['5368650906013278258', '👋'],
    ['5366271884973319204', '👋'],
  ],
  startEnd: [
    ['5233567011958697078', '🤗'],
    ['5456318008932703042', '🤔'],
    ['5217685386834225730', '🥹'],
    ['5443050056091455916', '🥺'],
    ['5469629323763796670', '🙄'],
  ],
  sent: [
    ['5244683263494069880', '💻'],
    ['5467645615808716329', '✈️'],
    ['5188220493844477123', '🤩'],
    ['5963062542849806351', '😊'],
    ['5447283111433906075', '🙏'],
  ],
};

/** Shu foydalanuvchi uchun ro'yxatdagi navbatdagi emoji. */
export async function nextEmoji(name, userId) {
  const list = ROTATING[name];
  let turn = 0;
  if (list.length > 1) {
    try {
      const count = await kv.incr(`emoji:${name}:${userId}`, 1, { ttl: 30 * 24 * 3600 });
      turn = (count - 1) % list.length;
    } catch (e) {
      console.error(e); // navbat saqlanmasa ham xabar ketishi kerak
    }
  }
  const [id, emoji] = list[turn];
  return `<tg-emoji emoji-id="${id}">${emoji}</tg-emoji>`;
}

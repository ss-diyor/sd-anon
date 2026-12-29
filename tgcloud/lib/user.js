import { api } from 'sdk';
import { OWNER_ID } from './config.js';
import { nextEmoji, premium } from './emoji.js';
import * as queries from './queries.js';
import { contentPreview, esc, parseCommand } from './text.js';
import { sendWithFact } from './waiting.js';

/** Oddiy foydalanuvchidan kelgan xabar: /start yoki owner'ga yetkaziladigan xabar. */
export async function handleUserMessage(message) {
  const command = parseCommand(message);
  if (command?.name === 'start') return cmdStart(message, command.args);
  return forwardToOwner(message);
}

async function cmdStart(message, args) {
  await queries.upsertUser({
    telegramId: message.from.id,
    username: message.from.username ?? null,
    firstName: message.from.first_name ?? null,
    // Haqiqiy ?start= linklarida faqat shu belgilar bo'ladi; qolgani qo'lda yozilgan.
    sourceCode: /^[A-Za-z0-9_-]{1,64}$/.test(args) ? args : null,
  });

  const begin = await nextEmoji('startBegin', message.from.id);
  const end = await nextEmoji('startEnd', message.from.id);
  await api.sendMessage({
    chat_id: message.chat.id,
    text:
      `${begin} Assalomu alaykum, qadamlariga hasanot\n\n` +
      `Istalgan savol, fikr yoki xabaringizni yozishingiz mumkin ${end}`,
    parse_mode: 'HTML',
  });
}

async function forwardToOwner(message) {
  const sourceCode = await queries.getUserLastSource(message.from.id);

  let copy;
  try {
    copy = await api.copyMessage({
      chat_id: OWNER_ID,
      from_chat_id: message.chat.id,
      message_id: message.message_id,
    });
  } catch (e) {
    console.error(e);
    await api.sendMessage({
      chat_id: message.chat.id,
      text: premium("⚠️ Xabaringizni yetkazib bo'lmadi. Keyinroq yoki boshqa turdagi xabar bilan urinib ko'ring."),
      parse_mode: 'HTML',
    });
    return;
  }

  // Nusxa yetib borishi bilan saqlaymiz: keyingi qadam xato bersa ham owner javob bera oladi.
  const id = await queries.saveMessage({
    senderTelegramId: message.from.id,
    senderUsername: message.from.username ?? null,
    senderFirstName: message.from.first_name ?? null,
    sourceCode,
    userMessageId: message.message_id,
    ownerMessageId: copy.message_id,
    contentPreview: contentPreview(message),
  });

  const info = await api.sendMessage({
    chat_id: OWNER_ID,
    text: premium(
      '📩 <b>Yangi anonim xabar</b>\n' +
      `📍 Manba: <b>${esc(sourceCode ?? "noma'lum")}</b>\n\n` +
      '↩️ Javob berish uchun shu xabarga (yoki yuqoridagi nusxaga) reply qiling.\n' +
      '🔎 Yuboruvchini bilish uchun shu xabarga <code>/whois</code> deb reply qiling.'),
    parse_mode: 'HTML',
    reply_parameters: { message_id: copy.message_id },
  });
  await queries.setInfoMessageId(id, info.message_id);

  const confirmation =
    `${await nextEmoji('sent', message.from.id)} Xabaringiz yuborildi, tez orada javob kelib qoladi)`;
  if (await sendWithFact(message, confirmation)) return;
  await api.sendMessage({ chat_id: message.chat.id, text: confirmation, parse_mode: 'HTML' });
}

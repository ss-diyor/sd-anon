import { api, kv } from 'sdk';
import { premium } from './emoji.js';
import { ART, HISTORY } from './facts.js';
import { esc } from './text.js';

/**
 * Tasdiq xabarini tarixiy ma'lumot yoki san'at asari bilan birga yuboradi.
 * Yuborib bo'lmasa false qaytaradi: shunda chaqiruvchi oddiy tasdiqni yuborishi kerak.
 */
export async function sendWithFact(message, confirmation) {
  try {
    // Tarix va san'at navbat bilan: 1-tarix, 1-san'at, 2-tarix, 2-san'at...
    const turn = await kv.incr(`fact:turn:${message.from.id}`) - 1;
    const step = Math.floor(turn / 2);
    if (turn % 2 === 0) {
      await sendHistory(message.chat.id, confirmation, HISTORY[step % HISTORY.length]);
    } else {
      await sendArt(message.chat.id, confirmation, ART[step % ART.length]);
    }
    return true;
  } catch (e) {
    console.error(e);
    return false;
  }
}

function sendHistory(chatId, confirmation, fact) {
  return api.sendMessage({
    chat_id: chatId,
    text: `${confirmation}\n\n${premium('🏛')} <b>Javob kelguncha:</b> ${esc(fact)}`,
    parse_mode: 'HTML',
  });
}

async function sendArt(chatId, confirmation, art) {
  const title = `“${esc(art.title)}”${art.uz ? ` (${esc(art.uz)})` : ''}`;
  const html =
    `${confirmation}\n\n${premium('🎨')} <b>Javob kelguncha:</b> ` +
    `${title}, ${esc(art.author)}, ${esc(art.year)}\n${esc(art.text)}\n` +
    `<a href="${esc(art.link)}">Wikipedia</a>`;

  if (!art.photo) {
    await api.sendMessage({
      chat_id: chatId,
      text: html,
      parse_mode: 'HTML',
      link_preview_options: { url: art.preview ?? art.link, prefer_large_media: true, show_above_text: true },
    });
    return;
  }

  // Birinchi marta rasmni Telegram havoladan oladi, keyin o'zidagi nusxasini ishlatamiz.
  const cacheKey = `fact:photo:${art.key}`;
  const fileId = await kv.get(cacheKey);
  let sent;
  try {
    sent = await api.sendPhoto({
      chat_id: chatId,
      photo: fileId ?? art.photo,
      caption: html,
      parse_mode: 'HTML',
    });
  } catch (e) {
    if (fileId) await kv.delete(cacheKey);
    throw e;
  }
  if (!fileId) {
    // Xabar ketib bo'ldi: nusxani eslab qololmasak ham bu xato emas.
    await kv.set(cacheKey, sent.photo.at(-1).file_id).catch((e) => console.error(e));
  }
}

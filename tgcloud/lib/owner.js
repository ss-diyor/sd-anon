import { api } from 'sdk';
import { premium } from './emoji.js';
import { ART, HISTORY } from './facts.js';
import * as queries from './queries.js';
import { esc, parseCommand } from './text.js';

const commands = {
  start: cmdStart,
  newsource: cmdNewSource,
  sources: cmdSources,
  stats: cmdStats,
  whois: cmdWhois,
  emoji: cmdEmoji,
  facts: cmdFacts,
};

/** Bot egasidan kelgan xabar: komanda yoki foydalanuvchiga javob. */
export async function handleOwnerMessage(message) {
  const command = parseCommand(message);
  if (command && Object.hasOwn(commands, command.name)) {
    return commands[command.name](message, command.args);
  }
  if (message.reply_to_message) return replyToSender(message);
}

function answer(message, html, extra) {
  return api.sendMessage({
    chat_id: message.chat.id,
    text: premium(html),
    parse_mode: 'HTML',
    link_preview_options: { is_disabled: true },
    ...extra,
  });
}

async function sourceLink(code) {
  const { username } = await api.getMe();
  return `https://t.me/${username}?start=${code}`;
}

async function cmdStart(message) {
  await answer(message,
    '👋 Salom, bu sizning anonim xabarlar botingiz.\n\n' +
    'Foydalanuvchilar xabar yozganda ular sizga shu yerga keladi.\n' +
    'Ularga javob berish uchun ularning xabariga oddiy Telegram-reply qiling.\n\n' +
    'Komandalar:\n' +
    '/newsource kod nom — yangi manba link yaratish\n' +
    '/sources — barcha manbalar statistikasi\n' +
    '/stats — umumiy statistika\n' +
    '/whois — (xabarga reply qilib) yuboruvchini bilish\n' +
    "/emoji — premium emoji ID'sini olish\n" +
    "/facts — tarix va san'at ma'lumotlarini ko'rish");
}

async function cmdNewSource(message, args) {
  if (!args) {
    await answer(message,
      'Foydalanish: <code>/newsource kod Nom</code>\n' +
      'Masalan: <code>/newsource bio Instagram bio</code>');
    return;
  }

  const [, rawCode, rawLabel] = /^(\S+)\s*([\s\S]*)$/.exec(args);
  const code = rawCode.toLowerCase();
  const label = rawLabel || code;

  // Telegram ?start= parametrida faqat lotin harflari va raqamlar ishlaydi (64 tagacha).
  if (!/^[a-z0-9]{1,64}$/.test(code)) {
    await answer(message, "⚠️ Kod faqat lotin harflari (a-z) va raqamlardan iborat bo'lishi kerak (bo'sh joysiz).");
    return;
  }

  if (!await queries.createSource(code, label)) {
    await answer(message, `⚠️ <code>${code}</code> kodi allaqachon band.`);
    return;
  }

  await answer(message,
    '✅ Yangi manba yaratildi!\n\n' +
    `📍 Kod: <code>${code}</code>\n` +
    `🏷 Nom: ${esc(label)}\n` +
    `🔗 Link: ${await sourceLink(code)}`);
}

async function cmdSources(message) {
  const rows = await queries.listSourcesWithStats();
  if (!rows.length) {
    await answer(message, 'Hali hech qanday manba yaratilmagan. /newsource bilan yarating.');
    return;
  }

  const base = await sourceLink('');
  const items = rows.map((r) =>
    `📍 <b>${esc(r.label)}</b> (<code>${esc(r.code)}</code>)\n` +
    `   ✉️ ${r.message_count} ta xabar\n` +
    `   🔗 ${base}${esc(r.code)}\n`);
  await answer(message, ['📊 <b>Manbalar statistikasi</b>\n', ...items].join('\n'));
}

async function cmdStats(message) {
  const stats = await queries.getStatsSummary();
  await answer(message,
    '📈 <b>Umumiy statistika</b>\n\n' +
    `✉️ Jami xabarlar: ${stats.total}\n` +
    `↩️ Javob berilgan: ${stats.replied}\n` +
    `👥 Unikal foydalanuvchilar: ${stats.unique_senders}`);
}

async function cmdWhois(message) {
  if (!message.reply_to_message) {
    await answer(message,
      "ℹ️ Xabar yuboruvchisini bilish uchun o'sha xabarga reply qilib <code>/whois</code> deb yozing.");
    return;
  }

  const record = await queries.getMessageByOwnerMsgId(message.reply_to_message.message_id);
  if (!record) {
    await answer(message, "⚠️ Bu xabar uchun ma'lumot topilmadi.");
    return;
  }

  const username = record.senderUsername ? `@${esc(record.senderUsername)}` : "username yo'q";
  const sentAt = record.sentAt.toISOString().slice(0, 16).replace('T', ' ');
  await answer(message,
    "👤 <b>Yuboruvchi ma'lumotlari</b>\n\n" +
    `Ism: ${esc(record.senderFirstName) || '-'}\n` +
    `Username: ${username}\n` +
    `🆔 ID: <code>${record.senderTelegramId}</code>\n` +
    `📍 Manba: <b>${esc(record.sourceCode ?? "noma'lum")}</b>\n` +
    `🕒 Yuborilgan: ${sentAt} (UTC)\n` +
    `↩️ Javob berilgan: ${record.replied ? '✅ ha' : "❌ yo'q"}`);
}

/** Komanda yonidagi yoki reply qilingan xabardagi premium emojilarning ID'lari. */
async function cmdEmoji(message) {
  const emojis = new Map();
  for (const m of [message, message.reply_to_message]) {
    const text = m?.text ?? m?.caption ?? '';
    for (const e of m?.entities ?? m?.caption_entities ?? []) {
      if (e.type === 'custom_emoji') {
        emojis.set(e.custom_emoji_id, text.slice(e.offset, e.offset + e.length));
      }
    }
  }

  if (!emojis.size) {
    await answer(message,
      'Foydalanish: <code>/emoji</code> yoniga premium emojilarni yozing ' +
      'yoki ular bor xabarga reply qilib <code>/emoji</code> deb yozing.');
    return;
  }

  // Telegram bitta xabarda 100 tagacha entity qabul qiladi, har qatorda 2 tadan bor.
  const lines = [...emojis].slice(0, 50).map(([id, emoji]) =>
    `<tg-emoji emoji-id="${id}">${esc(emoji)}</tg-emoji> <code>${id}</code>`);
  await answer(message, lines.join('\n'));
}

/** Ro'yxat chatga yuborilmaydi: tugma uni alohida sahifada (webapp/) ochadi. */
async function cmdFacts(message) {
  const { id } = await api.getMe();
  await answer(message,
    `🏛 Tarix: ${HISTORY.length} ta\n🎨 San'at: ${ART.length} ta`,
    {
      reply_markup: {
        inline_keyboard: [[{ text: "Ma'lumotlarni ochish", web_app: { url: `https://app${id}.tgcloud.ai/` } }]],
      },
    });
}

async function replyToSender(message) {
  const record = await queries.getMessageByOwnerMsgId(message.reply_to_message.message_id);
  if (!record) {
    await answer(message, '⚠️ Javob yuborilmadi: bu xabar kimdan kelgani bazada topilmadi.');
    return;
  }

  try {
    await api.copyMessage({
      chat_id: record.senderTelegramId,
      from_chat_id: message.chat.id,
      message_id: message.message_id,
      // Foydalanuvchi o'z xabarini o'chirgan bo'lsa ham javob yetib borsin.
      reply_parameters: { message_id: record.userMessageId, allow_sending_without_reply: true },
    });
  } catch (e) {
    await answer(message,
      "⚠️ Javob yuborilmadi (foydalanuvchi botni bloklagan bo'lishi mumkin).\n" +
      esc(e.description ?? e.message));
    return;
  }

  await queries.markReplied(record.id);
  await answer(message, '✅ Javob yuborildi.');
}

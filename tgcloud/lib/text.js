/** Matnni parse_mode: HTML ichiga xavfsiz qo'yish uchun. */
export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/** "/cmd@bot arg1 arg2" -> { name: 'cmd', args: 'arg1 arg2' }; komanda bo'lmasa null. */
export function parseCommand(message) {
  const match = /^\/([A-Za-z0-9_]+)(?:@\w+)?(?:\s+([\s\S]*))?$/.exec(message.text ?? '');
  if (!match) return null;
  return { name: match[1], args: (match[2] ?? '').trim() };
}

/** Bazada saqlash uchun xabarning qisqa ko'rinishi. */
export function contentPreview(message) {
  if (message.text) return cut(message.text);
  if (message.caption) return `[media] ${cut(message.caption)}`;
  if (message.photo) return '[rasm]';
  if (message.video) return '[video]';
  if (message.voice) return '[ovozli xabar]';
  if (message.video_note) return '[video xabar]';
  if (message.document) return `[fayl] ${message.document.file_name ?? ''}`;
  if (message.sticker) return '[stiker]';
  return '[xabar]';
}

// Array.from emoji kabi belgilarni o'rtasidan bo'lib yubormaydi.
function cut(text) {
  return Array.from(text).slice(0, 200).join('');
}

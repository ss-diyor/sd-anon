import { api } from 'sdk';
import { OWNER_ID } from '../lib/config.js';
import { handleOwnerMessage } from '../lib/owner.js';
import { handleUserMessage } from '../lib/user.js';

export default async function (message) {
  // Bot faqat shaxsiy chatda ishlaydi.
  if (message.chat.type !== 'private') return;

  if (!OWNER_ID) {
    await api.sendMessage({
      chat_id: message.chat.id,
      text: `⚙️ Bot hali sozlanmagan. Sizning Telegram ID'ingiz: ${message.from.id}`,
    });
    return;
  }

  if (message.from.id === OWNER_ID) {
    await handleOwnerMessage(message);
  } else {
    await handleUserMessage(message);
  }
}

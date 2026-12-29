import { EndpointError } from 'sdk';
import { OWNER_ID } from '../lib/config.js';
import { ART, HISTORY } from '../lib/facts.js';

/** webapp/ sahifasi uchun ma'lumotlar ro'yxati. Faqat bot egasiga beriladi. */
export default async function (input, ctx) {
  if (!OWNER_ID || ctx.initData.user?.id !== OWNER_ID) {
    throw new EndpointError('Bu sahifa faqat bot egasi uchun.', { code: 'FORBIDDEN' });
  }
  return { history: HISTORY, art: ART };
}

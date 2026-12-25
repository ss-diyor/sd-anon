import { table, integer, text, boolean, index, sql } from 'sdk/db';

export const sources = table('sources', {
  id:        integer('id').primaryKey({ autoIncrement: true }),
  code:      text('code').notNull().unique(),
  label:     text('label').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
});

export const users = table('users', {
  id:             integer('id').primaryKey({ autoIncrement: true }),
  telegramId:     integer('telegram_id').notNull().unique(),
  username:       text('username'),
  firstName:      text('first_name'),
  lastSourceCode: text('last_source_code'),
  firstSeenAt:    integer('first_seen_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
});

export const messages = table('messages', {
  id:               integer('id').primaryKey({ autoIncrement: true }),
  senderTelegramId: integer('sender_telegram_id').notNull(),
  senderUsername:   text('sender_username'),
  senderFirstName:  text('sender_first_name'),
  sourceCode:       text('source_code'),
  userMessageId:    integer('user_message_id').notNull(),
  // Owner chatidagi ikki xabar: foydalanuvchi xabarining nusxasi va uning
  // ostidagi ma'lumot xabari. Owner ikkalasiga ham reply qilishi mumkin.
  ownerMessageId:   integer('owner_message_id').notNull(),
  infoMessageId:    integer('info_message_id'),
  contentPreview:   text('content_preview'),
  sentAt:           integer('sent_at', { mode: 'timestamp' }).default(sql`(unixepoch())`),
  replied:          boolean('replied').notNull().default(false),
}, (t) => ({
  ownerMsgIdx: index('idx_messages_owner_msg_id').on(t.ownerMessageId),
  infoMsgIdx:  index('idx_messages_info_msg_id').on(t.infoMessageId),
  senderIdx:   index('idx_messages_sender').on(t.senderTelegramId),
}));

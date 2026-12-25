import { db } from 'sdk';
import { eq, or, sql } from 'sdk/db';
import { sources, users, messages } from '../schema.js';

// ---------- SOURCES ----------

/** Yangi manba yaratadi. Kod band bo'lsa false qaytaradi. */
export async function createSource(code, label) {
  const rows = await db.insert(sources)
    .values({ code, label })
    .onConflictDoNothing({ target: sources.code })
    .returning({ id: sources.id });
  return rows.length > 0;
}

/** Har bir manba va undan kelgan xabarlar soni: { code, label, message_count }. */
export async function listSourcesWithStats() {
  return db.all(sql`
    SELECT s.code, s.label, COUNT(m.id) AS message_count
    FROM sources s
    LEFT JOIN messages m ON m.source_code = s.code
    GROUP BY s.id, s.code, s.label
    ORDER BY message_count DESC, s.id
  `);
}

// ---------- USERS ----------

export async function upsertUser({ telegramId, username, firstName, sourceCode }) {
  await db.insert(users)
    .values({ telegramId, username, firstName, lastSourceCode: sourceCode })
    .onConflictDoUpdate({
      target: users.telegramId,
      set: {
        username,
        firstName,
        // Manbasiz /start avvalgi manbani o'chirib yubormasin.
        lastSourceCode: sql`COALESCE(excluded.last_source_code, ${users.lastSourceCode})`,
      },
    })
    .run();
}

export async function getUserLastSource(telegramId) {
  const row = await db.select().from(users).where(eq(users.telegramId, telegramId)).get();
  return row?.lastSourceCode ?? null;
}

// ---------- MESSAGES ----------

export async function saveMessage(values) {
  const [row] = await db.insert(messages).values(values).returning({ id: messages.id });
  return row.id;
}

export async function setInfoMessageId(id, infoMessageId) {
  await db.update(messages).set({ infoMessageId }).where(eq(messages.id, id)).run();
}

/** Owner nusxaga ham, ma'lumot xabariga ham reply qilishi mumkin. */
export async function getMessageByOwnerMsgId(messageId) {
  return db.select().from(messages)
    .where(or(eq(messages.ownerMessageId, messageId), eq(messages.infoMessageId, messageId)))
    .get();
}

export async function markReplied(id) {
  await db.update(messages).set({ replied: true }).where(eq(messages.id, id)).run();
}

export async function getStatsSummary() {
  return db.get(sql`
    SELECT COUNT(*) AS total,
           COALESCE(SUM(replied), 0) AS replied,
           COUNT(DISTINCT sender_telegram_id) AS unique_senders
    FROM messages
  `);
}

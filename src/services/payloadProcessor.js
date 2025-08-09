// src/services/payloadProcessor.js
import Message from '../models/Message.js';

const precedence = { unknown: 0, sent: 1, delivered: 2, read: 3 };

function normalizeTimestamp(ts) {
  if (!ts) return new Date();
  if (typeof ts === 'number') {
    if (String(ts).length === 10) return new Date(ts * 1000);
    return new Date(ts);
  }
  return new Date(ts);
}

async function upsertMessage(doc) {
  if (doc.message_id) {
    await Message.findOneAndUpdate(
      { message_id: doc.message_id },
      { $setOnInsert: doc },
      { upsert: true, new: true }
    );
  } else {
    await Message.create(doc);
  }
}

async function handleMessageObject(msg) {
  const doc = {
    wa_id: msg.from || msg.wa_id || msg.sender || msg.to || null,
    name: msg.contact?.name || msg.sender?.name || msg.name || null,
    number: msg.phone || msg.number || null,
    message_id: msg.id || msg.message_id || null,
    meta_msg_id: msg.meta_msg_id || msg.metadata?.message_id || null,
    text: msg.text?.body || msg.body || msg.message || null,
    media: msg.media || null,
    timestamp: normalizeTimestamp(msg.timestamp || msg.ts || msg.date),
    status: msg.status || 'sent',
    direction: msg.direction || 'in',
    raw: msg
  };
  await upsertMessage(doc);
}

async function handleStatusObject(st) {
  const newStatus = st.status || st.state || 'unknown';
  const selector = {
    $or: [
      { message_id: st.id },
      { meta_msg_id: st.meta_msg_id },
      { 'raw.metadata.message_id': st.meta_msg_id }
    ]
  };

  const existing = await Message.findOne(selector);
  if (!existing) {
    await Message.create({
      wa_id: st.recipient || st.to || null,
      meta_msg_id: st.meta_msg_id || st.id,
      status: newStatus,
      timestamp: normalizeTimestamp(st.timestamp),
      raw: { status_update: st }
    });
    return;
  }

  const existingRank = precedence[existing.status] || 0;
  const newRank = precedence[newStatus] || 0;
  if (newRank >= existingRank) {
    existing.status = newStatus;
    existing.raw = existing.raw || {};
    existing.raw.status_update = st;
    await existing.save();
  }
}

export async function processWebhookPayload(payload, io) {
  if (!payload) return;

  if (Array.isArray(payload.messages) && payload.messages.length) {
    for (const m of payload.messages) await handleMessageObject(m);
  }
  if (Array.isArray(payload.statuses) && payload.statuses.length) {
    for (const s of payload.statuses) await handleStatusObject(s);
  }

  if (payload.message) await handleMessageObject(payload.message);
  if (payload.status) await handleStatusObject(payload.status);
}

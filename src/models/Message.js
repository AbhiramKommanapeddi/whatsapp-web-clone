// src/models/Message.js
import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  wa_id:      { type: String, index: true },
  name:       String,
  number:     String,
  message_id: { type: String, index: true, sparse: true },
  meta_msg_id:{ type: String, index: true },
  text:       String,
  media:      Object,
  timestamp:  { type: Date, index: true },
  status:     { type: String, enum: ['sent','delivered','read','unknown'], default: 'unknown' },
  direction:  { type: String, enum: ['in','out'], default: 'in' },
  raw:        { type: Object }
}, { timestamps: true });

export default mongoose.model('Message', MessageSchema);

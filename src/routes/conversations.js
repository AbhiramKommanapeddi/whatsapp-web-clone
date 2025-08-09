// src/routes/conversations.js
import express from 'express';
import Message from '../models/Message.js';
import { getIO } from '../socket.js';

const router = express.Router();

// list conversations grouped by wa_id with last message
router.get('/', async (req, res) => {
  const agg = await Message.aggregate([
    { $sort: { timestamp: -1 } },
    {
      $group: {
        _id: '$wa_id',
        lastMessage: { $first: '$$ROOT' },
        count: { $sum: 1 }
      }
    },
    { $project: { wa_id: '$_id', lastMessage: 1, count: 1 } },
    { $sort: { 'lastMessage.timestamp': -1 } }
  ]);
  res.json(agg);
});

// messages for a conversation
router.get('/:wa_id/messages', async (req, res) => {
  const { wa_id } = req.params;
  const messages = await Message.find({ wa_id }).sort({ timestamp: 1 }).lean();
  res.json(messages);
});

// create outgoing message (demo only)
router.post('/message', async (req, res) => {
  try {
    const { wa_id, text, name, number } = req.body;
    const msg = await Message.create({
      wa_id,
      name,
      number,
      text,
      timestamp: new Date(),
      direction: 'out',
      status: 'sent',
      raw: { demo: true }
    });

    try {
      getIO().emit('new_message', msg);
    } catch (e) {
      // ignore if io not init
    }

    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router; // ✅ ESM default export

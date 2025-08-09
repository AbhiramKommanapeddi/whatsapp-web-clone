// backend/src/routes/webhook.js
import express from 'express';
import { processWebhookPayload } from '../services/payloadProcessor.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const payload = req.body;
  try {
    await processWebhookPayload(payload);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('webhook processing error', err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;

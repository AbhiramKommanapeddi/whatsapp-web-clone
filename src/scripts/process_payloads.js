// src/scripts/process_payloads.js
// Usage: Place sample JSON files in src/scripts/payloads/ and run:
//   node src/scripts/process_payloads.js

const fs = require('fs').promises;
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '.env') });
const mongoose = require('mongoose');
const { processWebhookPayload } = require('../services/payloadProcessor');

async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not found in .env file");
    }
    console.log(`Connecting to MongoDB...`);
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`✅ MongoDB connected`);
  } catch (err) {
    console.error(`❌ MongoDB connection failed:`, err.message);
    process.exit(1);
  }
}

async function processPayloadDirectory(dir) {
  try {
    const files = await fs.readdir(dir);

    if (files.length === 0) {
      console.warn(`⚠️ No JSON files found in: ${dir}`);
      return;
    }

    for (const file of files) {
      if (!file.endsWith('.json')) continue;

      const filePath = path.join(dir, file);
      try {
        const txt = await fs.readFile(filePath, 'utf8');
        const payload = JSON.parse(txt);
        console.log(`📄 Processing file: ${file}`);
        await processWebhookPayload(payload);
      } catch (err) {
        console.error(`❌ Error processing file "${file}":`, err.message);
      }
    }
  } catch (err) {
    console.error(`❌ Error reading directory: ${dir}`, err.message);
  }
}

(async () => {
  const payloadDir = path.join(__dirname, 'payloads');

  await connectDB();
  await processPayloadDirectory(payloadDir);

  console.log(`✅ Processing complete`);
  process.exit(0);
})();

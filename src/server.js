// server.js
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

import { connect } from './db.js';
import Message from './models/Message.js';
import webhookRouter from './routes/webhook.js';
import convRouter from './routes/conversations.js';
import * as socketModule from './socket.js';

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '5mb' }));

// Routes
app.use('/api/webhook', webhookRouter);
app.use('/api/conversations', convRouter);

// Create HTTP server
const server = http.createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});
socketModule.init(io);

io.on('connection', (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
});

(async () => {
  try {
    // Connect to MongoDB
    await connect();
    console.log('✅ MongoDB connected');

    // Start Change Stream for real-time updates
    try {
      const changeStream = Message.watch([], { fullDocument: 'updateLookup' });

      changeStream.on('change', (change) => {
        switch (change.operationType) {
          case 'insert':
            io.emit('new_message', change.fullDocument);
            break;
          case 'update':
            io.emit('status_update', {
              _id: change.documentKey._id,
              ...change.updateDescription.updatedFields,
            });
            break;
          default:
            console.log(`ℹ️ Change detected: ${change.operationType}`);
        }
      });

      console.log('📡 MongoDB change stream listening...');
    } catch (err) {
      console.warn('⚠️ Change stream not supported (likely MongoDB Atlas free tier or standalone instance):', err.message);
    }

    // Start server
    server.listen(port, () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  } catch (err) {
    console.error('❌ Server startup error:', err);
    process.exit(1);
  }
})();

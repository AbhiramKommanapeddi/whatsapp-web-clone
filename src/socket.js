// src/socket.js
import { Server } from 'socket.io';

let io;

export function init(serverOrIo) {
  if (serverOrIo instanceof Server) {
    io = serverOrIo;
  } else {
    io = new Server(serverOrIo, {
      cors: {
        origin: '*',
      },
    });
  }
  return io;
}

export function getIO() {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
}

import { Server as IOServer } from "socket.io";
import type { Server } from "http";
import { registerHandlers } from "../socket/handlers.js";

let io: IOServer | null = null;

export const getIo = () => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};

export const initSocket = (server: Server) => {
  io = new IOServer(server, {
    cors: {
      origin: process.env.CORS_ORIGIN?.split(",") || "*",
      methods: ["GET", "POST"],
    },
  });
  registerHandlers(io);
};

import http from "http";
import app from "./app.js";
import { initSocket } from "./config/socket.js";
import { logger } from "./config/logger.js";

export async function createServer() {
  const httpServer = http.createServer(app);
  initSocket(httpServer);
  logger.info("Socket.io initialized");
  return { app, httpServer };
}

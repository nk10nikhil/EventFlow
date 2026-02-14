import "./config/logger.js";
import { createServer } from "./server.js";
import { prisma } from "./config/database.js";
import { logger } from "./config/logger.js";

async function bootstrap() {
  const { app, httpServer } = await createServer();
  const port = process.env.PORT || 5000;
  httpServer.listen(port, () => {
    logger.info(`Backend listening on port ${port}`);
  });

  const shutdown = async () => {
    logger.info("Shutting down gracefully");
    httpServer.close(() => logger.info("HTTP server closed"));
    await prisma.$disconnect();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap().catch((err) => {
  logger.error("Bootstrap error", { err });
  process.exit(1);
});

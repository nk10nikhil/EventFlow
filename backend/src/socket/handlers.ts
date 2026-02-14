import { Server, Socket } from "socket.io";
import { SOCKET_EVENTS } from "./events.js";
import {
  startSimulation,
  stopSimulation,
  pauseSimulation,
  injectEvent,
  injectFailure,
  tracesFor,
} from "../services/simulation.service.js";
import { prisma } from "../config/database.js";

export const registerHandlers = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    socket.on(SOCKET_EVENTS.JOIN, ({ simulationId }) =>
      socket.join(simulationId),
    );
    socket.on(SOCKET_EVENTS.LEAVE, ({ simulationId }) =>
      socket.leave(simulationId),
    );

    socket.on(SOCKET_EVENTS.START, async ({ simulationId }) => {
      const sim = await prisma.simulation.findUnique({
        where: { id: simulationId },
      });
      if (sim) await startSimulation(sim.id, sim.config as any);
    });

    socket.on(SOCKET_EVENTS.STOP, ({ simulationId }) =>
      stopSimulation(simulationId),
    );
    socket.on(SOCKET_EVENTS.PAUSE, ({ simulationId }) =>
      pauseSimulation(simulationId),
    );
    socket.on(SOCKET_EVENTS.INJECT, ({ simulationId, event }) =>
      injectEvent(simulationId, event),
    );
    socket.on(SOCKET_EVENTS.FAILURE, ({ simulationId, failureConfig }) =>
      injectFailure(simulationId, failureConfig),
    );
    socket.on(SOCKET_EVENTS.CLEAR, ({ simulationId }) => {
      const traces = tracesFor(simulationId);
      io.to(simulationId).emit("simulation:traces", { simulationId, traces });
    });
  });
};

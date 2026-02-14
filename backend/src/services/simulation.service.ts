import { prisma } from "../config/database.js";
import { SimulationEngine } from "../engine/SimulationEngine.js";
import { SimulationConfig } from "../engine/types.js";
import { getIo } from "../config/socket.js";

const active: Map<string, SimulationEngine> = new Map();

const emit = (simulationId: string, payload: any) => {
  const io = getIo();
  io.to(simulationId).emit(payload.type, { simulationId, ...payload });
};

export const createSimulation = (data: any) =>
  prisma.simulation.create({ data });
export const updateSimulation = (id: string, data: any) =>
  prisma.simulation.update({ where: { id }, data });
export const deleteSimulation = (id: string) =>
  prisma.simulation.delete({ where: { id } });
export const getSimulation = (id: string) =>
  prisma.simulation.findUnique({ where: { id } });
export const listSimulations = (userId?: string) =>
  prisma.simulation.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
  });
export const listPublicSimulations = () =>
  prisma.simulation.findMany({ where: { isPublic: true } });

export const startSimulation = async (
  simulationId: string,
  config: SimulationConfig,
) => {
  let engine = active.get(simulationId);
  if (!engine) {
    engine = new SimulationEngine(config, (payload) =>
      emit(simulationId, payload),
    );
    active.set(simulationId, engine);
  }
  engine.start();
  return engine;
};

export const stopSimulation = (simulationId: string) => {
  const engine = active.get(simulationId);
  engine?.stop("stopped-by-user");
  active.delete(simulationId);
};

export const pauseSimulation = (simulationId: string) =>
  active.get(simulationId)?.pause();
export const injectEvent = (simulationId: string, event: any) =>
  active.get(simulationId)?.injectEvent(event);
export const injectFailure = (simulationId: string, failure: any) =>
  active.get(simulationId)?.injectFailure(failure);
export const tracesFor = (simulationId: string) =>
  active.get(simulationId)?.getTraces() || [];

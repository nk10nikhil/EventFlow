import { useEffect } from "react";
import { useSimulationStore } from "../store/simulationStore";
import { useSocket } from "./useSocket";
import { api } from "../lib/api-client";

export const useSimulation = (simulationId: string) => {
  const socket = useSocket();
  const setStats = useSimulationStore((s) => s.setStats);
  const addTrace = useSimulationStore((s) => s.addTrace);
  const setTraces = useSimulationStore((s) => s.setTraces);
  const setQueueDepths = useSimulationStore((s) => s.setQueueDepths);
  const setConfig = useSimulationStore((s) => s.setConfig);

  useEffect(() => {
    api(`/simulations/${simulationId}`)
      .then((sim) => setConfig(sim.config))
      .catch(() => undefined);
  }, [simulationId, setConfig]);

  useEffect(() => {
    if (!socket) return;
    socket.emit("simulation:join", { simulationId });
    socket.on("simulation:stats", ({ stats }) => setStats(stats));
    socket.on("simulation:trace", ({ trace }) => trace && addTrace(trace));
    socket.on("simulation:traces", ({ traces }) => traces && setTraces(traces));
    socket.on("simulation:queue-update", ({ queueDepths }) =>
      setQueueDepths(queueDepths),
    );
    socket.on("simulation:state", ({ config }) => config && setConfig(config));
    return () => {
      socket.emit("simulation:leave", { simulationId });
      socket.off("simulation:stats");
      socket.off("simulation:trace");
      socket.off("simulation:traces");
      socket.off("simulation:queue-update");
      socket.off("simulation:state");
    };
  }, [
    socket,
    simulationId,
    setStats,
    addTrace,
    setQueueDepths,
    setTraces,
    setConfig,
  ]);
};

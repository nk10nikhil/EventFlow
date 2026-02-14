import { create } from "zustand";
import { SimulationStats, EventTrace, SimulationConfig } from "../types";

interface SimulationState {
  config?: SimulationConfig;
  stats?: SimulationStats;
  traces: EventTrace[];
  queueDepths: Record<string, number>;
  selectedServiceId?: string;
  setConfig: (config: SimulationConfig) => void;
  setStats: (stats: SimulationStats) => void;
  addTrace: (trace: EventTrace) => void;
  setTraces: (traces: EventTrace[]) => void;
  setQueueDepths: (depths: Record<string, number>) => void;
  selectService: (id?: string) => void;
}

const defaultConfig: SimulationConfig = {
  id: "draft",
  name: "Draft Simulation",
  services: [],
  connections: [],
  defaultProcessingTime: 200,
  defaultErrorRate: 0.02,
  globalSettings: {
    maxRetries: 3,
    deadLetterEnabled: true,
    tracingEnabled: true,
    maxQueueSize: 1000,
  },
};

export const useSimulationStore = create<SimulationState>((set) => ({
  traces: [],
  queueDepths: {},
  config: defaultConfig,
  setConfig: (config) => set({ config }),
  setStats: (stats) => set({ stats }),
  addTrace: (trace) =>
    set((state) => ({
      traces: [
        ...state.traces.filter((t) => t.traceId !== trace.traceId),
        trace,
      ],
    })),
  setTraces: (traces) => set({ traces }),
  setQueueDepths: (depths) => set({ queueDepths: depths }),
  selectService: (id) => set({ selectedServiceId: id }),
}));

"use client";
import React, { useCallback } from "react";
import "reactflow/dist/style.css";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  Connection,
  Edge,
  Node,
  useEdgesState,
  useNodesState,
} from "reactflow";
import { useSimulationStore } from "../../store/simulationStore";
import { ServiceConfig } from "../../types";
import { cn } from "../../lib/utils";

export const ServiceNodeComponent = ({ data }: any) => {
  const select = useSimulationStore((s) => s.selectService);
  return (
    <div
      className={cn(
        "rounded-md border bg-card px-3 py-2 shadow-sm",
        data.selected && "ring-2 ring-primary",
      )}
      onClick={() => select(data.id)}
    >
      <div className="font-medium">{data.name}</div>
      <div className="text-xs text-muted-foreground">
        {data.processingTime}ms · err {Math.round(data.errorRate * 100)}%
      </div>
    </div>
  );
};

const nodeTypes = { service: ServiceNodeComponent };

export function ReactFlowCanvas() {
  const config = useSimulationStore((s) => s.config);
  const setConfig = useSimulationStore((s) => s.setConfig);
  const [nodes, setNodes, onNodesChange] = useNodesState<ServiceConfig>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge[]>([]);

  React.useEffect(() => {
    if (!config) return;
    setNodes(
      config.services.map((s) => ({
        id: s.id,
        type: "service",
        data: s,
        position: s.position,
      })),
    );
    setEdges(
      config.connections.map((c, idx) => ({
        id: `e-${idx}`,
        source: c.from,
        target: c.to,
        label: c.eventTypes.join(", "),
      })),
    );
  }, [config, setNodes, setEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, label: "event" }, eds));
      if (config) {
        const updated = {
          ...config,
          connections: [
            ...config.connections,
            {
              from: connection.source!,
              to: connection.target!,
              eventTypes: ["event"],
            },
          ],
        } as any;
        setConfig(updated);
      }
    },
    [config, setEdges, setConfig],
  );

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      fitView
    >
      <Background />
      <MiniMap />
      <Controls />
    </ReactFlow>
  );
}

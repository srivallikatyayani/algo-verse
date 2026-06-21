import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { Graph } from '../core/data-structures/Graph';
import ModuleLayout from '../components/layout/ModuleLayout';
import { dijkstraContent } from '../content/dijkstra';
import useVisualizerStore from '../store/useVisualizerStore';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import { dijkstraGenerator } from '../core/algorithms/graphOperations';

// Weighted graph presets: edges in format "A-B:weight"
const PRESETS = {
  simple: {
    nodes: 'A, B, C, D, E',
    edges: 'A-B:4, A-C:1, C-B:2, B-D:5, C-D:8, D-E:3, C-E:10',
    directed: false,
  },
  directed: {
    nodes: 'S, A, B, C, D',
    edges: 'S-A:2, S-B:6, A-B:3, A-C:1, B-C:1, B-D:2, C-D:5',
    directed: true,
  },
  dense: {
    nodes: 'A, B, C, D, E, F',
    edges: 'A-B:7, A-C:9, A-F:14, B-C:10, B-D:15, C-D:11, C-F:2, D-E:6, E-F:9',
    directed: false,
  },
  linear: {
    nodes: 'A, B, C, D, E',
    edges: 'A-B:3, B-C:1, C-D:4, D-E:2',
    directed: false,
  }
};

const DijkstraVisualizerPage: React.FC = () => {
  const [graph, setGraph] = useState(new Graph());
  const [nodesInput, setNodesInput] = useState(PRESETS.simple.nodes);
  const [edgesInput, setEdgesInput] = useState(PRESETS.simple.edges);
  const [isDirected, setIsDirected] = useState(PRESETS.simple.directed);
  const [startNode, setStartNode] = useState('A');
  const [preset, setPreset] = useState('simple');
  const [, setTick] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { steps, setSteps, currentStepIndex, isPlaying, reset } = useVisualizerStore();
  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  const forceUpdate = () => setTick(t => t + 1);

  const parseAndBuildGraph = (nodesStr: string, edgesStr: string, directed: boolean): Graph => {
    const g = new Graph();
    g.isDirected = directed;
    nodesStr.split(',').map(s => s.trim()).filter(s => s.length > 0).forEach(n => g.addNode(n));

    edgesStr.split(',').map(s => s.trim()).forEach(edgeStr => {
      // Format: "A-B:weight" or "A-B" (default weight 1)
      const colonIdx = edgeStr.indexOf(':');
      let nodesPartStr: string;
      let weight = 1;
      if (colonIdx !== -1) {
        nodesPartStr = edgeStr.substring(0, colonIdx);
        weight = parseInt(edgeStr.substring(colonIdx + 1), 10) || 1;
      } else {
        nodesPartStr = edgeStr;
      }
      const parts = nodesPartStr.split('-');
      if (parts.length === 2 && parts[0] && parts[1]) {
        g.addEdge(parts[0], parts[1], weight);
      }
    });
    return g;
  };

  useEffect(() => {
    handleApplyGraph();
  }, []);

  const updateLayout = () => {
    if (containerRef.current) {
      graph.calculateLayout(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight || 350
      );
      forceUpdate();
    }
  };

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [graph]);

  const handleApplyGraph = () => {
    const g = parseAndBuildGraph(nodesInput, edgesInput, isDirected);
    if (containerRef.current) {
      g.calculateLayout(containerRef.current.clientWidth, containerRef.current.clientHeight || 350);
    }
    setGraph(g);
    reset();
    setSteps([]);
    const nodesList = nodesInput.split(',').map(s => s.trim()).filter(s => s.length > 0);
    if (nodesList.length > 0 && !nodesList.includes(startNode)) {
      setStartNode(nodesList[0]);
    }
    forceUpdate();
  };

  const handlePresetChange = (key: keyof typeof PRESETS) => {
    const p = PRESETS[key];
    setPreset(key);
    setNodesInput(p.nodes);
    setEdgesInput(p.edges);
    setIsDirected(p.directed);
    const g = parseAndBuildGraph(p.nodes, p.edges, p.directed);
    if (containerRef.current) {
      g.calculateLayout(containerRef.current.clientWidth, containerRef.current.clientHeight || 350);
    }
    setGraph(g);
    reset();
    setSteps([]);
    const nodesList = p.nodes.split(',').map(s => s.trim());
    if (nodesList.length > 0) setStartNode(nodesList[0]);
    forceUpdate();
  };

  const handleExecute = () => {
    const generator = dijkstraGenerator(graph, startNode);
    const newSteps = [];
    for (const step of generator) {
      const stepGraph = graph.clone();
      if (containerRef.current) {
        stepGraph.calculateLayout(containerRef.current.clientWidth, containerRef.current.clientHeight || 350);
      }
      step.metadata = { ...step.metadata, graphState: stepGraph };
      newSteps.push(step);
    }
    setSteps(newSteps);
  };

  const displayGraph = (currentStep?.metadata?.graphState as Graph) || graph;
  const nodes = displayGraph.nodes;
  const edges = displayGraph.edges;

  const activeIds = currentStep?.activeNodes || [];
  const visitedIds = currentStep?.visitedNodes || [];
  const activeEdge = currentStep?.metadata?.activeEdge;
  const currentDist = (currentStep?.metadata?.dist as Record<string, number>) || {};
  const currentPQ = (currentStep?.metadata?.pq as { node: string; dist: number }[]) || [];
  const resultStr = currentStep?.metadata?.resultStr;

  const getShortenedLine = (x1: number, y1: number, x2: number, y2: number, radius: number = 24) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) return { x1, y1, x2, y2, mx: x1, my: y1 };
    return {
      x1: x1 + (dx / len) * radius,
      y1: y1 + (dy / len) * radius,
      x2: x2 - (dx / len) * radius,
      y2: y2 - (dy / len) * radius,
      mx: (x1 + x2) / 2,
      my: (y1 + y2) / 2,
    };
  };

  const visualizer = (
    <Card className="flex-1 min-h-[450px] flex flex-col relative">
      <CardContent className="flex-1 p-0 relative overflow-hidden bg-dot-pattern flex flex-col min-h-[400px]">

        {/* Adjacency List Overlay */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 max-w-xs pointer-events-none select-none">
          <div className="glass-panel p-3 rounded-lg border border-white/5 text-[10px] md:text-xs">
            <span className="font-bold text-primary block mb-1">Weighted Adjacency List</span>
            <div className="font-mono text-muted-foreground max-h-36 overflow-y-auto">
              {nodes.map(n => {
                const adj = displayGraph.getNeighborsWithWeights(n.id)
                  .map(({ id, weight }) => `${id}(${weight})`)
                  .join(', ');
                return (
                  <div key={n.id} className="truncate">
                    <span className="text-foreground font-bold">{n.id}</span> → [{adj || '∅'}]
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* SVG Canvas for Edges + Weight Labels */}
        <div ref={containerRef} className="flex-1 relative w-full min-h-[350px]">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <marker
                id="arrowhead-dijkstra"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
              </marker>
            </defs>

            <AnimatePresence>
              {edges.map((edge) => {
                const sourceNode = nodes.find(n => n.id === edge.source);
                const targetNode = nodes.find(n => n.id === edge.target);
                if (!sourceNode || !targetNode) return null;

                const line = getShortenedLine(sourceNode.x, sourceNode.y, targetNode.x, targetNode.y);

                const isActive = activeEdge && (
                  (activeEdge.source === edge.source && activeEdge.target === edge.target) ||
                  (!isDirected && activeEdge.source === edge.target && activeEdge.target === edge.source)
                );

                return (
                  <g key={`${edge.source}-${edge.target}`}>
                    <motion.line
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, strokeWidth: isActive ? 3 : 2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      x1={line.x1}
                      y1={line.y1}
                      x2={line.x2}
                      y2={line.y2}
                      stroke="currentColor"
                      markerEnd={isDirected ? "url(#arrowhead-dijkstra)" : undefined}
                      className={`transition-colors duration-300 ${isActive ? 'text-accent' : 'text-border/60'}`}
                    />
                    {/* Weight Label */}
                    <rect
                      x={line.mx - 12}
                      y={line.my - 10}
                      width={24}
                      height={20}
                      rx={6}
                      className="fill-background/90"
                      stroke="currentColor"
                      strokeWidth={1}
                      style={{ color: isActive ? 'var(--accent)' : 'var(--border)' }}
                    />
                    <text
                      x={line.mx}
                      y={line.my + 4}
                      textAnchor="middle"
                      className={`text-[11px] font-bold select-none ${isActive ? 'fill-accent' : 'fill-foreground/70'}`}
                    >
                      {edge.weight ?? 1}
                    </text>
                  </g>
                );
              })}
            </AnimatePresence>
          </svg>

          {/* Graph Nodes with distance annotation */}
          <AnimatePresence>
            {nodes.map(node => {
              const isActive = activeIds.includes(node.id);
              const isVisited = visitedIds.includes(node.id);
              const nodeDist = currentDist[node.id];
              const distLabel = nodeDist === undefined ? '' : nodeDist === Infinity ? '∞' : String(nodeDist);

              let bgColor = "bg-background";
              let textColor = "text-foreground";
              let borderColor = "border-border";
              let shadow = "shadow-md";
              let scale = 1;

              if (isActive) {
                bgColor = "bg-accent/20";
                textColor = "text-accent";
                borderColor = "border-accent";
                shadow = "shadow-[0_0_15px_rgba(var(--accent),0.5)]";
                scale = 1.15;
              } else if (isVisited) {
                bgColor = "bg-primary/10";
                textColor = "text-primary/80";
                borderColor = "border-primary/50";
              }

              return (
                <React.Fragment key={node.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0, left: node.x, top: node.y, x: '-50%', y: '-50%' }}
                    animate={{ opacity: 1, scale, left: node.x, top: node.y, x: '-50%', y: '-50%' }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className={`
                      absolute w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-base z-10 cursor-default
                      transition-colors duration-300 ${bgColor} ${textColor} ${borderColor} ${shadow}
                    `}
                  >
                    {node.label}
                  </motion.div>
                  {/* Distance badge below the node */}
                  {distLabel && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, left: node.x, top: node.y + 30, x: '-50%', y: '0%' }}
                      className="absolute z-20 px-2 py-0.5 rounded-md bg-primary/20 border border-primary/30 text-[10px] font-mono font-bold text-primary pointer-events-none"
                    >
                      d={distLabel}
                    </motion.div>
                  )}
                </React.Fragment>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Execution Toolbar */}
        {/* Execution Toolbar */}
        <div className="absolute bottom-0 left-0 w-full p-6 flex justify-center bg-gradient-to-t from-background via-background/80 to-transparent z-30 pointer-events-none">
          <div className="pointer-events-auto shadow-2xl rounded-2xl">
            <ExecutionToolbar />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const controls = (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Presets</label>
              <select
                value={preset}
                onChange={(e) => handlePresetChange(e.target.value as any)}
                disabled={isPlaying}
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              >
                <option value="simple">Simple Weighted</option>
                <option value="directed">Directed Graph</option>
                <option value="dense">Dense Mesh</option>
                <option value="linear">Linear Chain</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Source Node</label>
              <select
                value={startNode}
                onChange={(e) => { setStartNode(e.target.value); reset(); }}
                disabled={isPlaying}
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-24 text-sm font-bold"
              >
                {nodes.map(n => (
                  <option key={n.id} value={n.id}>{n.label}</option>
                ))}
              </select>
            </div>

            <Button onClick={handleExecute} disabled={isPlaying || nodes.length === 0}>
              Run Dijkstra
            </Button>

            <Button variant="outline" onClick={handleApplyGraph} disabled={isPlaying}>
              Reset Graph
            </Button>
          </div>

          {/* Graph Customizer */}
          <div className="border-t border-border/50 pt-4 space-y-4">
            <h3 className="text-sm font-semibold text-primary">Customization Section</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-muted-foreground">Vertices (comma-separated)</label>
                <input
                  type="text"
                  value={nodesInput}
                  onChange={(e) => setNodesInput(e.target.value)}
                  placeholder="e.g. A, B, C, D"
                  className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm w-full"
                  disabled={isPlaying}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-muted-foreground">Edges (format: A-B:weight)</label>
                <input
                  type="text"
                  value={edgesInput}
                  onChange={(e) => setEdgesInput(e.target.value)}
                  placeholder="e.g. A-B:4, B-C:2"
                  className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm w-full"
                  disabled={isPlaying}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium select-none">
                <input
                  type="checkbox"
                  checked={isDirected}
                  onChange={(e) => setIsDirected(e.target.checked)}
                  disabled={isPlaying}
                  className="rounded border-border bg-background text-primary focus:ring-primary h-4 w-4"
                />
                Directed Graph
              </label>

              <Button variant="secondary" onClick={handleApplyGraph} disabled={isPlaying}>
                Apply Custom Graph
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Distance Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Distance Table (dist[])</CardTitle>
        </CardHeader>
        <CardContent>
          {Object.keys(currentDist).length > 0 ? (
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <th className="text-left px-3 py-2 text-muted-foreground font-medium border-b border-white/10">Node</th>
                    <th className="text-left px-3 py-2 text-muted-foreground font-medium border-b border-white/10">Distance</th>
                    <th className="text-left px-3 py-2 text-muted-foreground font-medium border-b border-white/10">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {nodes.map(n => {
                    const d = currentDist[n.id];
                    const finalized = visitedIds.includes(n.id);
                    return (
                      <tr key={n.id} className={`transition-colors ${activeIds.includes(n.id) ? 'bg-accent/10' : ''}`}>
                        <td className="px-3 py-2 font-bold font-mono border-b border-white/5">{n.id}</td>
                        <td className={`px-3 py-2 font-mono font-bold border-b border-white/5 ${finalized ? 'text-primary' : 'text-foreground'}`}>
                          {d === Infinity ? '∞' : d}
                        </td>
                        <td className="px-3 py-2 border-b border-white/5">
                          {finalized ? (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">Finalized</span>
                          ) : (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground font-medium">Pending</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground italic text-center py-2">
              Run Dijkstra to see distance updates.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Priority Queue */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Priority Queue (Min-Heap)</CardTitle>
        </CardHeader>
        <CardContent>
          {currentPQ.length > 0 ? (
            <div className="flex flex-wrap gap-2 py-2">
              {currentPQ
                .sort((a, b) => a.dist - b.dist)
                .map((entry, idx) => (
                <motion.div
                  key={`${entry.node}-${idx}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`
                    px-3 py-2 rounded-lg flex flex-col items-center text-xs font-mono border-2
                    ${idx === 0
                      ? 'bg-primary/20 text-primary border-primary'
                      : 'bg-secondary/40 text-foreground border-border'}
                  `}
                >
                  <span className="font-bold text-sm">{entry.node}</span>
                  <span className="text-[10px] text-muted-foreground">d={entry.dist}</span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground italic text-center py-2">
              Priority queue is empty.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Final Result */}
      <AnimatePresence>
        {resultStr !== undefined && resultStr.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginTop: 0, overflow: 'hidden' }}
            className="p-6 rounded-xl bg-card border-2 border-primary/30 text-center shadow-lg"
          >
            <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3">Finalization Order</span>
            <div className="font-mono text-2xl text-foreground tracking-widest font-bold break-words">
              [ <span className="text-primary">{resultStr}</span> ]
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const executionLog = (
    <Card className="min-h-[250px] flex flex-col border-primary/20">
      <CardHeader className="bg-primary/5 border-b border-white/5 pb-4">
        <CardTitle>Execution Log</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 flex-1 overflow-y-auto p-4 custom-scrollbar">
        {currentStep ? (
          <div className="p-4 rounded-lg bg-secondary/50 border border-white/5 animate-in fade-in slide-in-from-right-4">
            <div className="text-xs font-mono text-primary mb-2 font-bold">{currentStep.action}</div>
            <p className="text-sm font-medium leading-relaxed">{currentStep.description}</p>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground italic text-center p-4">
            Select a source node and press Run Dijkstra to begin.
          </div>
        )}
      </CardContent>
    </Card>
  );

  const complexityExplorer = (
    <Card>
      <CardHeader>
        <CardTitle>Complexity Explorer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Time</span>
            <span className="font-mono font-medium">{dijkstraContent.complexity.time.average}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary/60 w-2/5 rounded-full" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Space</span>
            <span className="font-mono font-medium">{dijkstraContent.complexity.space.split(' - ')[0]}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-accent/60 w-1/4 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <ModuleLayout
      content={dijkstraContent}
      activeAlgorithm="dijkstra"
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={complexityExplorer}
    />
  );
};

export default DijkstraVisualizerPage;

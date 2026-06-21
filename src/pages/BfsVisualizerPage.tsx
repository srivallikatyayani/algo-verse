import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { Graph } from '../core/data-structures/Graph';
import ModuleLayout from '../components/layout/ModuleLayout';
import { bfsContent } from '../content/bfs';
import useVisualizerStore from '../store/useVisualizerStore';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import { bfsGenerator } from '../core/algorithms/graphOperations';

const PRESETS = {
  simple: {
    nodes: 'A, B, C, D, E',
    edges: 'A-B, A-C, B-D, C-D, D-E, E-A',
    directed: false,
  },
  tree: {
    nodes: 'A, B, C, D, E, F, G',
    edges: 'A-B, A-C, B-D, B-E, C-F, C-G',
    directed: true,
  },
  star: {
    nodes: 'A, B, C, D, E, F',
    edges: 'A-B, A-C, A-D, A-E, A-F',
    directed: false,
  },
  complex: {
    nodes: 'A, B, C, D, E, F',
    edges: 'A-B, B-C, C-D, D-E, E-F, F-A, A-D, B-E',
    directed: false,
  }
};

const BfsVisualizerPage: React.FC = () => {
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

  // Apply default graph once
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
    const g = new Graph();
    g.isDirected = isDirected;

    const nodesList = nodesInput
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);
    
    nodesList.forEach(n => g.addNode(n));

    edgesInput
      .split(',')
      .map(s => s.trim())
      .forEach(edgeStr => {
        const parts = edgeStr.split('-');
        if (parts.length === 2 && parts[0] && parts[1]) {
          g.addEdge(parts[0], parts[1]);
        }
      });

    if (containerRef.current) {
      g.calculateLayout(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight || 350
      );
    }

    setGraph(g);
    reset();
    setSteps([]);
    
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
    
    const g = new Graph();
    g.isDirected = p.directed;
    const nodesList = p.nodes.split(',').map(s => s.trim());
    nodesList.forEach(n => g.addNode(n));
    p.edges.split(',').map(s => s.trim()).forEach(edgeStr => {
      const parts = edgeStr.split('-');
      if (parts.length === 2) g.addEdge(parts[0], parts[1]);
    });

    if (containerRef.current) {
      g.calculateLayout(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight || 350
      );
    }
    
    setGraph(g);
    reset();
    setSteps([]);
    if (nodesList.length > 0) {
      setStartNode(nodesList[0]);
    }
    forceUpdate();
  };

  const handleExecute = () => {
    const generator = bfsGenerator(graph, startNode);
    const newSteps = [];
    for (const step of generator) {
      const stepGraph = graph.clone();
      if (containerRef.current) {
        stepGraph.calculateLayout(
          containerRef.current.clientWidth,
          containerRef.current.clientHeight || 350
        );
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
  const currentQueue = (currentStep?.metadata?.queue as string[]) || [];
  const resultStr = currentStep?.metadata?.resultStr;

  const getShortenedLine = (x1: number, y1: number, x2: number, y2: number, radius: number = 24) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) return { x1, y1, x2, y2 };
    
    const x1Short = x1 + (dx / len) * radius;
    const y1Short = y1 + (dy / len) * radius;
    const x2Short = x2 - (dx / len) * radius;
    const y2Short = y2 - (dy / len) * radius;
    return { x1: x1Short, y1: y1Short, x2: x2Short, y2: y2Short };
  };

  const visualizer = (
    <Card className="flex-1 min-h-[450px] flex flex-col relative">
      <CardContent className="flex-1 p-0 relative overflow-hidden bg-dot-pattern flex flex-col min-h-[400px]">
        
        {/* Adjacency List Overlay */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 max-w-xs pointer-events-none select-none">
          <div className="glass-panel p-3 rounded-lg border border-white/5 text-[10px] md:text-xs">
            <span className="font-bold text-primary block mb-1">Adjacency List</span>
            <div className="font-mono text-muted-foreground max-h-36 overflow-y-auto">
              {nodes.map(n => {
                const adj = displayGraph.getNeighbors(n.id).join(', ');
                return (
                  <div key={n.id} className="truncate">
                    <span className="text-foreground font-bold">{n.id}</span> → [{adj || '∅'}]
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* SVG Canvas for Edges */}
        <div ref={containerRef} className="flex-1 relative w-full min-h-[350px]">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <marker
                id="arrowhead"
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
                const sourceNodeObj = nodes.find(n => n.id === edge.source);
                const targetNodeObj = nodes.find(n => n.id === edge.target);
                if (!sourceNodeObj || !targetNodeObj) return null;

                const { x1, y1, x2, y2 } = getShortenedLine(
                  sourceNodeObj.x,
                  sourceNodeObj.y,
                  targetNodeObj.x,
                  targetNodeObj.y
                );

                const isActive = activeEdge && (
                  (activeEdge.source === edge.source && activeEdge.target === edge.target) ||
                  (!isDirected && activeEdge.source === edge.target && activeEdge.target === edge.source)
                );

                return (
                  <motion.line
                    key={`${edge.source}-${edge.target}`}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: 1,
                      strokeWidth: isActive ? 3 : 2
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    markerEnd={isDirected ? "url(#arrowhead)" : undefined}
                    className={`
                      transition-colors duration-300
                      ${isActive ? 'text-accent' : 'text-border/60'}
                    `}
                  />
                );
              })}
            </AnimatePresence>
          </svg>

          {/* Graph Nodes */}
          <AnimatePresence>
            {nodes.map(node => {
              const isActive = activeIds.includes(node.id);
              const isVisited = visitedIds.includes(node.id);
              const isFrontOfQueue = currentQueue[0] === node.id;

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
              } else if (isFrontOfQueue) {
                bgColor = "bg-primary/20";
                textColor = "text-primary";
                borderColor = "border-primary";
                shadow = "shadow-[0_0_12px_rgba(var(--primary),0.4)]";
                scale = 1.1;
              } else if (isVisited) {
                bgColor = "bg-primary/10";
                textColor = "text-primary/80";
                borderColor = "border-primary/50";
              }

              return (
                <motion.div
                  key={node.id}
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
                <option value="simple">Simple Cycle</option>
                <option value="tree">Directed Tree</option>
                <option value="star">Star Graph</option>
                <option value="complex">Complex Mesh</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Start Node</label>
              <select
                value={startNode}
                onChange={(e) => {
                  setStartNode(e.target.value);
                  reset();
                }}
                disabled={isPlaying}
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-24 text-sm font-bold"
              >
                {nodes.map(n => (
                  <option key={n.id} value={n.id}>{n.label}</option>
                ))}
              </select>
            </div>

            <Button onClick={handleExecute} disabled={isPlaying || nodes.length === 0}>
              Run BFS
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
                <label className="text-xs font-medium text-muted-foreground">Edges (hyphen-separated, comma list)</label>
                <input
                  type="text"
                  value={edgesInput}
                  onChange={(e) => setEdgesInput(e.target.value)}
                  placeholder="e.g. A-B, B-C, C-A"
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

      {/* Queue State Visualization */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">BFS Queue state</CardTitle>
        </CardHeader>
        <CardContent>
          {currentQueue.length > 0 ? (
            <div className="flex items-center gap-3 overflow-x-auto py-2 custom-scrollbar">
              <span className="text-xs font-bold text-muted-foreground shrink-0">FRONT</span>
              <AnimatePresence>
                {currentQueue.map((item, idx) => (
                  <motion.div
                    key={`${item}-${idx}`}
                    initial={{ opacity: 0, scale: 0.8, x: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8, x: 10 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className={`
                      w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm border-2 shrink-0
                      ${idx === 0 
                        ? 'bg-primary/20 text-primary border-primary' 
                        : 'bg-secondary/40 text-foreground border-border'}
                    `}
                  >
                    {item}
                  </motion.div>
                ))}
              </AnimatePresence>
              <span className="text-xs font-bold text-muted-foreground shrink-0">REAR</span>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground italic text-center py-2">
              Queue is empty.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Traversal Order Output */}
      <AnimatePresence>
        {resultStr !== undefined && resultStr.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginTop: 0, overflow: 'hidden' }}
            className="p-6 rounded-xl bg-card border-2 border-primary/30 text-center shadow-lg"
          >
            <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3">Traversal Output Order</span>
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
            Select starting node and press Run BFS to begin.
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
            <span className="text-muted-foreground">Time (V + E)</span>
            <span className="font-mono font-medium">{bfsContent.complexity.time.average}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary/60 w-1/3 rounded-full" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Space</span>
            <span className="font-mono font-medium">{bfsContent.complexity.space.split(' - ')[0]}</span>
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
      content={bfsContent}
      activeAlgorithm="bfs"
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={complexityExplorer}
    />
  );
};

export default BfsVisualizerPage;

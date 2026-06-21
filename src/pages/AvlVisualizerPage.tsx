import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { AVLTree } from '../core/data-structures/AVLTree';
import ModuleLayout from '../components/layout/ModuleLayout';
import { avlContent } from '../content/avl';
import useVisualizerStore from '../store/useVisualizerStore';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import { insertGenerator } from '../core/algorithms/avlOperations';
import { deleteGenerator } from '../core/algorithms/avlDeleteGenerator';

const AvlVisualizerPage: React.FC = () => {
  const [tree, setTree] = useState(new AVLTree());
  const [inputValue, setInputValue] = useState('');
  const [customList, setCustomList] = useState('30, 20, 10, 40, 50');
  const [, setTick] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { steps, setSteps, currentStepIndex, isPlaying, reset } = useVisualizerStore();
  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  const forceUpdate = () => setTick(t => t + 1);

  const updateLayout = () => {
    if (containerRef.current) {
      tree.calculateLayout(
        containerRef.current.clientWidth,
        40,
        60
      );
      forceUpdate();
    }
  };

  useEffect(() => {
    handleApplyCustomList();
  }, []);

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [tree]);

  const handleApplyCustomList = () => {
    const values = customList
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n));

    if (values.length === 0) return;

    // Build the tree directly without yielding states to quickly setup the initial state
    const t = new AVLTree();
    // Re-use the generator logic but just consume it all to get the final state
    for (const val of values) {
      const gen = insertGenerator(t, val);
      for (const _ of gen) { /* consume */ }
    }
    
    if (containerRef.current) {
      t.calculateLayout(containerRef.current.clientWidth, 40, 60);
    }
    setTree(t);
    reset();
    setSteps([]);
    forceUpdate();
  };

  const handleInsert = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;

    // Check if it already exists
    if (tree.getNodes().some(n => n.value === val)) {
      alert('Value already exists in AVL tree.');
      return;
    }

    const generator = insertGenerator(tree, val);
    const newSteps = [];
    for (const step of generator) {
      const stepTree = tree.clone();
      if (containerRef.current) {
        stepTree.calculateLayout(containerRef.current.clientWidth, 40, 60);
      }
      step.metadata = { ...step.metadata, treeState: stepTree };
      newSteps.push(step);
    }
    setSteps(newSteps);
    setInputValue('');
  };

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;

    // Check if it exists
    if (!tree.getNodes().some(n => n.value === val)) {
      alert('Value not found in AVL tree.');
      return;
    }

    const generator = deleteGenerator(tree, val);
    const newSteps = [];
    for (const step of generator) {
      const stepTree = tree.clone();
      if (containerRef.current) {
        stepTree.calculateLayout(containerRef.current.clientWidth, 40, 60);
      }
      step.metadata = { ...step.metadata, treeState: stepTree };
      newSteps.push(step);
    }
    setSteps(newSteps);
    setInputValue('');
  };

  const displayTree = (currentStep?.metadata?.treeState as AVLTree) || tree;
  const nodes = displayTree.getNodes();
  const edges = displayTree.getEdges();

  const activeIds = currentStep?.activeNodes || [];
  const visitedIds = currentStep?.visitedNodes || [];
  const activeEdge = currentStep?.metadata?.activeEdge;

  const visualizer = (
    <Card className="flex-1 min-h-[450px] flex flex-col relative">
      <CardContent className="flex-1 p-0 relative overflow-hidden bg-dot-pattern flex flex-col min-h-[400px]">

        <div ref={containerRef} className="flex-1 relative w-full min-h-[350px] mt-6">
          {/* SVG Canvas for Edges */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <AnimatePresence>
              {edges.map((edge) => {
                const sourceNode = nodes.find(n => n.id === edge.source.id);
                const targetNode = nodes.find(n => n.id === edge.target.id);
                if (!sourceNode || !targetNode) return null;

                const isActive = activeEdge && activeEdge.source === edge.source.id && activeEdge.target === edge.target.id;
                
                return (
                  <motion.line
                    key={`${edge.source.id}-${edge.target.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: 1,
                      x1: sourceNode.x,
                      y1: sourceNode.y,
                      x2: targetNode.x,
                      y2: targetNode.y,
                      strokeWidth: isActive ? 3 : 2
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    stroke="currentColor"
                    className={`transition-colors duration-300 ${isActive ? 'text-accent' : 'text-border/60'}`}
                  />
                );
              })}
            </AnimatePresence>
          </svg>

          {/* Tree Nodes with Balance Factors */}
          <AnimatePresence>
            {nodes.map(node => {
              const isActive = activeIds.includes(node.id);
              const isVisited = visitedIds.includes(node.id);
              const bf = node.balanceFactor;
              
              let bgColor = "bg-background";
              let textColor = "text-foreground";
              let borderColor = "border-border";
              let shadow = "shadow-sm";
              let scale = 1;

              if (isActive) {
                bgColor = "bg-accent/20";
                textColor = "text-accent";
                borderColor = "border-accent";
                shadow = "shadow-[0_0_15px_rgba(var(--accent),0.5)]";
                scale = 1.15;
              } else if (isVisited) {
                bgColor = "bg-primary/10";
                textColor = "text-primary";
                borderColor = "border-primary/50";
                scale = 1.05;
              }

              // Determine Balance Factor color
              let bfColor = "bg-secondary text-muted-foreground";
              if (bf > 1 || bf < -1) bfColor = "bg-red-500/20 text-red-400 border border-red-500/50"; // Unbalanced
              else if (bf !== 0) bfColor = "bg-primary/20 text-primary border border-primary/30"; // Slightly heavy but balanced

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
                    {node.value}
                  </motion.div>
                  {/* Balance Factor Badge */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, left: node.x + 20, top: node.y - 20 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute z-20 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold pointer-events-none shadow-sm ${bfColor}`}
                  >
                    BF:{bf > 0 ? `+${bf}` : bf}
                  </motion.div>
                </React.Fragment>
              );
            })}
          </AnimatePresence>
        </div>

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
          <form onSubmit={handleInsert} className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Insert Node</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="e.g. 15"
                  className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-24 text-sm"
                  disabled={isPlaying}
                />
                <Button type="button" onClick={handleInsert} disabled={isPlaying || !inputValue}>
                  Insert
                </Button>
                <Button type="button" variant="destructive" onClick={handleDelete} disabled={isPlaying || !inputValue}>
                  Delete
                </Button>
              </div>
            </div>

            <Button type="button" variant="outline" onClick={() => { setTree(new AVLTree()); reset(); setSteps([]); forceUpdate(); }} disabled={isPlaying}>
              Clear Tree
            </Button>
          </form>

          {/* Graph Customizer */}
          <div className="border-t border-border/50 pt-4 space-y-4">
            <h3 className="text-sm font-semibold text-primary">Customization Section</h3>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-muted-foreground">Load CSV List (e.g., triggering LL, RR rotations)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customList}
                  onChange={(e) => setCustomList(e.target.value)}
                  placeholder="e.g. 30, 20, 10"
                  className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm flex-1"
                  disabled={isPlaying}
                />
                <Button variant="secondary" onClick={handleApplyCustomList} disabled={isPlaying}>
                  Build Tree
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Legend */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Balance Factor Legend</CardTitle>
        </CardHeader>
        <CardContent>
           <ul className="space-y-2 text-sm">
             <li className="flex items-center gap-2">
               <span className="w-8 py-0.5 rounded text-[10px] font-mono font-bold text-center bg-secondary text-muted-foreground">BF:0</span>
               <span className="text-muted-foreground">Perfectly Balanced (h_left == h_right)</span>
             </li>
             <li className="flex items-center gap-2">
               <span className="w-8 py-0.5 rounded text-[10px] font-mono font-bold text-center bg-primary/20 text-primary border border-primary/30">BF:+1</span>
               <span className="text-muted-foreground">Balanced (Slightly left heavy)</span>
             </li>
             <li className="flex items-center gap-2">
               <span className="w-8 py-0.5 rounded text-[10px] font-mono font-bold text-center bg-red-500/20 text-red-400 border border-red-500/50">BF:+2</span>
               <span className="text-muted-foreground">Unbalanced (Triggers Rotation)</span>
             </li>
           </ul>
        </CardContent>
      </Card>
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
            <div className="flex justify-between items-start mb-2">
              <div className="text-xs font-mono text-primary font-bold">{currentStep.action}</div>
              {currentStep.metadata?.msg && (
                 <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent font-bold">
                   {currentStep.metadata.msg}
                 </span>
              )}
            </div>
            <p className="text-sm font-medium leading-relaxed">{currentStep.description}</p>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground italic text-center p-4">
            Insert a node to see AVL balancing in action. Try inserting "30, 20, 10" to trigger an LL rotation.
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
            <span className="text-muted-foreground">Time (Search/Insert/Del)</span>
            <span className="font-mono font-medium">{avlContent.complexity.time.average}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary/60 w-1/3 rounded-full" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Space</span>
            <span className="font-mono font-medium">{avlContent.complexity.space.split(' - ')[0]}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-accent/60 w-2/5 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <ModuleLayout
      content={avlContent}
      activeAlgorithm="insert"
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={complexityExplorer}
    />
  );
};

export default AvlVisualizerPage;

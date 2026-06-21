import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { BST } from '../core/data-structures/BST';
import ModuleLayout from '../components/layout/ModuleLayout';
import { bstContent } from '../content/bst';
import useVisualizerStore from '../store/useVisualizerStore';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import {
  searchGenerator,
  insertGenerator,
  deleteGenerator,
  inorderGenerator,
  preorderGenerator,
  postorderGenerator
} from '../core/algorithms/bstOperations';

type Operation = 'insert' | 'delete' | 'search' | 'inorder' | 'preorder' | 'postorder';

const BstVisualizerPage: React.FC = () => {
  const [bst, setBst] = useState(new BST());
  const [inputValue, setInputValue] = useState('42');
  const [customArrayInput, setCustomArrayInput] = useState('50, 30, 70, 20, 40, 60, 80');
  const [operation, setOperation] = useState<Operation>('insert');
  const [, setTick] = useState(0); 
  const containerRef = useRef<HTMLDivElement>(null);

  const { steps, setSteps, currentStepIndex, isPlaying, reset } = useVisualizerStore();
  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  const forceUpdate = () => setTick(t => t + 1);

  // Initialize tree only once
  useEffect(() => {
    if (!bst.root) {
      bst.insert(50);
      bst.insert(30);
      bst.insert(70);
      bst.insert(20);
      bst.insert(40);
      bst.insert(60);
      bst.insert(80);
      forceUpdate();
    }
  }, [bst]);

  const updateLayout = () => {
    if (containerRef.current) {
      bst.calculateLayout(containerRef.current.clientWidth);
      forceUpdate();
    }
  };

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [bst]);

  const handleExecute = () => {
    let generator;
    const val = parseInt(inputValue, 10);
    const validVal = isNaN(val) ? 42 : val;
    
    const bstClone = bst.clone();

    switch (operation) {
      case 'insert': generator = insertGenerator(bstClone, validVal); break;
      case 'delete': generator = deleteGenerator(bstClone, validVal); break;
      case 'search': generator = searchGenerator(bstClone, validVal); break;
      case 'inorder': generator = inorderGenerator(bstClone.root); break;
      case 'preorder': generator = preorderGenerator(bstClone.root); break;
      case 'postorder': generator = postorderGenerator(bstClone.root); break;
      default: generator = insertGenerator(bstClone, validVal);
    }
    
    const newSteps = [];
    for (const step of generator) {
      const stepBst = bstClone.clone();
      if (containerRef.current) {
        stepBst.calculateLayout(containerRef.current.clientWidth);
      }
      step.metadata = { ...step.metadata, bstState: stepBst };
      newSteps.push(step);
    }
    
    setSteps(newSteps);
    setBst(bstClone);
  };

  const handleClear = () => {
    const newBst = new BST();
    setBst(newBst);
    reset();
    setSteps([]);
  };

  const handleSetCustomTree = () => {
    const vals = customArrayInput.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
    if (vals.length > 0) {
      const newBst = new BST();
      vals.forEach(val => newBst.insert(val));
      setBst(newBst);
      reset();
      setSteps([]);
      forceUpdate();
    }
  };

  const displayBst = (currentStep?.metadata?.bstState as BST) || bst;
  const nodes = displayBst.getNodes();
  const edges = displayBst.getEdges();

  const activeIds = currentStep?.activeNodes || [];
  const visitedVals = currentStep?.visitedNodes || [];

  const visualizer = (
    <Card className="flex-1 min-h-[450px] flex flex-col">
      <CardContent className="flex-1 p-0 relative overflow-hidden bg-dot-pattern flex flex-col">
        <div ref={containerRef} className="flex-1 relative w-full mt-4 min-h-[300px]">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <AnimatePresence>
              {edges.map((edge) => (
                <motion.line
                  key={`${edge.source.id}-${edge.target.id}`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  x1={edge.source.x}
                  y1={edge.source.y}
                  x2={edge.target.x}
                  y2={edge.target.y}
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-border"
                />
              ))}
            </AnimatePresence>
          </svg>

          <AnimatePresence>
            {nodes.map(node => {
              const isActive = activeIds.includes(node.id);
              const isVisited = visitedVals.includes(node.value.toString());

              let bgColor = "bg-background";
              let textColor = "text-foreground";
              let borderColor = "border-primary";
              let shadow = "shadow-md";
              let scale = 1;

              if (isActive) {
                bgColor = "bg-primary/20";
                textColor = "text-primary";
                borderColor = "border-primary";
                shadow = "shadow-[0_0_15px_rgba(var(--primary),0.5)]";
                scale = 1.1;
              } else if (isVisited) {
                bgColor = "bg-primary/10";
                textColor = "text-primary/70";
                borderColor = "border-primary/50";
              }

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0, left: node.x, top: node.y, x: '-50%', y: '-50%' }}
                  animate={{ opacity: 1, scale, left: node.x, top: node.y, x: '-50%', y: '-50%' }}
                  exit={{ opacity: 0, scale: 0, left: node.x, top: node.y, x: '-50%', y: '-50%' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`
                    absolute w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-lg z-10 
                    transition-colors duration-300 ${bgColor} ${textColor} ${borderColor} ${shadow}
                  `}
                >
                  {node.value}
                </motion.div>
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
      <CardContent>
        <div className="flex flex-wrap items-end gap-4">
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Operation</label>
            <select 
              value={operation}
              onChange={(e) => {
                setOperation(e.target.value as Operation);
                reset();
              }}
              disabled={isPlaying}
              className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="insert">Insert</option>
              <option value="delete">Delete</option>
              <option value="search">Search</option>
              <option value="inorder">Inorder Traversal</option>
              <option value="preorder">Preorder Traversal</option>
              <option value="postorder">Postorder Traversal</option>
            </select>
          </div>

          {(operation === 'insert' || operation === 'delete' || operation === 'search') && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Value</label>
              <input 
                type="number" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="e.g. 42"
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-24"
                disabled={isPlaying}
              />
            </div>
          )}
          
          <Button onClick={handleExecute} disabled={isPlaying}>Execute</Button>
          <Button variant="outline" onClick={handleClear} disabled={isPlaying}>Clear Tree</Button>
          
        </div>
        
        <div className="mt-6 pt-6 border-t border-border/50 flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2 flex-1 min-w-[250px]">
            <label className="text-sm font-medium">Custom Tree Initialization</label>
            <input 
              type="text" 
              value={customArrayInput}
              onChange={(e) => setCustomArrayInput(e.target.value)}
              placeholder="e.g. 50, 30, 70, 20"
              className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-full font-mono text-sm"
              disabled={isPlaying}
            />
          </div>
          <Button variant="secondary" onClick={handleSetCustomTree} disabled={isPlaying}>Initialize Tree</Button>
        </div>
      </CardContent>
    </Card>

      {/* Traversal Results Block */}
      <AnimatePresence>
        {currentStep?.metadata?.resultStr !== undefined && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginTop: 0, overflow: 'hidden' }}
            className="p-6 rounded-xl bg-card border-2 border-primary/30 text-center shadow-lg"
          >
            <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3">Traversal Output Order</span>
            <div className="font-mono text-2xl text-foreground tracking-widest font-bold break-words">
              [ <span className="text-primary">{currentStep.metadata.resultStr}</span> ]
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
            
            {currentStep.metadata && (
              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
                {Object.entries(currentStep.metadata).map(([key, val]) => {
                  if (key === 'action' || key === 'resultStr' || key === 'treeUpdated' || key === 'bstState') return null;
                  return (
                    <div key={key} className="flex flex-col">
                      <span className="text-muted-foreground">{key}</span>
                      <span className={`font-bold ${key === 'not_found' ? 'text-destructive' : 'text-foreground'}`}>
                        {String(val)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground italic text-center p-4">
            Select an operation and press Execute to begin.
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
            <span className="text-muted-foreground">Time (Average)</span>
            <span className="font-mono font-medium">{bstContent.complexity.time.average}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary/60 w-1/4 rounded-full" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Space</span>
            <span className="font-mono font-medium">{bstContent.complexity.space.split(' - ')[0]}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-accent/60 w-1/12 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <ModuleLayout
      content={bstContent}
      activeAlgorithm={operation}
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={complexityExplorer}
    />
  );
};

export default BstVisualizerPage;

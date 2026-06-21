import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeftRight } from 'lucide-react';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import useVisualizerStore from '../store/useVisualizerStore';
import { 
  traverseGenerator, 
  insertBeginningGenerator, 
  insertEndGenerator, 
  deleteBeginningGenerator, 
  deleteEndGenerator,
  searchGenerator,
  reverseGenerator,
  type LLNode 
} from '../core/algorithms/linkedListOperations';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import ModuleLayout from '../components/layout/ModuleLayout';
import { linkedListContent } from '../content/linked-lists';

type ListType = 'singly' | 'doubly' | 'circular';
type Operation = 'traverse' | 'insert_beg' | 'insert_end' | 'delete_beg' | 'delete_end' | 'search' | 'reverse';

const LinkedListVisualizerPage: React.FC = () => {
  const [nodes, setNodes] = useState<LLNode[]>([]);
  const [listType, setListType] = useState<ListType>('singly');
  const [operation, setOperation] = useState<Operation>('traverse');
  const [inputValue, setInputValue] = useState('99');
  const [customArrayStr, setCustomArrayStr] = useState('10, 25, 30, 45');
  
  const { steps, setSteps, currentStepIndex, isPlaying, reset } = useVisualizerStore();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial data
    setNodes([
      { val: 10, id: `node-${Date.now()}-0` },
      { val: 25, id: `node-${Date.now()}-1` },
      { val: 30, id: `node-${Date.now()}-2` },
      { val: 45, id: `node-${Date.now()}-3` }
    ]);
  }, [listType]);

  const handleApplyCustomArray = () => {
    if (!customArrayStr) return;
    const newArr = customArrayStr
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n));
    if (newArr.length > 0) {
      setNodes(newArr.map((val, idx) => ({ val, id: `node-${Date.now()}-${idx}` })));
      reset();
      setSteps([]);
    }
  };

  const handleRandomize = () => {
    const size = Math.floor(Math.random() * 5) + 3;
    const newArr: number[] = [];
    while(newArr.length < size) {
      const r = Math.floor(Math.random() * 100);
      if(newArr.indexOf(r) === -1) newArr.push(r);
    }
    setNodes(newArr.map((val, idx) => ({ val, id: `node-${Date.now()}-${idx}` })));
    setCustomArrayStr(newArr.join(', '));
    reset();
    setSteps([]);
  };

  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  // React to metadata updates (for mutating operations)
  useEffect(() => {
    if (currentStep?.metadata?.newNodes) {
      setNodes(currentStep.metadata.newNodes);
    }
  }, [currentStepIndex, currentStep]);

  const handleExecute = () => {
    if (nodes.length === 0 && !operation.includes('insert')) return;
    
    let generator;
    const val = parseInt(inputValue, 10);

    // In a full implementation, we'd have distinct generators for Doubly and Circular.
    // Here we use the core Singly generators and adapt the visualizer renderer to draw the pointers correctly.
    switch (operation) {
      case 'traverse': generator = traverseGenerator(nodes); break;
      case 'insert_beg': generator = insertBeginningGenerator(nodes, isNaN(val) ? 99 : val); break;
      case 'insert_end': generator = insertEndGenerator(nodes, isNaN(val) ? 99 : val); break;
      case 'delete_beg': generator = deleteBeginningGenerator(nodes); break;
      case 'delete_end': generator = deleteEndGenerator(nodes); break;
      case 'search': generator = searchGenerator(nodes, isNaN(val) ? 30 : val); break;
      case 'reverse': generator = reverseGenerator(nodes); break;
      default: generator = traverseGenerator(nodes);
    }
    
    const newSteps = [];
    for (const step of generator) newSteps.push(step);
    setSteps(newSteps);
  };

  const activeIndices = currentStep?.activeNodes || [];
  const eliminatedIndices = currentStep?.visitedNodes || [];

  const visualizer = (
    <Card className="flex-1 min-h-[450px] flex flex-col">
      <CardContent className="flex-1 flex flex-col p-8 overflow-hidden relative items-center justify-center">
        <div ref={containerRef} className={`flex-1 flex overflow-x-auto custom-scrollbar w-full px-12 relative py-12 ${listType === 'circular' ? 'items-center justify-center min-h-[500px]' : 'items-center justify-start'}`}>
          
          {listType === 'circular' && nodes.length > 0 ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--muted-foreground))" opacity="0.6" />
                  </marker>
                </defs>
                <g transform={`translate(${containerRef.current?.clientWidth ? containerRef.current.clientWidth / 2 : 400}, ${containerRef.current?.clientHeight ? containerRef.current.clientHeight / 2 : 250})`}>
                  {nodes.map((_, idx) => {
                    const N = nodes.length;
                    const R = 140; // Circle radius
                    const nodeR = 45; // Offset to not draw under the node
                    
                    const angle1 = (idx / N) * 2 * Math.PI - Math.PI / 2;
                    const angle2 = ((idx + 1) % N) * 2 * Math.PI - Math.PI / 2;
                    
                    const x1 = Math.cos(angle1) * R;
                    const y1 = Math.sin(angle1) * R;
                    const x2 = Math.cos(angle2) * R;
                    const y2 = Math.sin(angle2) * R;
                    
                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const L = Math.sqrt(dx * dx + dy * dy);
                    if (L === 0) return null;
                    
                    const ux = dx / L;
                    const uy = dy / L;
                    
                    const sx = x1 + ux * nodeR;
                    const sy = y1 + uy * nodeR;
                    const ex = x2 - ux * nodeR;
                    const ey = y2 - uy * nodeR;

                    // Calculate arc radius to make it bulge out slightly like a circle
                    // We want the arc to follow the outer radius R roughly
                    const arcR = R; 

                    return (
                      <path 
                        key={`path-${idx}`}
                        d={`M ${sx} ${sy} A ${arcR} ${arcR} 0 0 1 ${ex} ${ey}`} 
                        fill="none" 
                        stroke="hsl(var(--muted-foreground))" 
                        strokeWidth="2" 
                        opacity="0.6"
                        markerEnd="url(#arrowhead)"
                      />
                    );
                  })}
                </g>
              </svg>

              <AnimatePresence mode="popLayout">
                {nodes.map((node, idx) => {
                  const N = nodes.length;
                  const R = 140;
                  const angle = (idx / N) * 2 * Math.PI - Math.PI / 2;
                  
                  // For absolute positioning, 0,0 is top-left of the relative container.
                  // But we can just use Framer Motion x,y offsets from center.
                  const x = Math.cos(angle) * R;
                  const y = Math.sin(angle) * R;

                  const isActive = activeIndices.includes(node.id);
                  const isVisited = eliminatedIndices.includes(node.id);
                  const isPtr = currentStep?.metadata?.PTR === idx;
                  
                  let bgColor = "bg-card";
                  let textColor = "text-foreground";
                  let scale = 1;

                  if (isActive) {
                    bgColor = "bg-primary/20";
                    textColor = "text-primary";
                    scale = 1.05;
                  } else if (isVisited) {
                    bgColor = "bg-muted/30";
                    textColor = "text-muted-foreground/50";
                  }

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
                      animate={{ opacity: 1, scale, x, y }}
                      exit={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      key={node.id}
                      className={`absolute flex flex-col items-center shrink-0 z-10`}
                    >
                      {idx === 0 && (
                        <div className="absolute -top-14 flex flex-col items-center">
                          <span className="text-[10px] font-bold text-primary mb-1">START</span>
                          <div className="w-1 h-4 bg-primary rounded-full mb-1" />
                        </div>
                      )}

                      <div className="flex shadow-md rounded-lg overflow-hidden border-2 transition-colors duration-300" style={{ borderColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                        <div className={`w-14 h-14 flex items-center justify-center font-bold text-lg border-r-2 ${bgColor} ${textColor} transition-colors duration-300`} style={{ borderColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                          {node.val}
                        </div>
                        <div className={`w-8 h-14 flex items-center justify-center bg-card ${isActive ? 'bg-primary/10' : ''} transition-colors duration-300`}>
                          <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                        </div>
                      </div>

                      {isPtr && (
                        <motion.div 
                          layoutId="ptr-pointer"
                          className="absolute -bottom-10 flex flex-col items-center text-primary font-bold text-sm"
                        >
                          <span className="text-[10px] mb-1 leading-none">↑</span>
                          PTR
                        </motion.div>
                      )}
                      
                      <div className="absolute -bottom-6 text-xs font-mono text-muted-foreground/50">
                        {idx}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <>
              {listType === 'circular' && nodes.length > 1 && (
                <svg className="absolute inset-0 pointer-events-none w-full h-full" style={{ zIndex: 0 }}>
                  <path 
                    d={`M 150,150 Q ${containerRef.current?.scrollWidth ? containerRef.current.scrollWidth / 2 : 400},50 ${containerRef.current?.scrollWidth ? containerRef.current.scrollWidth - 150 : 800},150`} 
                    fill="none" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth="2" 
                    strokeDasharray="4 4"
                    markerStart="url(#arrowhead)"
                  />
                  <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                      <polygon points="10 0, 10 7, 0 3.5" fill="hsl(var(--primary))" />
                    </marker>
                  </defs>
                </svg>
              )}

              <div className="flex items-center relative z-10">
                {/* START Pointer */}
                <div className="flex flex-col items-center mr-6 shrink-0">
                  <span className="text-sm font-bold text-primary mb-2">START</span>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  </div>
                </div>
                
                <ArrowRight className="text-primary mr-6 shrink-0" />

                <AnimatePresence mode="popLayout">
                  {nodes.map((node, idx) => {
                    const isActive = activeIndices.includes(node.id);
                    const isVisited = eliminatedIndices.includes(node.id);
                    const isPtr = currentStep?.metadata?.PTR === idx;
                    
                    let bgColor = "bg-card";
                    let textColor = "text-foreground";
                    let scale = 1;

                    if (isActive) {
                      bgColor = "bg-primary/20";
                      textColor = "text-primary";
                      scale = 1.05;
                    } else if (isVisited) {
                      bgColor = "bg-muted/30";
                      textColor = "text-muted-foreground/50";
                    }

                    return (
                      <React.Fragment key={node.id}>
                        <motion.div
                          layout
                          initial={{ opacity: 0, scale: 0.5, y: -20 }}
                          animate={{ opacity: 1, scale, y: 0 }}
                          exit={{ opacity: 0, scale: 0.5, y: 20 }}
                          transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          className={`relative flex flex-col items-center shrink-0`}
                        >
                          <div className="flex shadow-md rounded-lg overflow-hidden border-2 transition-colors duration-300" style={{ borderColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                            
                            {listType === 'doubly' && (
                              <div className={`w-8 h-14 flex items-center justify-center border-r-2 bg-card transition-colors duration-300`}>
                                <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                              </div>
                            )}

                            <div className={`w-14 h-14 flex items-center justify-center font-bold text-lg border-r-2 ${bgColor} ${textColor} transition-colors duration-300`} style={{ borderColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                              {node.val}
                            </div>
                            
                            <div className={`w-8 h-14 flex items-center justify-center bg-card ${isActive ? 'bg-primary/10' : ''} transition-colors duration-300`}>
                              <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                            </div>
                          </div>

                          {/* PTR Label */}
                          {isPtr && (
                            <motion.div 
                              layoutId="ptr-pointer"
                              className="absolute -top-8 flex flex-col items-center text-primary font-bold text-sm"
                            >
                              PTR
                              <span className="text-[10px] mt-1 leading-none">↓</span>
                            </motion.div>
                          )}
                          
                          <div className="absolute -bottom-6 text-xs font-mono text-muted-foreground/50">
                            {idx}
                          </div>
                        </motion.div>

                        {/* Arrow between nodes */}
                        {idx < nodes.length - 1 ? (
                          <div className="w-12 flex justify-center shrink-0">
                            {listType === 'doubly' ? (
                              <ArrowLeftRight className="text-muted-foreground/50" />
                            ) : (
                              <ArrowRight className="text-muted-foreground/50" />
                            )}
                          </div>
                        ) : listType !== 'circular' ? (
                          <div className="w-16 flex items-center justify-center shrink-0 ml-4">
                            <span className="text-xs font-mono font-bold text-destructive px-2 py-1 bg-destructive/10 border border-destructive rounded">NULL</span>
                          </div>
                        ) : null}
                      </React.Fragment>
                    );
                  })}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
        
        <div className="mt-8 flex justify-center w-full">
          <ExecutionToolbar />
        </div>
      </CardContent>
    </Card>
  );

  const controls = (
    <Card>
      <CardHeader>
        <CardTitle>Controls</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-2 flex-1 min-w-[250px]">
              <label className="text-sm font-medium">Customize List Values</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={customArrayStr}
                  onChange={(e) => setCustomArrayStr(e.target.value)}
                  disabled={isPlaying}
                  placeholder="10, 25, 30..."
                  className="h-10 px-3 flex-1 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                />
                <Button variant="secondary" onClick={handleApplyCustomArray} disabled={isPlaying}>Apply</Button>
                <Button variant="outline" onClick={handleRandomize} disabled={isPlaying}>Random</Button>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-border my-1" />

          <div className="flex flex-wrap items-end gap-4">
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">List Type</label>
            <select 
              value={listType}
              onChange={(e) => {
                setListType(e.target.value as ListType);
                reset();
              }}
              disabled={isPlaying}
              className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="singly">Singly Linked List</option>
              <option value="doubly">Doubly Linked List</option>
              <option value="circular">Circular Linked List</option>
            </select>
          </div>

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
              <option value="traverse">Traverse</option>
              <option value="insert_beg">Insert at Beginning</option>
              <option value="insert_end">Insert at End</option>
              <option value="delete_beg">Delete from Beginning</option>
              <option value="delete_end">Delete from End</option>
              <option value="search">Search</option>
              <option value="reverse">Reverse</option>
            </select>
          </div>

          {(operation.includes('insert') || operation === 'search') && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Value</label>
              <input 
                type="number" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isPlaying}
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-24 disabled:opacity-50"
              />
            </div>
          )}

          <Button onClick={handleExecute} disabled={isPlaying}>Execute</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const executionLog = (
    <Card className="flex-1">
      <CardHeader>
        <CardTitle>Execution Log</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {currentStep ? (
          <div className="p-4 rounded-lg bg-secondary/50 border border-white/5 animate-in fade-in slide-in-from-right-4">
            <div className="text-xs font-mono text-primary mb-2 font-bold">{currentStep.action}</div>
            <p className="text-sm font-medium leading-relaxed">{currentStep.description}</p>
            
            {currentStep.metadata && (
              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
                {Object.entries(currentStep.metadata).map(([key, val]) => {
                  if (key === 'action' || key === 'newNodes') return null;
                  return (
                    <div key={key} className="flex flex-col">
                      <span className="text-muted-foreground">{key}</span>
                      <span className="text-foreground font-bold">{String(val)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground italic text-center p-4">
            Configure options and press Execute to begin.
          </div>
        )}
      </CardContent>
    </Card>
  );

  const activeAlgorithmKey = `${listType === 'circular' && operation === 'traverse' ? 'circular_traverse' : listType === 'doubly' && operation === 'traverse' ? 'doubly_traverse' : 'singly_' + operation}`;

  return (
    <ModuleLayout
      content={linkedListContent}
      activeAlgorithm={activeAlgorithmKey}
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={<></>}
    />
  );
};

export default LinkedListVisualizerPage;

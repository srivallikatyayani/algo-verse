import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import useVisualizerStore from '../store/useVisualizerStore';
import { 
  enqueueGenerator,
  dequeueGenerator,
  getFrontGenerator,
  getRearGenerator,
  isEmptyGenerator,
  sizeGenerator
} from '../core/algorithms/queueOperations';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import ModuleLayout from '../components/layout/ModuleLayout';
import { queueContent } from '../content/queues';

type Operation = 'enqueue' | 'dequeue' | 'getFront' | 'getRear' | 'isEmpty' | 'size';

const QueueVisualizerPage: React.FC = () => {
  const [maxSize, setMaxSize] = useState(8);
  const [queueArray, setQueueArray] = useState<number[]>(Array(8).fill(NaN));
  const [front, setFront] = useState<number>(-1);
  const [rear, setRear] = useState<number>(-1);
  const [operation, setOperation] = useState<Operation>('enqueue');
  const [inputValue, setInputValue] = useState('42');
  const [customArrayStr, setCustomArrayStr] = useState('10, 25, 30');
  
  const { steps, setSteps, currentStepIndex, isPlaying, reset } = useVisualizerStore();

  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  // React to metadata updates (for mutating operations)
  useEffect(() => {
    if (currentStep?.metadata) {
      if (currentStep.metadata.newQueue) {
        setQueueArray(currentStep.metadata.newQueue);
      }
      if (currentStep.metadata.FRONT !== undefined) setFront(currentStep.metadata.FRONT);
      if (currentStep.metadata.REAR !== undefined) setRear(currentStep.metadata.REAR);
    }
  }, [currentStepIndex, currentStep]);

  const handleExecute = () => {
    let generator;
    const val = parseInt(inputValue, 10);

    switch (operation) {
      case 'enqueue': generator = enqueueGenerator(queueArray, front, rear, maxSize, isNaN(val) ? 42 : val); break;
      case 'dequeue': generator = dequeueGenerator(queueArray, front, rear, maxSize); break;
      case 'getFront': generator = getFrontGenerator(queueArray, front, rear, maxSize); break;
      case 'getRear': generator = getRearGenerator(queueArray, front, rear, maxSize); break;
      case 'isEmpty': generator = isEmptyGenerator(front, rear); break;
      case 'size': generator = sizeGenerator(front, rear); break;
      default: generator = enqueueGenerator(queueArray, front, rear, maxSize, 42);
    }
    
    const newSteps = [];
    for (const step of generator) newSteps.push(step);
    setSteps(newSteps);
  };

  const handleApplyCustomArray = () => {
    if (!customArrayStr) return;
    const parsed = customArrayStr
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n));
      
    if (parsed.length > 0) {
      const newMax = Math.max(maxSize, parsed.length);
      setMaxSize(newMax);
      const newQueue = Array(newMax).fill(NaN);
      parsed.forEach((val, idx) => { newQueue[idx] = val; });
      setQueueArray([...newQueue]);
      setFront(0);
      setRear(parsed.length - 1);
      reset();
      setSteps([]);
    }
  };

  const handleRandomize = () => {
    const size = Math.floor(Math.random() * (maxSize - 2)) + 2;
    const newArr: number[] = [];
    while(newArr.length < size) {
      const r = Math.floor(Math.random() * 100);
      if(newArr.indexOf(r) === -1) newArr.push(r);
    }
    const newQueue = Array(maxSize).fill(NaN);
    newArr.forEach((val, idx) => { newQueue[idx] = val; });
    setQueueArray([...newQueue]);
    setFront(0);
    setRear(size - 1);
    setCustomArrayStr(newArr.join(', '));
    reset();
    setSteps([]);
  };

  const handleClear = () => {
    setQueueArray(Array(maxSize).fill(NaN));
    setFront(-1);
    setRear(-1);
    reset();
    setSteps([]);
  };

  const activeIndices = currentStep?.activeNodes || [];
  const eliminatedIndices = currentStep?.visitedNodes || [];

  const visualizer = (
    <Card className="flex-1 min-h-[450px] flex flex-col">
      <CardContent className="flex-1 flex flex-col p-8 overflow-hidden relative items-center justify-center">
        
        <div className="flex-1 flex flex-col items-center justify-center w-full px-4 relative py-12">
          
          <div className="flex gap-2">
            <AnimatePresence mode="popLayout">
              {queueArray.map((val, idx) => {
                const isActive = activeIndices.includes(idx);
                const isVisited = eliminatedIndices.includes(idx); // Used for dequeued elements visually
                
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

                const isFront = front === idx;
                const isRear = rear === idx;

                return (
                  <motion.div
                    key={`queue-cell-${idx}`}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`relative flex flex-col items-center`}
                  >
                    {/* FRONT Pointer (Top) */}
                    {isFront && (
                      <motion.div 
                        layoutId="front-pointer"
                        className="absolute -top-12 flex flex-col items-center text-primary font-bold text-sm"
                      >
                        FRONT
                        <ArrowDown className="w-4 h-4 mt-1" />
                      </motion.div>
                    )}

                    <div className={`w-16 h-16 flex items-center justify-center font-bold text-xl border-2 rounded-md ${bgColor} ${textColor} transition-colors duration-300 shadow-sm`} style={{ borderColor: isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                      {!isNaN(val) ? val : ''}
                    </div>
                    
                    {/* Index Label */}
                    <div className="mt-2 text-xs font-mono text-muted-foreground/50">
                      {idx}
                    </div>

                    {/* REAR Pointer (Bottom) */}
                    {isRear && (
                      <motion.div 
                        layoutId="rear-pointer"
                        className="absolute -bottom-12 flex flex-col items-center text-secondary font-bold text-sm"
                      >
                        <ArrowUp className="w-4 h-4 mb-1 text-secondary" />
                        <span className="text-secondary">REAR</span>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-16 flex gap-8 text-sm font-mono text-muted-foreground bg-muted/20 px-6 py-3 rounded-lg border border-border/50">
            <div>MAX = <span className="font-bold text-foreground">{maxSize}</span></div>
            <div>FRONT = <span className="font-bold text-primary">{front}</span></div>
            <div>REAR = <span className="font-bold text-secondary">{rear}</span></div>
          </div>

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
              <label className="text-sm font-medium">MAX Size</label>
              <input 
                type="number" 
                value={maxSize}
                onChange={(e) => {
                  let v = parseInt(e.target.value, 10);
                  if (isNaN(v) || v < 1) v = 1;
                  if (v > 20) v = 20; // Sane limit
                  setMaxSize(v);
                  const newQ = Array(v).fill(NaN);
                  queueArray.slice(0, v).forEach((val, i) => newQ[i] = val);
                  setQueueArray(newQ);
                  if (front >= v) setFront(-1);
                  if (rear >= v) setRear(v - 1);
                  reset();
                  setSteps([]);
                }}
                disabled={isPlaying}
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-24 disabled:opacity-50"
              />
            </div>

            <div className="flex flex-col gap-2 flex-1 min-w-[250px]">
              <label className="text-sm font-medium">Customize Queue Values</label>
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
              <option value="enqueue">enqueue()</option>
              <option value="dequeue">dequeue()</option>
              <option value="getFront">getFront()</option>
              <option value="getRear">getRear()</option>
              <option value="isEmpty">isEmpty()</option>
              <option value="size">size()</option>
            </select>
          </div>

          {operation === 'enqueue' && (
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
          <Button variant="outline" onClick={handleClear} disabled={isPlaying}>Clear Queue</Button>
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
                  if (key === 'action' || key === 'newQueue') return null;
                  return (
                    <div key={key} className="flex flex-col">
                      <span className="text-muted-foreground">{key}</span>
                      <span className={`font-bold ${key === 'overflow' || key === 'underflow' ? 'text-destructive' : 'text-foreground'}`}>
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

  return (
    <ModuleLayout
      content={queueContent}
      activeAlgorithm={operation}
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={<></>}
    />
  );
};

export default QueueVisualizerPage;

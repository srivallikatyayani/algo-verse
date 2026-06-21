import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import useVisualizerStore from '../store/useVisualizerStore';
import { pushGenerator, popGenerator, peekGenerator, isEmptyGenerator, sizeGenerator } from '../core/algorithms/stackOperations';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import ModuleLayout from '../components/layout/ModuleLayout';
import { stacksContent } from '../content/stacks';

const MAX = 8;

const StackVisualizerPage: React.FC = () => {
  const [stackState, setStackState] = useState<number[]>([]);
  const [top, setTop] = useState(-1);
  const [inputValue, setInputValue] = useState('');
  
  const { steps, setSteps, currentStepIndex, reset, isPlaying, play } = useVisualizerStore();

  const handlePush = () => {
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;
    
    const generator = pushGenerator(stackState, top, MAX, val);
    const newSteps = [];
    for (const step of generator) {
      newSteps.push(step);
    }
    setSteps(newSteps);
    setInputValue('');
    play();
  };

  const handlePop = () => {
    const generator = popGenerator(stackState, top, MAX);
    const newSteps = [];
    for (const step of generator) {
      newSteps.push(step);
    }
    setSteps(newSteps);
    play();
  };

  const handlePeek = () => {
    const generator = peekGenerator(stackState, top, MAX);
    const newSteps = [];
    for (const step of generator) newSteps.push(step);
    setSteps(newSteps);
    play();
  };

  const handleIsEmpty = () => {
    const generator = isEmptyGenerator(stackState, top, MAX);
    const newSteps = [];
    for (const step of generator) newSteps.push(step);
    setSteps(newSteps);
    play();
  };

  const handleSize = () => {
    const generator = sizeGenerator(stackState, top, MAX);
    const newSteps = [];
    for (const step of generator) newSteps.push(step);
    setSteps(newSteps);
    play();
  };

  useEffect(() => {
    const currentStep = steps[currentStepIndex];
    if (currentStep?.metadata?.STACK !== undefined) {
      setStackState(currentStep.metadata.STACK);
      if (currentStep.metadata.TOP !== undefined) {
        setTop(currentStep.metadata.TOP);
      }
    }
  }, [currentStepIndex, steps]);

  const handleClear = () => {
    setStackState([]);
    setTop(-1);
    reset();
    setSteps([]);
  };

  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;
  const activeIndices = currentStep?.activeNodes.map(Number) || [];
  const eliminatedIndices = currentStep?.visitedNodes.map(Number) || [];

  const slots = Array.from({ length: MAX }, (_, i) => i).reverse();

  const visualizer = (
    <Card className="flex-1 min-h-[400px] flex flex-col">
      <CardContent className="flex-1 flex flex-col p-8 overflow-hidden relative items-center justify-center">
        <div className="flex-1 flex items-end justify-center py-10">
          <div className="relative flex flex-col gap-2 p-4 border-b-4 border-l-4 border-r-4 border-border rounded-b-xl w-48 bg-secondary/10">
            <AnimatePresence>
              {slots.map((idx) => {
                const val = stackState[idx];
                const isEmpty = val === undefined;
                const isActive = activeIndices.includes(idx);
                const isEliminated = eliminatedIndices.includes(idx);
                const isTop = top === idx;
                
                let bgColor = isEmpty ? "bg-transparent border-dashed" : "bg-card";
                let borderColor = isEmpty ? "border-white/10" : "border-border";
                let textColor = "text-foreground";
                let scale = 1;

                if (isActive && !isEmpty) {
                  bgColor = "bg-primary/20";
                  borderColor = "border-primary";
                  textColor = "text-primary";
                  scale = 1.05;
                } else if (isEliminated && !isEmpty) {
                  bgColor = "bg-destructive/20";
                  borderColor = "border-destructive";
                  textColor = "text-destructive";
                  scale = 0.95;
                } else if (currentStep?.metadata?.underflow && isTop) {
                    bgColor = "bg-destructive/20";
                    borderColor = "border-destructive";
                } else if (currentStep?.metadata?.overflow && isTop) {
                    bgColor = "bg-destructive/20";
                    borderColor = "border-destructive";
                }

                return (
                  <div key={`slot-${idx}`} className="relative flex items-center justify-center w-full h-14">
                    {isTop && (
                      <motion.div 
                        layoutId="top-pointer"
                        className="absolute -left-16 flex items-center text-primary font-bold text-sm"
                      >
                        TOP →
                      </motion.div>
                    )}
                    
                    <div className="absolute -right-8 text-xs font-mono text-muted-foreground/50">
                      {idx}
                    </div>

                    {!isEmpty && (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: -20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale }}
                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className={`
                          absolute inset-0 flex items-center justify-center rounded-lg border-2 text-lg font-bold shadow-sm transition-all duration-300
                          ${bgColor} ${borderColor} ${textColor}
                          ${isActive ? 'shadow-[0_0_15px_rgba(59,130,246,0.3)] z-10' : ''}
                        `}
                      >
                        {val}
                      </motion.div>
                    )}
                    {isEmpty && (
                      <div className={`absolute inset-0 rounded-lg border-2 ${bgColor} ${borderColor}`} />
                    )}
                  </div>
                );
              })}
            </AnimatePresence>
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
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Push Value</label>
            <input 
              type="number" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isPlaying}
              className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-32 disabled:opacity-50"
              onKeyDown={(e) => e.key === 'Enter' && handlePush()}
            />
          </div>
          
          <Button onClick={handlePush} disabled={isPlaying || !inputValue}>push()</Button>
          <Button variant="secondary" onClick={handlePop} disabled={isPlaying}>pop()</Button>
          <Button variant="secondary" onClick={handlePeek} disabled={isPlaying}>top()</Button>
          <Button variant="secondary" onClick={handleIsEmpty} disabled={isPlaying}>isEmpty()</Button>
          <Button variant="secondary" onClick={handleSize} disabled={isPlaying}>size()</Button>
          
          <div className="w-px h-10 bg-border mx-2 hidden sm:block" />
          
          <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleClear} disabled={isPlaying}>Clear Stack</Button>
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
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${currentStep.metadata?.action === 'PUSH' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
                {currentStep.metadata?.action}
              </span>
              <div className="text-xs font-mono text-foreground font-bold">{currentStep.action}</div>
            </div>
            <p className="text-sm font-medium leading-relaxed">{currentStep.description}</p>
            
            {currentStep.metadata && (
              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="flex flex-col">
                  <span className="text-muted-foreground">TOP</span>
                  <span className="text-foreground">{currentStep.metadata.TOP}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-muted-foreground">MAX</span>
                  <span className="text-foreground">{currentStep.metadata.MAX}</span>
                </div>
                {currentStep.metadata.VAL !== undefined && (
                  <div className="flex flex-col">
                    <span className="text-muted-foreground">VAL</span>
                    <span className="text-foreground">{currentStep.metadata.VAL}</span>
                  </div>
                )}
                {currentStep.metadata.result !== undefined && (
                  <div className="flex flex-col">
                    <span className="text-muted-foreground">Result</span>
                    <span className="text-foreground text-accent font-bold">{String(currentStep.metadata.result)}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground italic text-center p-4">
            Press PUSH or POP to begin execution.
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
            <span className="font-mono font-medium">{stacksContent.complexity.time.worst}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary/20 w-1/12 rounded-full" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Space</span>
            <span className="font-mono font-medium">{stacksContent.complexity.space}</span>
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
      content={stacksContent}
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={complexityExplorer}
    />
  );
};

export default StackVisualizerPage;

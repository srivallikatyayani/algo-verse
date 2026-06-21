import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import useVisualizerStore from '../store/useVisualizerStore';
import { linearSearchGenerator } from '../core/algorithms/linearSearch';
import { 
  bubbleSortGenerator, 
  selectionSortGenerator, 
  insertionSortGenerator, 
  mergeSortGenerator, 
  quickSortGenerator 
} from '../core/algorithms/sorting';
import ExecutionToolbar from '../components/controls/ExecutionToolbar';
import ModuleLayout from '../components/layout/ModuleLayout';
import { arraysContent } from '../content/arrays';

type AlgorithmKey = 'linearSearch' | 'bubbleSort' | 'selectionSort' | 'insertionSort' | 'mergeSort' | 'quickSort';

const ArrayVisualizerPage: React.FC = () => {
  const [array, setArray] = useState<number[]>([10, 25, 30, 45, 50, 15, 80]);
  const [targetStr, setTargetStr] = useState('45');
  const [customArrayStr, setCustomArrayStr] = useState('10, 25, 30, 45, 50, 15, 80');
  const [activeAlgorithm, setActiveAlgorithm] = useState<AlgorithmKey>('linearSearch');
  
  const { steps, setSteps, currentStepIndex, reset, isPlaying } = useVisualizerStore();

  const handleExecute = () => {
    let generator;
    
    if (activeAlgorithm === 'linearSearch') {
      const target = parseInt(targetStr, 10);
      if (isNaN(target)) return;
      generator = linearSearchGenerator(array, target);
    } else if (activeAlgorithm === 'bubbleSort') {
      generator = bubbleSortGenerator(array);
    } else if (activeAlgorithm === 'selectionSort') {
      generator = selectionSortGenerator(array);
    } else if (activeAlgorithm === 'insertionSort') {
      generator = insertionSortGenerator(array);
    } else if (activeAlgorithm === 'mergeSort') {
      generator = mergeSortGenerator(array);
    } else if (activeAlgorithm === 'quickSort') {
      generator = quickSortGenerator(array);
    }

    if (generator) {
      const newSteps = [];
      for (const step of generator) {
        newSteps.push(step);
      }
      setSteps(newSteps);
    }
  };

  const handleApplyCustomArray = () => {
    if (!customArrayStr) return;
    const newArr = customArrayStr
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n));
    if (newArr.length > 0) {
      setArray(newArr);
      reset();
      setSteps([]);
    }
  };

  const handleRandomize = () => {
    const size = Math.floor(Math.random() * 8) + 5;
    // ensure unique values for framer motion keys to work perfectly
    const newArr: number[] = [];
    while(newArr.length < size) {
      const r = Math.floor(Math.random() * 100);
      if(newArr.indexOf(r) === -1) newArr.push(r);
    }
    setArray(newArr);
    setCustomArrayStr(newArr.join(', '));
    reset();
    setSteps([]);
  };

  const currentStep = steps.length > 0 ? steps[currentStepIndex] : null;

  // Update visual array if metadata has arrayState (e.g. during sorting)
  const displayArray = currentStep?.metadata?.arrayState || array;

  const activeIndices = currentStep?.activeNodes.map(Number) || [];
  const eliminatedIndices = currentStep?.visitedNodes.map(Number) || [];
  const isFound = currentStep?.metadata?.found;

  const visualizer = (
    <Card className="flex-1 min-h-[350px] flex flex-col">
      <CardContent className="flex-1 flex flex-col p-8 overflow-hidden relative">
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-wrap justify-center gap-3">
            <AnimatePresence mode="popLayout">
              {displayArray.map((val: number, idx: number) => {
                const isActive = activeIndices.includes(idx);
                const isEliminated = eliminatedIndices.includes(idx) && !isActive;
                
                let bgColor = "bg-card";
                let borderColor = "border-border";
                let textColor = "text-foreground";
                let scale = 1;

                if (isFound && isActive) {
                  bgColor = "bg-accent/20";
                  borderColor = "border-accent";
                  textColor = "text-accent";
                  scale = 1.1;
                } else if (isActive) {
                  bgColor = "bg-primary/20";
                  borderColor = "border-primary";
                  textColor = "text-primary";
                  scale = 1.05;
                } else if (isEliminated) {
                  bgColor = "bg-muted/30";
                  borderColor = "border-transparent";
                  textColor = "text-muted-foreground/40";
                  scale = 0.95;
                }

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, scale }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    key={`${val}`} // Use value as key for smooth swapping animations (assumes unique values)
                    className={`relative flex flex-col items-center`}
                  >
                    <div 
                      className={`
                        w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl border-2 text-lg sm:text-xl font-bold shadow-sm transition-all duration-300
                        ${bgColor} ${borderColor} ${textColor}
                        ${isFound && isActive ? 'shadow-[0_0_20px_rgba(16,185,129,0.4)] z-10' : ''}
                        ${isActive && !isFound ? 'shadow-[0_0_15px_rgba(59,130,246,0.3)] z-10' : ''}
                      `}
                    >
                      {val}
                    </div>
                    <div className={`text-xs mt-2 font-mono ${isEliminated ? 'text-muted-foreground/30' : 'text-muted-foreground'}`}>
                      {idx}
                    </div>
                    
                    {currentStep?.metadata && (
                      <div className="absolute -bottom-10 flex flex-col items-center w-full gap-1">
                        {currentStep.metadata.I === idx && <span className="text-[10px] font-bold text-primary leading-none">I</span>}
                        {currentStep.metadata.J === idx && <span className="text-[10px] font-bold text-blue-400 leading-none">J</span>}
                        {currentStep.metadata.MIN === idx && <span className="text-[10px] font-bold text-accent leading-none">MIN</span>}
                        {currentStep.metadata.K === idx && <span className="text-[10px] font-bold text-purple-400 leading-none">K</span>}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center">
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
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
              <label className="text-sm font-medium">Customize Array</label>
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

          <div className="w-full h-px bg-border my-2" />

          <div className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-2 flex-1">
              <label className="text-sm font-medium">Algorithm</label>
              <select 
                value={activeAlgorithm}
                onChange={(e) => {
                  setActiveAlgorithm(e.target.value as AlgorithmKey);
                  reset();
                  setSteps([]);
                }}
                disabled={isPlaying}
                className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              >
                <option value="linearSearch">Linear Search</option>
                <option value="bubbleSort">Bubble Sort</option>
                <option value="selectionSort">Selection Sort</option>
                <option value="insertionSort">Insertion Sort</option>
                <option value="mergeSort">Merge Sort</option>
                <option value="quickSort">Quick Sort</option>
              </select>
            </div>

            {activeAlgorithm === 'linearSearch' && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Target Value</label>
                <input 
                  type="number" 
                  value={targetStr}
                  onChange={(e) => setTargetStr(e.target.value)}
                  disabled={isPlaying}
                  className="h-10 px-3 rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary w-32 disabled:opacity-50"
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
                  if (key === 'arrayState' || key === 'swap') return null; // hide internal state from log
                  return (
                    <div key={key} className="flex flex-col overflow-hidden">
                      <span className="text-muted-foreground">{key}</span>
                      <span className="text-foreground truncate">{String(val)}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground italic text-center p-4">
            Press Execute to begin algorithm visualization.
          </div>
        )}
      </CardContent>
    </Card>
  );

  const activeComplexity = arraysContent.algorithms[activeAlgorithm]?.complexity || arraysContent.complexity;

  const complexityExplorer = (
    <Card>
      <CardHeader>
        <CardTitle>Complexity Explorer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Time (Worst)</span>
            <span className="font-mono font-medium">{activeComplexity.time.worst}</span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary/80 w-full rounded-full" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Space</span>
            <span className="font-mono font-medium">{activeComplexity.space}</span>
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
      content={arraysContent}
      activeAlgorithm={activeAlgorithm}
      visualizer={visualizer}
      controls={controls}
      executionLog={executionLog}
      complexityExplorer={complexityExplorer}
    />
  );
};

export default ArrayVisualizerPage;

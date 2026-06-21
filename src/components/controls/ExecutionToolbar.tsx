import React, { useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react';
import useVisualizerStore from '../../store/useVisualizerStore';
import Button from '../common/Button';

const ExecutionToolbar: React.FC = () => {
  const { 
    isPlaying, play, pause, stepForward, stepBackward, reset, 
    playbackSpeed, setSpeed, steps, currentStepIndex 
  } = useVisualizerStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        const store = useVisualizerStore.getState();
        if (store.currentStepIndex < store.steps.length - 1) {
          store.stepForward();
        } else {
          store.pause();
        }
      }, playbackSpeed);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed]);

  const isEnd = currentStepIndex >= steps.length - 1;
  const isStart = currentStepIndex === 0;

  return (
    <div className="flex items-center gap-4 p-4 glass-panel rounded-xl shadow-lg border border-border mt-4 w-max mx-auto">
      <div className="flex gap-2">
        <Button variant="ghost" size="icon" onClick={reset} disabled={isStart && !isPlaying} title="Reset">
          <RotateCcw size={18} />
        </Button>
        <Button variant="ghost" size="icon" onClick={stepBackward} disabled={isStart} title="Step Backward">
          <SkipBack size={18} />
        </Button>
        
        {isPlaying ? (
          <Button variant="primary" size="icon" onClick={pause} title="Pause">
            <Pause size={18} />
          </Button>
        ) : (
          <Button variant="primary" size="icon" onClick={play} disabled={isEnd || steps.length === 0} title="Play">
            <Play size={18} />
          </Button>
        )}
        
        <Button variant="ghost" size="icon" onClick={stepForward} disabled={isEnd} title="Step Forward">
          <SkipForward size={18} />
        </Button>
      </div>

      <div className="w-px h-6 bg-border" />

      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground w-12">{playbackSpeed}ms</span>
        <input 
          type="range" 
          min="100" 
          max="2000" 
          step="100" 
          value={playbackSpeed} 
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-24 accent-primary"
        />
      </div>
      
      <div className="w-px h-6 bg-border" />
      
      <div className="text-sm font-mono text-muted-foreground min-w-[80px] text-center">
        {steps.length > 0 ? currentStepIndex + 1 : 0} / {steps.length}
      </div>
    </div>
  );
};

export default ExecutionToolbar;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, PlaySquare, GraduationCap, Briefcase, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import type { ModuleContent } from '../../types/content';

interface ModuleLayoutProps {
  content: ModuleContent;
  visualizer: React.ReactNode;
  controls: React.ReactNode;
  executionLog: React.ReactNode;
  complexityExplorer: React.ReactNode;
  activeAlgorithm?: string;
}

const ModuleLayout: React.FC<ModuleLayoutProps> = ({ 
  content, 
  visualizer, 
  controls, 
  executionLog, 
  complexityExplorer,
  activeAlgorithm
}) => {
  const [activeTab, setActiveTab] = useState<'theory' | 'visualizer' | 'challenges' | 'interview'>('visualizer');
  
  const currentAlgoKey = activeAlgorithm || Object.keys(content.algorithms)[0];
  const currentAlgo = content.algorithms[currentAlgoKey];

  const tabs = [
    { id: 'theory', label: 'Theory & Textbook', icon: <BookOpen size={18} /> },
    { id: 'visualizer', label: 'Interactive Visualizer', icon: <PlaySquare size={18} /> },
    { id: 'challenges', label: 'Challenge Mode', icon: <GraduationCap size={18} /> },
    { id: 'interview', label: 'Interview Prep', icon: <Briefcase size={18} /> },
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex-none px-6 py-4 border-b border-white/5 bg-background/50 backdrop-blur-xl z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <span>{content.chapterReference}</span>
            <ChevronRight size={14} />
            <span className="text-primary font-medium">{content.title}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{content.title}</h1>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex bg-secondary/50 p-1 rounded-lg border border-white/5 overflow-x-auto custom-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap
                ${activeTab === tab.id 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'theory' && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <Card>
                <CardHeader><CardTitle>Definition</CardTitle></CardHeader>
                <CardContent className="text-muted-foreground leading-relaxed">
                  {content.theory.definition}
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Memory Representation</CardTitle></CardHeader>
                <CardContent className="text-muted-foreground leading-relaxed">
                  {content.theory.representation}
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Core Operations</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {content.theory.operations.map((op, idx) => (
                      <li key={idx} className="flex flex-col gap-1 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                        <span className="font-semibold text-primary">{op.name}</span>
                        <span className="text-sm text-muted-foreground">{op.description}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader><CardTitle>Real World Applications</CardTitle></CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    {content.applications.map((app, idx) => (
                      <li key={idx}>{app}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {activeTab === 'visualizer' && (
            <motion.div
              key="visualizer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="h-full flex flex-col gap-6"
            >
              <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[500px]">
                {/* Left Side: Canvas & Controls */}
                <div className="flex-1 flex flex-col gap-6">
                  {visualizer}
                  {controls}
                </div>

                {/* Right Side: Execution & Complexity */}
                <div className="w-full lg:w-80 flex flex-col gap-6">
                  {executionLog}
                  {complexityExplorer}
                  
                  {/* Textbook Pseudocode Reference in Visualizer */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Textbook Algorithm ({currentAlgo?.name})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-secondary/30 rounded-lg p-4 font-mono text-xs overflow-x-auto whitespace-pre leading-loose border border-white/5 text-muted-foreground">
                        {currentAlgo?.pseudocode.map((line, idx) => (
                          <div key={idx}>{line}</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'challenges' && (
            <motion.div
              key="challenges"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              {content.challengeQuestions.map((q, idx) => (
                <Card key={idx} className="hover:border-primary/30 transition-colors">
                  <CardHeader className="flex flex-row justify-between items-center">
                    <CardTitle>{q.title}</CardTitle>
                    <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                      q.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500' :
                      q.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {q.difficulty}
                    </span>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    {q.description}
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {activeTab === 'interview' && (
            <motion.div
              key="interview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              {content.interviewQuestions.map((q, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <CardTitle className="text-lg text-primary">Q: {q.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed border-t border-white/5 pt-4 mt-2">
                    <span className="font-semibold text-foreground">A: </span>{q.answer}
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ModuleLayout;

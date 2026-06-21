import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Box, Layers, RefreshCw, Plus, Minus, ArrowRight, ChevronRight, ShieldCheck, Blocks, AlertTriangle, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import Button from '../components/common/Button';

// ——— Interactive Stack Demo ———
const StackDemo: React.FC = () => {
  const [stack, setStack] = useState<number[]>([10, 20, 30]);
  const [nextVal, setNextVal] = useState(40);

  const push = () => {
    if (stack.length < 6) {
      setStack([...stack, nextVal]);
      setNextVal(v => v + 10);
    }
  };
  const pop = () => {
    if (stack.length > 0) {
      setStack(stack.slice(0, -1));
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-end gap-2 min-h-[200px]">
        <div className="flex flex-col-reverse items-center gap-1 border-2 border-dashed border-border rounded-lg px-4 py-2 min-w-[80px] min-h-[180px] relative">
          <AnimatePresence>
            {stack.map((val, idx) => (
              <motion.div
                key={`${val}-${idx}`}
                initial={{ opacity: 0, scale: 0.5, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: -20 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`w-16 h-10 rounded-lg flex items-center justify-center font-bold text-sm border-2 ${
                  idx === stack.length - 1
                    ? 'bg-primary/20 text-primary border-primary'
                    : 'bg-secondary/60 text-foreground border-border'
                }`}
              >
                {val}
                {idx === stack.length - 1 && (
                  <span className="absolute -right-12 text-[10px] text-primary font-bold">← TOP</span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && (
            <span className="text-xs text-muted-foreground italic py-6">Empty</span>
          )}
        </div>
      </div>
      <div className="flex gap-2">
        <Button size="sm" onClick={push} disabled={stack.length >= 6}>
          <Plus size={14} className="mr-1" /> Push
        </Button>
        <Button size="sm" variant="outline" onClick={pop} disabled={stack.length === 0}>
          <Minus size={14} className="mr-1" /> Pop
        </Button>
      </div>
      <span className="text-xs text-muted-foreground">LIFO — Last In, First Out</span>
    </div>
  );
};

// ——— Interactive Queue Demo ———
const QueueDemo: React.FC = () => {
  const [queue, setQueue] = useState<number[]>([10, 20, 30]);
  const [nextVal, setNextVal] = useState(40);

  const enqueue = () => {
    if (queue.length < 6) {
      setQueue([...queue, nextVal]);
      setNextVal(v => v + 10);
    }
  };
  const dequeue = () => {
    if (queue.length > 0) {
      setQueue(queue.slice(1));
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-1 border-2 border-dashed border-border rounded-lg px-3 py-3 min-w-[280px] min-h-[60px] relative">
        {queue.length > 0 && <span className="text-[10px] text-primary font-bold mr-1 shrink-0">FRONT →</span>}
        <AnimatePresence>
          {queue.map((val, idx) => (
            <motion.div
              key={`${val}-${idx}`}
              initial={{ opacity: 0, scale: 0.5, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.5, x: -20 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`w-12 h-10 rounded-lg flex items-center justify-center font-bold text-sm border-2 shrink-0 ${
                idx === 0
                  ? 'bg-accent/20 text-accent border-accent'
                  : 'bg-secondary/60 text-foreground border-border'
              }`}
            >
              {val}
            </motion.div>
          ))}
        </AnimatePresence>
        {queue.length > 0 && <span className="text-[10px] text-muted-foreground font-bold ml-1 shrink-0">← REAR</span>}
        {queue.length === 0 && (
          <span className="text-xs text-muted-foreground italic mx-auto">Empty</span>
        )}
      </div>
      <div className="flex gap-2">
        <Button size="sm" onClick={enqueue} disabled={queue.length >= 6}>
          <Plus size={14} className="mr-1" /> Enqueue
        </Button>
        <Button size="sm" variant="outline" onClick={dequeue} disabled={queue.length === 0}>
          <Minus size={14} className="mr-1" /> Dequeue
        </Button>
      </div>
      <span className="text-xs text-muted-foreground">FIFO — First In, First Out</span>
    </div>
  );
};

// ——— Interactive List Demo ———
const ListDemo: React.FC = () => {
  const [list, setList] = useState<number[]>([10, 20, 30, 40]);
  const [insertIdx, setInsertIdx] = useState(2);
  const [nextVal, setNextVal] = useState(99);

  const insert = () => {
    if (list.length < 7) {
      const copy = [...list];
      copy.splice(insertIdx, 0, nextVal);
      setList(copy);
      setNextVal(v => v + 1);
    }
  };

  const remove = () => {
    if (list.length > 0 && insertIdx < list.length) {
      const copy = [...list];
      copy.splice(insertIdx, 1);
      setList(copy);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-1 min-h-[60px]">
        <AnimatePresence>
          {list.map((val, idx) => (
            <motion.div
              key={`${val}-${idx}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="flex flex-col items-center gap-1"
            >
              <span className="text-[9px] text-muted-foreground font-mono">[{idx}]</span>
              <div className={`w-12 h-10 rounded-lg flex items-center justify-center font-bold text-sm border-2 ${
                idx === insertIdx
                  ? 'bg-primary/20 text-primary border-primary'
                  : 'bg-secondary/60 text-foreground border-border'
              }`}>
                {val}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {list.length === 0 && (
          <span className="text-xs text-muted-foreground italic">Empty</span>
        )}
      </div>
      <div className="flex items-center gap-2 flex-wrap justify-center">
        <label className="text-xs text-muted-foreground">Index:</label>
        <input
          type="number"
          value={insertIdx}
          onChange={(e) => setInsertIdx(Math.max(0, Math.min(list.length, parseInt(e.target.value) || 0)))}
          className="w-14 h-8 px-2 rounded border border-border bg-background text-sm text-center"
          min={0}
          max={list.length}
        />
        <Button size="sm" onClick={insert} disabled={list.length >= 7}>
          <Plus size={14} className="mr-1" /> Insert
        </Button>
        <Button size="sm" variant="outline" onClick={remove} disabled={list.length === 0}>
          <Minus size={14} className="mr-1" /> Remove
        </Button>
      </div>
      <span className="text-xs text-muted-foreground">Sequential Collection — Random Access</span>
    </div>
  );
};

// ——— ADT Concept Card ———
const ConceptCard: React.FC<{ icon: React.ReactNode; title: string; description: string; color: string }> = ({ icon, title, description, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`p-6 rounded-xl border-2 ${color} bg-card hover:shadow-lg transition-shadow`}
  >
    <div className="flex items-center gap-3 mb-3">
      {icon}
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </motion.div>
);

// ——— Main Page ———
const AdtPage: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<'stack' | 'queue' | 'list'>('stack');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex-none px-6 py-4 border-b border-white/5 bg-background/50 backdrop-blur-xl z-10">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
          <span>Fundamentals</span>
          <ChevronRight size={14} />
          <span className="text-primary font-medium">Abstract Data Types</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Abstract Data Types (ADTs)</h1>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
        <div className="max-w-5xl mx-auto space-y-10">

          {/* Definition Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen size={20} className="text-primary" />
                  What is an Abstract Data Type?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-base">
                  An <span className="text-primary font-semibold">Abstract Data Type (ADT)</span> is a conceptual model 
                  that defines <em>what</em> a data structure does without dictating <em>how</em> it does it. 
                  By separating the logical properties from the physical implementation, ADTs allow for 
                  cleaner, more maintainable code.
                </p>
                <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-sm text-muted-foreground italic">
                    Think of an ADT like a vending machine: you know the interface (insert coin, press button, get item), 
                    but you don't need to know the internal mechanics. The "what" is exposed; the "how" is hidden.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Three Core Principles — Visual Cards */}
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Sparkles size={20} className="text-primary" />
              Core Principles of ADTs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ConceptCard
                icon={<Box size={24} className="text-blue-400" />}
                title="Abstraction"
                description="Only the essentials are exposed, omitting implementation details. Users interact with operations (push, pop, enqueue) without knowing the underlying data storage."
                color="border-blue-400/30"
              />
              <ConceptCard
                icon={<Layers size={24} className="text-emerald-400" />}
                title="Encapsulation"
                description="Data and its related operations are bundled into a single unit. The internal state is protected and can only be modified through defined methods."
                color="border-emerald-400/30"
              />
              <ConceptCard
                icon={<RefreshCw size={24} className="text-amber-400" />}
                title="Data Independence"
                description="You can change the underlying implementation (e.g., from an Array to a Linked List) without affecting how the rest of the program uses the ADT."
                color="border-amber-400/30"
              />
            </div>
          </div>

          {/* Visual Architecture Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle>ADT Architecture — How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 py-4">
                  {/* Application Program */}
                  <div className="flex flex-col items-center gap-2 p-5 rounded-xl bg-blue-500/10 border-2 border-blue-500/30 min-w-[160px]">
                    <span className="text-blue-400 font-bold text-sm uppercase tracking-wide">Application</span>
                    <span className="text-xs text-muted-foreground text-center">Your code calls<br />ADT operations</span>
                  </div>
                  
                  <ArrowRight size={28} className="text-muted-foreground rotate-90 md:rotate-0 shrink-0" />
                  
                  {/* ADT Interface */}
                  <div className="flex flex-col items-center gap-2 p-5 rounded-xl bg-primary/10 border-2 border-primary/30 min-w-[160px]">
                    <span className="text-primary font-bold text-sm uppercase tracking-wide">ADT Interface</span>
                    <span className="text-xs text-muted-foreground text-center">push(), pop()<br />enqueue(), dequeue()</span>
                  </div>
                  
                  <ArrowRight size={28} className="text-muted-foreground rotate-90 md:rotate-0 shrink-0" />
                  
                  {/* Implementation */}
                  <div className="flex flex-col items-center gap-3 p-5 rounded-xl bg-emerald-500/10 border-2 border-emerald-500/30 border-dashed min-w-[160px]">
                    <span className="text-emerald-400 font-bold text-sm uppercase tracking-wide">Implementation</span>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 rounded bg-secondary text-[10px] font-mono">Array</span>
                      <span className="text-muted-foreground text-xs">or</span>
                      <span className="px-2 py-1 rounded bg-secondary text-[10px] font-mono">Linked List</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground italic">Hidden from user</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Interactive ADT Examples */}
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Blocks size={20} className="text-primary" />
              Common ADT Examples — Interactive Demo
            </h2>

            <Card>
              <CardHeader>
                {/* Tab Selector */}
                <div className="flex bg-secondary/50 p-1 rounded-lg border border-white/5 w-max">
                  {([
                    { id: 'stack' as const, label: 'Stack (LIFO)' },
                    { id: 'queue' as const, label: 'Queue (FIFO)' },
                    { id: 'list' as const, label: 'List' },
                  ]).map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDemo(tab.id)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        activeDemo === tab.id
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col lg:flex-row items-start gap-8 py-4">
                  {/* Demo Visual */}
                  <div className="flex-1 flex justify-center items-center min-h-[250px] w-full">
                    <AnimatePresence mode="wait">
                      {activeDemo === 'stack' && (
                        <motion.div key="stack" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <StackDemo />
                        </motion.div>
                      )}
                      {activeDemo === 'queue' && (
                        <motion.div key="queue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <QueueDemo />
                        </motion.div>
                      )}
                      {activeDemo === 'list' && (
                        <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <ListDemo />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {/* Operations Description */}
                  <div className="w-full lg:w-72 shrink-0">
                    <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-3">Operations</h4>
                    {activeDemo === 'stack' && (
                      <ul className="space-y-3 text-sm">
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">push(value)</span>
                          <span className="text-muted-foreground">Adds element to the top.</span>
                        </li>
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">pop()</span>
                          <span className="text-muted-foreground">Removes top element.</span>
                        </li>
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">peek()</span>
                          <span className="text-muted-foreground">Returns top element without removing it.</span>
                        </li>
                      </ul>
                    )}
                    {activeDemo === 'queue' && (
                      <ul className="space-y-3 text-sm">
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">enqueue(value)</span>
                          <span className="text-muted-foreground">Adds element to the rear.</span>
                        </li>
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">dequeue()</span>
                          <span className="text-muted-foreground">Removes element from the front.</span>
                        </li>
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">peek()</span>
                          <span className="text-muted-foreground">Returns front element without removing it.</span>
                        </li>
                      </ul>
                    )}
                    {activeDemo === 'list' && (
                      <ul className="space-y-3 text-sm">
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">insert(value, index)</span>
                          <span className="text-muted-foreground">Adds element at the given position.</span>
                        </li>
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">remove(index)</span>
                          <span className="text-muted-foreground">Removes element from given position.</span>
                        </li>
                        <li className="flex flex-col gap-0.5">
                          <span className="font-mono font-bold text-foreground">get(index)</span>
                          <span className="text-muted-foreground">Returns value at given position.</span>
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ADT vs UDT Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>ADTs vs User-Defined Types (UDTs)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left px-4 py-3 text-primary font-bold border-b-2 border-primary/20 bg-primary/5 rounded-tl-lg">Aspect</th>
                        <th className="text-left px-4 py-3 text-blue-400 font-bold border-b-2 border-blue-400/20 bg-blue-400/5">Abstract Data Types (ADTs)</th>
                        <th className="text-left px-4 py-3 text-emerald-400 font-bold border-b-2 border-emerald-400/20 bg-emerald-400/5 rounded-tr-lg">User-Defined Types (UDTs)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-3 font-medium border-b border-white/5">Focus</td>
                        <td className="px-4 py-3 text-muted-foreground border-b border-white/5">Allowed operations and their behavior, without implementation details.</td>
                        <td className="px-4 py-3 text-muted-foreground border-b border-white/5">How data is organized in memory and how operations are executed.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium border-b border-white/5">Purpose</td>
                        <td className="px-4 py-3 text-muted-foreground border-b border-white/5">Provides an abstract model for defining data structures conceptually.</td>
                        <td className="px-4 py-3 text-muted-foreground border-b border-white/5">Allows programmers to create concrete implementations using primitive types.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium border-b border-white/5">Implementation</td>
                        <td className="px-4 py-3 text-muted-foreground border-b border-white/5">Does not define how operations or data structure are implemented.</td>
                        <td className="px-4 py-3 text-muted-foreground border-b border-white/5">Specifies how to create and organize data types for implementing the structure.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium">Examples</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2 flex-wrap">
                            <span className="px-2 py-1 rounded bg-blue-400/10 text-blue-400 text-xs font-mono font-bold">List</span>
                            <span className="px-2 py-1 rounded bg-blue-400/10 text-blue-400 text-xs font-mono font-bold">Stack</span>
                            <span className="px-2 py-1 rounded bg-blue-400/10 text-blue-400 text-xs font-mono font-bold">Queue</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2 flex-wrap">
                            <span className="px-2 py-1 rounded bg-emerald-400/10 text-emerald-400 text-xs font-mono font-bold">Classes</span>
                            <span className="px-2 py-1 rounded bg-emerald-400/10 text-emerald-400 text-xs font-mono font-bold">Structs</span>
                            <span className="px-2 py-1 rounded bg-emerald-400/10 text-emerald-400 text-xs font-mono font-bold">Enums</span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Advantages & Disadvantages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-emerald-400/20 h-full">
                <CardHeader className="bg-emerald-400/5">
                  <CardTitle className="flex items-center gap-2 text-emerald-400">
                    <ShieldCheck size={20} />
                    Advantages
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div>
                    <h4 className="font-bold text-sm">Modularity</h4>
                    <p className="text-sm text-muted-foreground">Simplifies complex systems by breaking them into smaller, manageable pieces.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Security & Integrity</h4>
                    <p className="text-sm text-muted-foreground">Information hiding prevents unauthorized or accidental modification of internal data.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Reusability</h4>
                    <p className="text-sm text-muted-foreground">Once defined, the interface can be reused across different projects regardless of the backend logic.</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-amber-400/20 h-full">
                <CardHeader className="bg-amber-400/5">
                  <CardTitle className="flex items-center gap-2 text-amber-400">
                    <AlertTriangle size={20} />
                    Disadvantages
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div>
                    <h4 className="font-bold text-sm">Performance Overhead</h4>
                    <p className="text-sm text-muted-foreground">The layers of abstraction can sometimes lead to slightly higher memory or CPU usage.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Initial Complexity</h4>
                    <p className="text-sm text-muted-foreground">Designing a robust ADT requires more upfront planning and a steeper learning curve for beginners.</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Key Takeaway */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border-2 border-primary/20 text-center"
          >
            <h3 className="text-xl font-bold mb-3">Key Takeaway</h3>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              ADTs are the <span className="text-primary font-semibold">blueprints</span> of data structures.  
              They tell you <em>what</em> operations are available (push, pop, enqueue, dequeue),  
              but the <em>how</em> — whether you use arrays, linked lists, or trees under the hood — is entirely up to the implementer.  
              This separation is what makes software <span className="text-primary font-semibold">flexible, modular, and maintainable</span>.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default AdtPage;

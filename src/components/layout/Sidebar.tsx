import React from 'react';
import { NavLink } from 'react-router-dom';
import { Network, ListTree, Database, ChevronRight, CheckCircle2, BookOpen } from 'lucide-react';
import useUIStore from '../../store/useUIStore';
import clsx from 'clsx';

const navGroups = [
  {
    title: "Concepts",
    icon: <BookOpen size={18} />,
    items: [
      { id: 'adt', label: 'Abstract Data Types', path: '/app/adt' },
    ]
  },
  {
    title: "Foundations",
    icon: <Database size={18} />,
    items: [
      { id: 'arrays', label: 'Arrays', path: '/app/arrays' },
      { id: 'linked-lists', label: 'Linked Lists', path: '/app/linked-lists' },
      { id: 'stacks', label: 'Stacks', path: '/app/stacks' },
      { id: 'queues', label: 'Queues', path: '/app/queues' },
    ]
  },
  {
    title: "Trees",
    icon: <ListTree size={18} />,
    items: [
      { id: 'bst', label: 'Binary Search Tree', path: '/app/bst' },
      { id: 'avl', label: 'AVL Tree', path: '/app/avl' },
      { id: 'heaps', label: 'Heaps', path: '/app/heaps' },
    ]
  },
  {
    title: "Graphs",
    icon: <Network size={18} />,
    items: [
      { id: 'bfs', label: 'Breadth First Search', path: '/app/bfs' },
      { id: 'dfs', label: 'Depth First Search', path: '/app/dfs' },
      { id: 'dijkstra', label: 'Dijkstra', path: '/app/dijkstra' },
    ]
  },
  {
    title: "Algorithms",
    icon: <Database size={18} />,
    items: [
      { id: 'binary-search', label: 'Binary Search', path: '/app/binary-search' },
    ]
  }
];

const Sidebar: React.FC = () => {
  const { sidebarOpen } = useUIStore();

  return (
    <aside 
      className={clsx(
        "fixed inset-y-0 left-0 z-30 w-64 border-r border-white/5 bg-background/95 backdrop-blur-xl transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <NavLink to="/" className="text-2xl font-bold tracking-tight">
          Algo<span className="text-primary">Verse</span>
        </NavLink>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        {navGroups.map((group, idx) => (
          <div key={idx} className="space-y-3">
            <div className="flex items-center gap-2 px-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              {group.icon}
              <span>{group.title}</span>
            </div>
            <ul className="space-y-1">
              {group.items.map(item => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => clsx(
                      "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all group",
                      isActive 
                        ? "bg-primary/10 text-primary font-medium" 
                        : "text-foreground/80 hover:bg-secondary/80 hover:text-foreground"
                    )}
                  >
                    <span>{item.label}</span>
                    {/* Placeholder for completion checkmark */}
                    {['adt', 'arrays', 'binary-search', 'bst', 'avl', 'stacks', 'heaps', 'bfs', 'dfs', 'dijkstra'].includes(item.id) ? (
                      <CheckCircle2 size={14} className="text-accent" />
                    ) : (
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;

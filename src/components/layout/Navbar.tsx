import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Moon, Sun, LayoutDashboard } from 'lucide-react';
import useUIStore from '../../store/useUIStore';

const Navbar: React.FC = () => {
  const { toggleSidebar, theme, toggleTheme } = useUIStore();

  return (
    <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-white/5 bg-background/80 backdrop-blur-xl z-20 sticky top-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-md hover:bg-secondary/80 lg:hidden text-muted-foreground"
        >
          <Menu size={20} />
        </button>
        <Link to="/" className="text-xl font-bold tracking-tight lg:hidden">
          Algo<span className="text-primary">Verse</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 text-sm font-medium">
          <LayoutDashboard size={18} />
          <span className="hidden sm:inline">Progress Dashboard</span>
        </button>
        <div className="w-px h-6 bg-border mx-2" />
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;

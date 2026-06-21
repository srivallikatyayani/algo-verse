import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="z-10 text-center max-w-4xl space-y-8 glass-panel p-12 rounded-3xl">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Master Algorithms <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Through Interaction.
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          AlgoVerse is the premier interactive learning platform for Data Structures and Algorithms. 
          Visualize, experiment, and predict to build software engineering mastery.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link 
            to="/app/arrays" 
            className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]"
          >
            Start Learning <ArrowRight size={20} />
          </Link>
          <a 
            href="#features" 
            className="flex items-center gap-2 px-8 py-4 bg-secondary/80 text-secondary-foreground border border-white/10 rounded-full font-semibold hover:bg-secondary transition-all"
          >
            Explore Features
          </a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

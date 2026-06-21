import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  activeMode: 'learn' | 'playground' | 'challenge' | 'interview';
  setActiveMode: (mode: 'learn' | 'playground' | 'challenge' | 'interview') => void;
}

const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  theme: 'dark',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),
  activeMode: 'learn',
  setActiveMode: (mode) => set({ activeMode: mode }),
}));

export default useUIStore;

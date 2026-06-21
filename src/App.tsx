import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MainLayout from './components/layout/MainLayout';
import ArrayVisualizerPage from './pages/ArrayVisualizerPage';
import BstVisualizerPage from './pages/BstVisualizerPage';
import BinarySearchPage from './pages/BinarySearchPage';
import StackVisualizerPage from './pages/StackVisualizerPage';
import LinkedListVisualizerPage from './pages/LinkedListVisualizerPage';
import QueueVisualizerPage from './pages/QueueVisualizerPage';
import HeapVisualizerPage from './pages/HeapVisualizerPage';
import BfsVisualizerPage from './pages/BfsVisualizerPage';
import DfsVisualizerPage from './pages/DfsVisualizerPage';
import DijkstraVisualizerPage from './pages/DijkstraVisualizerPage';
import AdtPage from './pages/AdtPage';
import AvlVisualizerPage from './pages/AvlVisualizerPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<MainLayout />}>
          <Route path="adt" element={<AdtPage />} />
          <Route path="arrays" element={<ArrayVisualizerPage />} />
          <Route path="binary-search" element={<BinarySearchPage />} />
          <Route path="bst" element={<BstVisualizerPage />} />
          <Route path="avl" element={<AvlVisualizerPage />} />
          <Route path="stacks" element={<StackVisualizerPage />} />
          <Route path="linked-lists" element={<LinkedListVisualizerPage />} />
          <Route path="queues" element={<QueueVisualizerPage />} />
          <Route path="heaps" element={<HeapVisualizerPage />} />
          <Route path="bfs" element={<BfsVisualizerPage />} />
          <Route path="dfs" element={<DfsVisualizerPage />} />
          <Route path="dijkstra" element={<DijkstraVisualizerPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

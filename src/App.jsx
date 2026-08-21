import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import SortingPage from './pages/SortingPage';
import SearchingPage from './pages/SearchingPage';
import GraphPage from './pages/GraphPage';
import TreePage from './pages/TreePage';
import DPPage from './pages/DPPage';
import BacktrackingPage from './pages/BacktrackingPage';
import ComparisonPage from './pages/ComparisonPage';
import ProgressPage from './pages/ProgressPage';

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-gray-950">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/sorting" element={<SortingPage />} />
              <Route path="/searching" element={<SearchingPage />} />
              <Route path="/graph" element={<GraphPage />} />
              <Route path="/tree" element={<TreePage />} />
              <Route path="/dp" element={<DPPage />} />
              <Route path="/backtracking" element={<BacktrackingPage />} />
              <Route path="/compare" element={<ComparisonPage />} />
              <Route path="/progress" element={<ProgressPage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </ProgressProvider>
    </ThemeProvider>
  );
}

import { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

const ALL_ALGOS = [
  'bubble','selection','insertion','merge','quick','heap',
  'linear','binary','jump','interpolation',
  'bfs','dfs','dijkstra',
  'inorder','preorder','postorder',
  'fibonacci','knapsack','lcs',
  'nqueens','maze',
];

export function ProgressProvider({ children }) {
  const [learned, setLearned] = useState(() => {
    try { return JSON.parse(localStorage.getItem('vas_learned') || '[]'); }
    catch { return []; }
  });

  const [quizScores, setQuizScores] = useState(() => {
    try { return JSON.parse(localStorage.getItem('vas_quiz_scores') || '{}'); }
    catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem('vas_learned', JSON.stringify(learned));
  }, [learned]);

  useEffect(() => {
    localStorage.setItem('vas_quiz_scores', JSON.stringify(quizScores));
  }, [quizScores]);

  const markLearned = (algo) => {
    if (!learned.includes(algo)) setLearned(prev => [...prev, algo]);
  };

  const unmarkLearned = (algo) => {
    setLearned(prev => prev.filter(a => a !== algo));
  };

  const saveQuizScore = (algo, score, total) => {
    setQuizScores(prev => ({ ...prev, [algo]: { score, total, date: new Date().toLocaleDateString() } }));
  };

  const isLearned = (algo) => learned.includes(algo);
  const progress = Math.round((learned.length / ALL_ALGOS.length) * 100);

  return (
    <ProgressContext.Provider value={{ learned, markLearned, unmarkLearned, isLearned, progress, quizScores, saveQuizScore, total: ALL_ALGOS.length }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);

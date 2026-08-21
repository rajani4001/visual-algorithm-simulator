import { useState } from 'react';
import BacktrackingVisualizer from '../components/Visualizer/BacktrackingVisualizer';
import AlgoInfo from '../components/InfoPanel/AlgoInfo';
import QuizPanel from '../components/Quiz/QuizPanel';
import PageShell from '../components/Layout/PageShell';
import { backtrackingAlgorithms, sudokuAlgorithm } from '../data/backtrackingData';
import { useProgress } from '../context/ProgressContext';

const ALGOS = [
  { key: 'nqueens', label: 'N-Queens' },
  { key: 'maze',    label: 'Rat in a Maze' },
  { key: 'sudoku',  label: 'Sudoku Solver' },
];

// Merge sudoku into the lookup
const ALL_ALGO_DATA = {
  ...backtrackingAlgorithms,
  sudoku: sudokuAlgorithm,
};

export default function BacktrackingPage() {
  const [selected, setSelected] = useState('nqueens');
  const [rightTab, setRightTab] = useState('info');
  const { markLearned, isLearned } = useProgress();

  return (
    <PageShell
      icon="⊛" title="Backtracking Algorithms"
      subtitle="Watch the algorithm explore possibilities and backtrack on dead ends"
      algoList={ALGOS} selected={selected} onSelect={setSelected}
      isLearned={isLearned} rightTab={rightTab} setRightTab={setRightTab}
      rightPanel={
        rightTab === 'info'
          ? <AlgoInfo data={ALL_ALGO_DATA[selected]} algoKey={selected} onMarkLearned={markLearned} isLearned={isLearned(selected)} />
          : <QuizPanel algoKey={selected} algoName={ALL_ALGO_DATA[selected]?.name} />
      }>
      <BacktrackingVisualizer algorithm={selected} />
    </PageShell>
  );
}

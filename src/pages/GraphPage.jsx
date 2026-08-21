import { useState } from 'react';
import GraphVisualizer from '../components/Visualizer/GraphVisualizer';
import AlgoInfo from '../components/InfoPanel/AlgoInfo';
import QuizPanel from '../components/Quiz/QuizPanel';
import PageShell from '../components/Layout/PageShell';
import { graphAlgorithms } from '../data/graphData';
import { useProgress } from '../context/ProgressContext';

const ALGOS = [
  { key: 'bfs',      label: 'BFS' },
  { key: 'dfs',      label: 'DFS' },
  { key: 'dijkstra', label: "Dijkstra's" },
];

export default function GraphPage() {
  const [selected, setSelected] = useState('bfs');
  const [rightTab, setRightTab] = useState('info');
  const { markLearned, isLearned } = useProgress();

  return (
    <PageShell
      icon="⬡" title="Graph Algorithms"
      subtitle="Visualize traversal and shortest path on a weighted graph"
      algoList={ALGOS} selected={selected} onSelect={setSelected}
      isLearned={isLearned} rightTab={rightTab} setRightTab={setRightTab}
      rightPanel={
        rightTab === 'info'
          ? <AlgoInfo data={graphAlgorithms[selected]} algoKey={selected} onMarkLearned={markLearned} isLearned={isLearned(selected)} />
          : <QuizPanel algoKey={selected} algoName={graphAlgorithms[selected]?.name} />
      }>
      <GraphVisualizer algorithm={selected} />
    </PageShell>
  );
}

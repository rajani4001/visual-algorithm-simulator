import { useState } from 'react';
import DPVisualizer from '../components/Visualizer/DPVisualizer';
import AlgoInfo from '../components/InfoPanel/AlgoInfo';
import QuizPanel from '../components/Quiz/QuizPanel';
import PageShell from '../components/Layout/PageShell';
import { dpAlgorithms } from '../data/dpData';
import { useProgress } from '../context/ProgressContext';

const ALGOS = [
  { key: 'fibonacci', label: 'Fibonacci' },
  { key: 'knapsack',  label: '0/1 Knapsack' },
  { key: 'lcs',       label: 'LCS' },
];

export default function DPPage() {
  const [selected, setSelected] = useState('fibonacci');
  const [rightTab, setRightTab] = useState('info');
  const { markLearned, isLearned } = useProgress();

  return (
    <PageShell
      icon="⊞" title="Dynamic Programming"
      subtitle="Watch DP tables fill up cell by cell with live explanations"
      algoList={ALGOS} selected={selected} onSelect={setSelected}
      isLearned={isLearned} rightTab={rightTab} setRightTab={setRightTab}
      rightPanel={
        rightTab === 'info'
          ? <AlgoInfo data={dpAlgorithms[selected]} algoKey={selected} onMarkLearned={markLearned} isLearned={isLearned(selected)} />
          : <QuizPanel algoKey={selected} algoName={dpAlgorithms[selected]?.name} />
      }>
      <DPVisualizer algorithm={selected} />
    </PageShell>
  );
}

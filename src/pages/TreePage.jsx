import { useState } from 'react';
import TreeVisualizer from '../components/Visualizer/TreeVisualizer';
import AlgoInfo from '../components/InfoPanel/AlgoInfo';
import QuizPanel from '../components/Quiz/QuizPanel';
import PageShell from '../components/Layout/PageShell';
import { treeAlgorithms } from '../data/treeData';
import { useProgress } from '../context/ProgressContext';

const ALGOS = [
  { key: 'inorder',   label: 'Inorder' },
  { key: 'preorder',  label: 'Preorder' },
  { key: 'postorder', label: 'Postorder' },
];

export default function TreePage() {
  const [selected, setSelected] = useState('inorder');
  const [rightTab, setRightTab] = useState('info');
  const { markLearned, isLearned } = useProgress();

  return (
    <PageShell
      icon="⌥" title="Tree Algorithms"
      subtitle="Visualize binary tree traversal with live node highlighting"
      algoList={ALGOS} selected={selected} onSelect={setSelected}
      isLearned={isLearned} rightTab={rightTab} setRightTab={setRightTab}
      rightPanel={
        rightTab === 'info'
          ? <AlgoInfo data={treeAlgorithms[selected]} algoKey={selected} onMarkLearned={markLearned} isLearned={isLearned(selected)} />
          : <QuizPanel algoKey={selected} algoName={treeAlgorithms[selected]?.name} />
      }>
      <TreeVisualizer algorithm={selected} />
    </PageShell>
  );
}

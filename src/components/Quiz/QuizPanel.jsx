import { useState } from 'react';
import { quizData } from '../../data/quizData';
import { useProgress } from '../../context/ProgressContext';

export default function QuizPanel({ algoKey, algoName }) {
  const questions = quizData[algoKey];
  const { saveQuizScore, quizScores } = useProgress();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  if (!questions) return (
    <div className="rounded-2xl p-6 text-center text-gray-600 text-sm"
      style={{ background: '#0a0f1e', border: '1px solid rgba(255,255,255,0.07)' }}>
      No quiz available for this algorithm yet.
    </div>
  );

  const q = questions[current];
  const prevScore = quizScores[algoKey];

  const handleSelect = (idx) => { if (selected === null) setSelected(idx); };

  const handleNext = () => {
    const newAnswers = [...answers, selected];
    if (current < questions.length - 1) {
      setAnswers(newAnswers); setCurrent(c => c + 1); setSelected(null);
    } else {
      const score = newAnswers.filter((a, i) => a === questions[i].answer).length;
      saveQuizScore(algoKey, score, questions.length);
      setAnswers(newAnswers); setDone(true);
    }
  };

  const restart = () => { setCurrent(0); setSelected(null); setAnswers([]); setDone(false); };

  if (done) {
    const score = answers.filter((a, i) => a === questions[i].answer).length;
    const pct = Math.round((score / questions.length) * 100);
    const isGood = pct >= 75, isMid = pct >= 50;
    const accent = isGood ? '#22c55e' : isMid ? '#f59e0b' : '#ef4444';

    return (
      <div className="rounded-2xl p-5 flex flex-col gap-4"
        style={{ background: '#0a0f1e', border: '1px solid rgba(255,255,255,0.07)' }}>
        <h3 className="text-white font-bold text-base">Quiz Complete</h3>

        {/* Score */}
        <div className="rounded-xl p-5 text-center"
          style={{ background: `${accent}10`, border: `1px solid ${accent}30` }}>
          <p className="text-4xl font-black mb-1" style={{ color: accent }}>{score}/{questions.length}</p>
          <p className="text-sm" style={{ color: accent }}>
            {isGood ? '🎉 Excellent! You know this well.' : isMid ? '👍 Good effort! Review once more.' : '📚 Keep practicing!'}
          </p>
        </div>

        {/* Answer review */}
        <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
          {questions.map((q, i) => {
            const correct = answers[i] === q.answer;
            return (
              <div key={i} className="p-3 rounded-xl text-xs"
                style={{
                  background: correct ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                  border: `1px solid ${correct ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                }}>
                <p className="text-gray-300 mb-1 font-medium">{i + 1}. {q.q}</p>
                {!correct && <p className="text-red-400">✗ Your answer: {q.options[answers[i]]}</p>}
                <p style={{ color: correct ? '#4ade80' : '#4ade80' }}>✓ {q.options[q.answer]}</p>
              </div>
            );
          })}
        </div>

        <button onClick={restart}
          className="py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: '#0a0f1e', border: '1px solid rgba(255,255,255,0.07)' }}>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-white font-bold text-sm">{algoName} Quiz</h3>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>
          {current + 1} / {questions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full rounded-full h-1.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div className="h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${(current / questions.length) * 100}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
      </div>

      {prevScore && (
        <p className="text-gray-600 text-xs">Last score: {prevScore.score}/{prevScore.total} · {prevScore.date}</p>
      )}

      {/* Question */}
      <p className="text-white text-sm font-medium leading-relaxed">{q.q}</p>

      {/* Options */}
      <div className="flex flex-col gap-2">
        {q.options.map((opt, i) => {
          let bg = 'rgba(255,255,255,0.04)', color = '#9ca3af', border = 'rgba(255,255,255,0.08)';
          if (selected !== null) {
            if (i === q.answer) { bg = 'rgba(34,197,94,0.12)'; color = '#4ade80'; border = 'rgba(34,197,94,0.3)'; }
            else if (i === selected) { bg = 'rgba(239,68,68,0.12)'; color = '#f87171'; border = 'rgba(239,68,68,0.3)'; }
            else { bg = 'rgba(255,255,255,0.02)'; color = '#4b5563'; border = 'rgba(255,255,255,0.04)'; }
          }
          return (
            <button key={i} onClick={() => handleSelect(i)}
              className="px-4 py-2.5 rounded-xl text-sm text-left transition-all duration-150"
              style={{ background: bg, color, border: `1px solid ${border}` }}
              onMouseEnter={e => { if (selected === null) e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; }}
              onMouseLeave={e => { if (selected === null) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}>
              <span className="font-bold mr-2" style={{ color: '#6366f1' }}>{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <button onClick={handleNext}
          className="py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 self-stretch"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          {current < questions.length - 1 ? 'Next Question →' : 'Finish Quiz'}
        </button>
      )}
    </div>
  );
}

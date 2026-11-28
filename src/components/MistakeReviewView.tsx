import { useEffect, useState } from 'react';
import type { Exercise, Manifest, TopicData, UserProgress } from '../types/grammar';
import { ExerciseCard } from './ExerciseCard';
import type { RouteView } from './Header';

interface Props {
  manifest: Manifest;
  progress: UserProgress;
  onRecordAttempt: (topicId: string, exerciseId: string, isCorrect: boolean) => void;
  onNavigate: (route: RouteView) => void;
}

interface LoadedExercise {
  topicId: string;
  topicTitle: string;
  exercise: Exercise;
}

export function MistakeReviewView({ manifest, progress, onRecordAttempt, onNavigate }: Props) {
  const [mode, setMode] = useState<'mistakes' | 'diagnostic'>('mistakes');
  const [mistakeItems, setMistakeItems] = useState<LoadedExercise[]>([]);
  const [diagItems, setDiagItems] = useState<LoadedExercise[]>([]);
  const [diagLevel, setDiagLevel] = useState<'ALL' | 'A1' | 'A2' | 'B1'>('ALL');
  const [loading, setLoading] = useState(false);

  const mistakeTopicIds = Object.entries(progress.mistakeQueue)
    .filter(([, ids]) => ids.length > 0)
    .map(([tid]) => tid);

  useEffect(() => {
    if (mistakeTopicIds.length === 0) {
      setMistakeItems([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    Promise.all(
      mistakeTopicIds.map(tid =>
        fetch(`${import.meta.env.BASE_URL}data/topics/${tid}.json`).then(r => r.json() as Promise<TopicData>)
      )
    ).then(topics => {
      if (cancelled) return;
      const items: LoadedExercise[] = [];
      for (const t of topics) {
        const ids = new Set(progress.mistakeQueue[t.id] || []);
        for (const q of t.exercises) {
          if (ids.has(q.id)) {
            items.push({ topicId: t.id, topicTitle: `${t.level}: ${t.title}`, exercise: q });
          }
        }
      }
      setMistakeItems(items);
      setLoading(false);
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [progress.mistakeQueue]);

  const startDiagnostic = async (lvl: 'ALL' | 'A1' | 'A2' | 'B1', count: number) => {
    setDiagLevel(lvl);
    setMode('diagnostic');
    setLoading(true);
    try {
      const targetTopics = manifest.topics.filter(t => lvl === 'ALL' || t.level === lvl);
      const loaded = await Promise.all(
        targetTopics.map(t => fetch(`${import.meta.env.BASE_URL}data/topics/${t.id}.json`).then(r => r.json() as Promise<TopicData>))
      );
      const pool: LoadedExercise[] = [];
      for (const t of loaded) {
        // Sample 3 per topic then shuffle
        const shuffled = [...t.exercises].sort(() => Math.random() - 0.5).slice(0, 3);
        for (const ex of shuffled) {
          pool.push({ topicId: t.id, topicTitle: `${t.level}: ${t.title}`, exercise: ex });
        }
      }
      pool.sort(() => Math.random() - 0.5);
      setDiagItems(pool.slice(0, count));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '0.35rem' }}>
        Revision Lab (Fehler-Training &amp; Mixed Exam)
      </h1>
      <p className="secondary" style={{ marginBottom: '1.15rem' }}>
        Clear your missed exercises across all A1, A2 &amp; B1 topics, or generate a mixed cross-topic diagnostic test.
      </p>

      <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
        <div className="chip-row" role="group" aria-label="Revision lab modes">
          <button
            type="button"
            className="chip"
            aria-pressed={mode === 'mistakes'}
            onClick={() => setMode('mistakes')}
          >
            Weak Spots Queue ({mistakeItems.length})
          </button>
          <button
            type="button"
            className="chip"
            aria-pressed={mode === 'diagnostic'}
            onClick={() => (diagItems.length ? setMode('diagnostic') : startDiagnostic('ALL', 20))}
          >
            Mixed Diagnostic Exam
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn sm" onClick={() => startDiagnostic('A1', 20)}>20-Q A1 Mix</button>
          <button type="button" className="btn sm" onClick={() => startDiagnostic('A2', 20)}>20-Q A2 Mix</button>
          <button type="button" className="btn sm" onClick={() => startDiagnostic('B1', 20)}>20-Q B1 Mix</button>
          <button type="button" className="btn primary sm" onClick={() => startDiagnostic('ALL', 30)}>30-Q A1–B1 Exam</button>
        </div>
      </div>

      {loading && (
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p className="secondary">Loading exercises…</p>
        </div>
      )}

      {!loading && mode === 'mistakes' && (
        mistakeItems.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>Zero Pending Mistakes!</h2>
            <p className="secondary" style={{ marginBottom: '1rem' }}>
              Any exercise you answer incorrectly inside a topic or diagnostic quiz is automatically queued here until you get it right.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn primary sm" onClick={() => startDiagnostic('ALL', 20)}>
                Start 20-Q Mixed Diagnostic
              </button>
              <button type="button" className="btn sm" onClick={() => onNavigate({ name: 'level', level: 'A1' })}>
                Browse A1 Topics
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {mistakeItems.map((item, idx) => (
              <ExerciseCard
                key={`err-${item.exercise.id}`}
                exercise={item.exercise}
                indexLabel={`Mistake ${idx + 1}`}
                subtopicTitle={item.topicTitle}
                historyRecord={progress.exerciseHistory[item.exercise.id]}
                onAttempt={(qId, ok) => onRecordAttempt(item.topicId, qId, ok)}
              />
            ))}
          </div>
        )
      )}

      {!loading && mode === 'diagnostic' && (
        <div>
          <p className="muted" style={{ fontSize: '0.88rem', marginBottom: '0.75rem' }}>
            Showing {diagItems.length} mixed {diagLevel === 'ALL' ? 'A1–B1' : diagLevel} questions across topics
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {diagItems.map((item, idx) => (
              <ExerciseCard
                key={`diag-${item.exercise.id}-${idx}`}
                exercise={item.exercise}
                indexLabel={`Q${idx + 1}/${diagItems.length}`}
                subtopicTitle={item.topicTitle}
                historyRecord={progress.exerciseHistory[item.exercise.id]}
                onAttempt={(qId, ok) => onRecordAttempt(item.topicId, qId, ok)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

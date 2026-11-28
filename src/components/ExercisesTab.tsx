import { useMemo, useState } from 'react';
import type { Difficulty, Exercise, ExerciseRecord, ExerciseType, TopicData } from '../types/grammar';
import { ExerciseCard } from './ExerciseCard';

const TYPE_OPTIONS: { value: 'all' | ExerciseType; label: string }[] = [
  { value: 'all', label: 'All formats' },
  { value: 'mcq', label: 'Multiple Choice' },
  { value: 'fill', label: 'Fill in the Blank' },
  { value: 'reorder', label: 'Word Order' },
  { value: 'error_fix', label: 'Error Spot & Fix' },
  { value: 'transform', label: 'Transform' },
  { value: 'contrast', label: 'Binary Contrast' },
];

interface Props {
  topic: TopicData;
  initialSubtopic?: string;
  exerciseHistory: Record<string, ExerciseRecord>;
  onRecordAttempt: (topicId: string, exerciseId: string, isCorrect: boolean) => void;
}

export function ExercisesTab({ topic, initialSubtopic, exerciseHistory, onRecordAttempt }: Props) {
  const [mode, setMode] = useState<'browse' | 'quiz'>('browse');
  const [subFilter, setSubFilter] = useState(initialSubtopic || 'all');
  const [typeFilter, setTypeFilter] = useState<'all' | ExerciseType>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | Difficulty>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'missed'>('all');
  const [limit, setLimit] = useState(15);

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<Exercise[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, boolean>>({});

  const subtopicMap = useMemo(
    () => Object.fromEntries(topic.subtopics.map(s => [s.id, s.title])),
    [topic.subtopics]
  );

  const filtered = useMemo(() => {
    return topic.exercises.filter(q => {
      if (subFilter !== 'all' && q.subtopicId !== subFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      const rec = exerciseHistory[q.id];
      if (statusFilter === 'unanswered' && rec) return false;
      if (statusFilter === 'missed' && (!rec || rec.lastCorrect)) return false;
      return true;
    });
  }, [topic.exercises, subFilter, typeFilter, diffFilter, statusFilter, exerciseHistory]);

  const startQuiz = (count: number) => {
    const copy = [...topic.exercises];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setQuizQuestions(copy.slice(0, count));
    setQuizScores({});
    setMode('quiz');
  };

  const quizAnswered = Object.keys(quizScores).length;
  const quizCorrect = Object.values(quizScores).filter(Boolean).length;

  return (
    <div>
      <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
        <div className="chip-row" role="group" aria-label="Exercise mode">
          <button
            type="button"
            className="chip"
            aria-pressed={mode === 'browse'}
            onClick={() => setMode('browse')}
          >
            Practice Browser ({topic.exercises.length})
          </button>
          <button
            type="button"
            className="chip"
            aria-pressed={mode === 'quiz'}
            onClick={() => (quizQuestions.length ? setMode('quiz') : startQuiz(15))}
          >
            Topic Revision Quiz
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn sm" onClick={() => startQuiz(15)}>
            New 15-Q Test
          </button>
          <button type="button" className="btn primary sm" onClick={() => startQuiz(25)}>
            New 25-Q Comprehensive Test
          </button>
        </div>
      </div>

      {mode === 'browse' ? (
        <>
          <div className="filter-bar">
            <select
              className="select"
              aria-label="Filter exercises by subtopic"
              value={subFilter}
              onChange={e => { setSubFilter(e.target.value); setLimit(15); }}
              style={{ maxInlineSize: '260px' }}
            >
              <option value="all">All subtopics ({topic.exercises.length})</option>
              {topic.subtopics.map(st => (
                <option key={st.id} value={st.id}>{st.title}</option>
              ))}
            </select>

            <select
              className="select"
              aria-label="Filter by exercise format"
              value={typeFilter}
              onChange={e => { setTypeFilter(e.target.value as 'all' | ExerciseType); setLimit(15); }}
            >
              {TYPE_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            <select
              className="select"
              aria-label="Filter by difficulty"
              value={diffFilter}
              onChange={e => { setDiffFilter(e.target.value as 'all' | Difficulty); setLimit(15); }}
            >
              <option value="all">All difficulties</option>
              <option value="basis">Basis</option>
              <option value="sicher">Sicher</option>
              <option value="profi">Profi</option>
            </select>

            <select
              className="select"
              aria-label="Filter by mastery status"
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value as 'all' | 'unanswered' | 'missed'); setLimit(15); }}
            >
              <option value="all">All status</option>
              <option value="unanswered">Unanswered only</option>
              <option value="missed">Missed / Weak spots</option>
            </select>
          </div>

          <p className="muted" style={{ fontSize: '0.86rem', marginBottom: '0.75rem' }}>
            Showing {Math.min(limit, filtered.length)} of {filtered.length} exercises
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {filtered.slice(0, limit).map((ex, i) => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                indexLabel={`#${i + 1}`}
                subtopicTitle={subtopicMap[ex.subtopicId]}
                historyRecord={exerciseHistory[ex.id]}
                onAttempt={(qId, ok) => onRecordAttempt(topic.id, qId, ok)}
              />
            ))}
          </div>

          {filtered.length > limit && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem' }}>
              <button type="button" className="btn primary" onClick={() => setLimit(l => l + 20)}>
                Load 20 more ({filtered.length - limit} remaining)
              </button>
              <button type="button" className="btn" onClick={() => setLimit(filtered.length)}>
                Show all {filtered.length}
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: '1.75rem' }}>
              <p className="secondary">No exercises match these filters.</p>
              <button
                type="button"
                className="btn sm"
                onClick={() => { setSubFilter('all'); setTypeFilter('all'); setDiffFilter('all'); setStatusFilter('all'); }}
              >
                Reset filters
              </button>
            </div>
          )}
        </>
      ) : (
        <div>
          <div className="card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <strong>Revision Quiz Progress:</strong> {quizAnswered} / {quizQuestions.length} answered • Score: {quizCorrect} / {quizAnswered || 0}
            </div>
            <div className="progress-track" style={{ maxInlineSize: '260px' }}>
              <div className="progress-fill" style={{ inlineSize: `${quizQuestions.length ? Math.round((quizAnswered / quizQuestions.length) * 100) : 0}%` }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {quizQuestions.map((ex, idx) => (
              <ExerciseCard
                key={`quiz-${ex.id}`}
                exercise={ex}
                indexLabel={`Q${idx + 1}/${quizQuestions.length}`}
                subtopicTitle={subtopicMap[ex.subtopicId]}
                onAttempt={(qId, ok) => {
                  setQuizScores(prev => (qId in prev ? prev : { ...prev, [qId]: ok }));
                  onRecordAttempt(topic.id, qId, ok);
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

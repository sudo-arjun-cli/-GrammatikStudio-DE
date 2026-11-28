import { useRef, useState } from 'react';
import type { Exercise, ExerciseRecord } from '../types/grammar';

const UMLAUTS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

const TYPE_LABELS: Record<Exercise['type'], string> = {
  mcq: 'Multiple Choice',
  fill: 'Fill in the Blank',
  reorder: 'Word Order Builder',
  error_fix: 'Error Spot & Fix',
  transform: 'Sentence Transform',
  contrast: 'Binary Contrast',
};

interface Props {
  exercise: Exercise;
  subtopicTitle?: string;
  historyRecord?: ExerciseRecord;
  onAttempt: (exerciseId: string, isCorrect: boolean) => void;
  indexLabel?: string;
}

function normalizeGerman(s: string) {
  return s.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
}

export function ExerciseCard({ exercise, subtopicTitle, historyRecord, onAttempt, indexLabel }: Props) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [textInput, setTextInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [capWarning, setCapWarning] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const insertChar = (ch: string) => {
    const el = inputRef.current;
    if (!el) {
      setTextInput(v => v + ch);
      return;
    }
    const start = el.selectionStart ?? textInput.length;
    const end = el.selectionEnd ?? textInput.length;
    const next = textInput.slice(0, start) + ch + textInput.slice(end);
    setTextInput(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + 1, start + 1);
    });
  };

  const resetAttempt = () => {
    setSelectedIdx(null);
    setTextInput('');
    setPlacedIndices([]);
    setResult(null);
    setCapWarning(false);
  };

  const handleMcqOrErrorOrContrast = (idx: number, answerIdx: number) => {
    if (result !== null) return;
    setSelectedIdx(idx);
    const ok = idx === answerIdx;
    setResult(ok ? 'correct' : 'wrong');
    onAttempt(exercise.id, ok);
  };

  const handleTextSubmit = (accepted: string[]) => {
    if (result !== null || !textInput.trim()) return;
    const userNorm = normalizeGerman(textInput);
    const exactMatch = accepted.some(a => normalizeGerman(a) === userNorm);
    const ciMatch = accepted.some(a => normalizeGerman(a).toLowerCase() === userNorm.toLowerCase());
    const ok = exactMatch || ciMatch;
    setCapWarning(!exactMatch && ciMatch);
    setResult(ok ? 'correct' : 'wrong');
    onAttempt(exercise.id, ok);
  };

  const handleReorderCheck = () => {
    if (exercise.type !== 'reorder' || result !== null) return;
    const built = placedIndices.map(i => exercise.tokens[i]).join(' ');
    const target = exercise.correctOrder.join(' ');
    const ok = built === target;
    setResult(ok ? 'correct' : 'wrong');
    onAttempt(exercise.id, ok);
  };

  return (
    <article className="exercise-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {indexLabel && <span className="badge">{indexLabel}</span>}
          <span className="badge accent">{TYPE_LABELS[exercise.type]}</span>
          <span className="badge">{exercise.difficulty}</span>
          {subtopicTitle && <span className="badge">{subtopicTitle}</span>}
        </div>
        {historyRecord && (
          <span className={`badge ${historyRecord.lastCorrect ? 'success' : 'danger'}`}>
            {historyRecord.lastCorrect ? 'Mastered' : `Missed (${historyRecord.wrong}x)`}
          </span>
        )}
      </div>

      <p style={{ margin: 0, fontWeight: 600 }}>{exercise.prompt}</p>

      {exercise.type === 'mcq' && (
        <>
          <p lang="de" className="german-phrase" style={{ margin: 0, fontSize: '1.06rem' }}>{exercise.sentence}</p>
          <div className="option-grid">
            {exercise.options.map((opt, idx) => {
              const cls =
                result === null ? 'option-btn'
                : idx === exercise.answerIndex ? 'option-btn correct'
                : idx === selectedIdx ? 'option-btn wrong'
                : 'option-btn';
              return (
                <button
                  key={idx}
                  type="button"
                  lang="de"
                  className={cls}
                  disabled={result !== null}
                  onClick={() => handleMcqOrErrorOrContrast(idx, exercise.answerIndex)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      {exercise.type === 'contrast' && (
        <>
          <p lang="de" className="german-phrase" style={{ margin: 0, fontSize: '1.06rem' }}>{exercise.sentence}</p>
          <div className="option-grid">
            {exercise.pair.map((opt, idx) => {
              const cls =
                result === null ? 'option-btn'
                : idx === exercise.answerIndex ? 'option-btn correct'
                : idx === selectedIdx ? 'option-btn wrong'
                : 'option-btn';
              return (
                <button
                  key={idx}
                  type="button"
                  lang="de"
                  className={cls}
                  disabled={result !== null}
                  onClick={() => handleMcqOrErrorOrContrast(idx, exercise.answerIndex)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      {exercise.type === 'error_fix' && (
        <>
          <div className="feedback-banner err" style={{ margin: 0 }}>
            <strong lang="de">{exercise.sentenceWithError}</strong>
            <div style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>
              Fix segment: <u>{exercise.wrongSegment}</u>
            </div>
          </div>
          <div className="option-grid">
            {exercise.options.map((opt, idx) => {
              const cls =
                result === null ? 'option-btn'
                : idx === exercise.answerIndex ? 'option-btn correct'
                : idx === selectedIdx ? 'option-btn wrong'
                : 'option-btn';
              return (
                <button
                  key={idx}
                  type="button"
                  lang="de"
                  className={cls}
                  disabled={result !== null}
                  onClick={() => handleMcqOrErrorOrContrast(idx, exercise.answerIndex)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      {(exercise.type === 'fill' || exercise.type === 'transform') && (
        <form
          onSubmit={e => {
            e.preventDefault();
            handleTextSubmit(exercise.acceptedAnswers);
          }}
        >
          {exercise.type === 'fill' ? (
            <p lang="de" className="german-phrase" style={{ margin: '0 0 0.5rem', fontSize: '1.04rem' }}>
              {exercise.before}{' '}
              <input
                ref={inputRef}
                type="text"
                lang="de"
                className="input"
                aria-label="Fill in the blank"
                value={textInput}
                disabled={result !== null}
                onChange={e => setTextInput(e.target.value)}
                style={{ inlineSize: 'min(220px, 100%)', display: 'inline-block', marginInline: '0.2rem' }}
                placeholder="…"
              />{' '}
              {exercise.after}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <p lang="de" className="german-phrase" style={{ margin: 0, fontSize: '1.04rem' }}>
                {exercise.sourceSentence}
              </p>
              <span className="badge accent" style={{ alignSelf: 'flex-start' }}>{exercise.instruction}</span>
              <input
                ref={inputRef}
                type="text"
                lang="de"
                className="input"
                aria-label="Transformed German sentence"
                value={textInput}
                disabled={result !== null}
                onChange={e => setTextInput(e.target.value)}
                placeholder="Type the transformed German sentence…"
                style={{ inlineSize: '100%' }}
              />
            </div>
          )}

          <div className="umlaut-bar" aria-label="Insert German special characters">
            {UMLAUTS.map(ch => (
              <button
                key={ch}
                type="button"
                className="umlaut-key"
                disabled={result !== null}
                onClick={() => insertChar(ch)}
              >
                {ch}
              </button>
            ))}
            {exercise.hint && (
              <button type="button" className="btn sm" onClick={() => setShowHint(h => !h)}>
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
            )}
            <button type="submit" className="btn primary sm" disabled={result !== null || !textInput.trim()}>
              Check Answer
            </button>
          </div>
          {showHint && exercise.hint && (
            <p className="muted" style={{ fontSize: '0.84rem', margin: '0.4rem 0 0' }}>Hint: {exercise.hint}</p>
          )}
        </form>
      )}

      {exercise.type === 'reorder' && (
        <div>
          <p className="secondary" style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>
            Meaning: {exercise.en}
          </p>
          <div className="token-slot" aria-label="Assembled German sentence">
            {placedIndices.length === 0 ? (
              <span className="muted" style={{ fontSize: '0.86rem' }}>Click word tiles below in order…</span>
            ) : (
              placedIndices.map((tokIdx, pos) => (
                <button
                  key={`${tokIdx}-${pos}`}
                  type="button"
                  lang="de"
                  className="token-pill placed"
                  disabled={result !== null}
                  onClick={() => setPlacedIndices(prev => prev.filter((_, p) => p !== pos))}
                >
                  {exercise.tokens[tokIdx]}
                </button>
              ))
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.6rem' }}>
            {exercise.tokens.map((tok, idx) => {
              const used = placedIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  lang="de"
                  className="token-pill"
                  disabled={used || result !== null}
                  style={{ opacity: used ? 0.35 : 1 }}
                  onClick={() => setPlacedIndices(prev => [...prev, idx])}
                >
                  {tok}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.7rem' }}>
            <button
              type="button"
              className="btn primary sm"
              disabled={result !== null || placedIndices.length !== exercise.tokens.length}
              onClick={handleReorderCheck}
            >
              Check Order
            </button>
            <button
              type="button"
              className="btn sm"
              disabled={result !== null || placedIndices.length === 0}
              onClick={() => setPlacedIndices([])}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {result !== null && (
        <div className={`feedback-banner ${result === 'correct' ? 'ok' : 'err'}`} role="status">
          <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
            {result === 'correct' ? '✓ Richtig!' : '✗ Nicht ganz richtig.'}
          </div>
          {capWarning && (
            <div style={{ fontSize: '0.84rem', marginBottom: '0.25rem' }}>
              Watch German capitalization: expected <strong lang="de">{
                (exercise.type === 'fill' || exercise.type === 'transform') ? exercise.acceptedAnswers[0] : ''
              }</strong>.
            </div>
          )}
          {result === 'wrong' && (
            <div style={{ marginBottom: '0.25rem' }}>
              Correct answer:{' '}
              <strong lang="de">
                {exercise.type === 'mcq' && exercise.options[exercise.answerIndex]}
                {exercise.type === 'contrast' && exercise.pair[exercise.answerIndex]}
                {exercise.type === 'error_fix' && exercise.correctedSentence}
                {(exercise.type === 'fill' || exercise.type === 'transform') && exercise.acceptedAnswers[0]}
                {exercise.type === 'reorder' && exercise.correctOrder.join(' ')}
              </strong>
            </div>
          )}
          <div style={{ fontSize: '0.88rem' }}>{exercise.explanation}</div>
          <div style={{ marginTop: '0.5rem' }}>
            <button type="button" className="btn sm" onClick={resetAttempt}>Try again</button>
          </div>
        </div>
      )}
    </article>
  );
}

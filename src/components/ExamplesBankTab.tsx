import { useMemo, useState } from 'react';
import { Bookmark, Eye, EyeOff, Volume2 } from 'lucide-react';
import type { ExampleSentence, SampleType, TopicData } from '../types/grammar';

const SAMPLE_TYPES: ('All' | SampleType)[] = [
  'All',
  'Alltag',
  'Dialog',
  'Kontrast',
  'Beruf & Studium',
  'Reise & Freizeit',
];

interface Props {
  topic: TopicData;
  initialSubtopic?: string;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  speech: {
    supported: boolean;
    slowMode: boolean;
    setSlowMode: (v: boolean) => void;
    speakingId: string | null;
    speak: (text: string, id?: string) => void;
  };
}

function renderHighlighted(text: string, highlight: string, showHighlight: boolean) {
  if (!showHighlight || !highlight || highlight.includes('/') || highlight.includes('...')) {
    return text;
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);
  return (
    <>
      {before}
      <mark className="highlight-mark">{match}</mark>
      {after}
    </>
  );
}

export function ExamplesBankTab({
  topic,
  initialSubtopic,
  bookmarkedIds,
  onToggleBookmark,
  speech,
}: Props) {
  const [search, setSearch] = useState('');
  const [subtopicFilter, setSubtopicFilter] = useState(initialSubtopic || 'all');
  const [typeFilter, setTypeFilter] = useState<'All' | SampleType>('All');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [hideEnglish, setHideEnglish] = useState(false);
  const [showHighlights, setShowHighlights] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [limit, setLimit] = useState(25);

  const subtopicTitleMap = useMemo(
    () => Object.fromEntries(topic.subtopics.map(s => [s.id, s.title])),
    [topic.subtopics]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return topic.examples.filter((ex: ExampleSentence) => {
      if (subtopicFilter !== 'all' && ex.subtopicId !== subtopicFilter) return false;
      if (typeFilter !== 'All' && ex.type !== typeFilter) return false;
      if (onlyBookmarks && !bookmarkedIds.includes(ex.id)) return false;
      if (q && !ex.de.toLowerCase().includes(q) && !ex.en.toLowerCase().includes(q) && !ex.note.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [topic.examples, subtopicFilter, typeFilter, onlyBookmarks, bookmarkedIds, search]);

  const visible = filtered.slice(0, limit);

  return (
    <div>
      <div className="filter-bar">
        <input
          type="search"
          className="input"
          placeholder="Search German or English sentences…"
          aria-label="Search example sentences"
          value={search}
          onChange={e => { setSearch(e.target.value); setLimit(25); }}
          style={{ flex: '1 1 220px' }}
        />

        <select
          className="select"
          aria-label="Filter by subtopic"
          value={subtopicFilter}
          onChange={e => { setSubtopicFilter(e.target.value); setLimit(25); }}
          style={{ maxInlineSize: '260px' }}
        >
          <option value="all">All subtopics ({topic.examples.length})</option>
          {topic.subtopics.map(st => (
            <option key={st.id} value={st.id}>{st.title}</option>
          ))}
        </select>

        <button
          type="button"
          className="chip"
          aria-pressed={hideEnglish}
          onClick={() => setHideEnglish(v => !v)}
        >
          {hideEnglish ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}{' '}
          Active Recall (Hide English)
        </button>

        <button
          type="button"
          className="chip"
          aria-pressed={showHighlights}
          onClick={() => setShowHighlights(v => !v)}
        >
          Grammar Highlights
        </button>

        <button
          type="button"
          className="chip"
          aria-pressed={onlyBookmarks}
          onClick={() => setOnlyBookmarks(v => !v)}
        >
          Bookmarked Only
        </button>

        {speech.supported && (
          <button
            type="button"
            className="chip"
            aria-pressed={speech.slowMode}
            onClick={() => speech.setSlowMode(!speech.slowMode)}
          >
            Audio: {speech.slowMode ? '0.8x Slow' : '1.0x Normal'}
          </button>
        )}
      </div>

      <div className="chip-row" role="group" aria-label="Sample types" style={{ marginBottom: '0.9rem' }}>
        {SAMPLE_TYPES.map(t => {
          const count = t === 'All' ? topic.examples.length : (topic.sampleCounts?.[t] ?? topic.examples.filter(e => e.type === t).length);
          return (
            <button
              key={t}
              type="button"
              className="chip"
              aria-pressed={typeFilter === t}
              onClick={() => { setTypeFilter(t); setLimit(25); }}
            >
              {t} ({count})
            </button>
          );
        })}
      </div>

      <p className="muted" style={{ fontSize: '0.86rem', marginBottom: '0.75rem' }}>
        Showing {visible.length} of {filtered.length} matching sentences
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {visible.map(ex => {
          const isBookmarked = bookmarkedIds.includes(ex.id);
          const enVisible = !hideEnglish || Boolean(revealedIds[ex.id]);

          return (
            <article key={ex.id} className="example-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="badge accent">{ex.type}</span>
                  <span className="badge">{subtopicTitleMap[ex.subtopicId] || ex.subtopicId}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {speech.supported && (
                    <button
                      type="button"
                      className="btn sm"
                      aria-label={`Listen to German sentence: ${ex.de}`}
                      onClick={() => speech.speak(ex.de, ex.id)}
                    >
                      <Volume2 size={14} aria-hidden="true" />
                      {speech.speakingId === ex.id ? 'Playing…' : 'Listen'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn sm"
                    aria-pressed={isBookmarked}
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark example'}
                    onClick={() => onToggleBookmark(ex.id)}
                  >
                    <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {ex.dialogPair ? (
                <div className="dialog-box">
                  <p lang="de" style={{ margin: 0, fontWeight: 600 }}>A: {ex.dialogPair.speakerA}</p>
                  <p lang="de" style={{ margin: 0, fontWeight: 600 }}>B: {ex.dialogPair.speakerB}</p>
                  {enVisible && (
                    <p className="secondary" style={{ margin: '0.2rem 0 0', fontSize: '0.86rem' }}>
                      A: {ex.dialogPair.enA} — B: {ex.dialogPair.enB}
                    </p>
                  )}
                </div>
              ) : (
                <>
                  <p lang="de" className="german-phrase" style={{ margin: 0, fontSize: '1.05rem' }}>
                    {renderHighlighted(ex.de, ex.highlight, showHighlights)}
                  </p>
                  {enVisible ? (
                    <p className="secondary" style={{ margin: 0, fontSize: '0.92rem' }}>{ex.en}</p>
                  ) : (
                    <div>
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() => setRevealedIds(prev => ({ ...prev, [ex.id]: true }))}
                      >
                        Reveal English &amp; Note
                      </button>
                    </div>
                  )}
                </>
              )}

              {ex.contrastPair && enVisible && (
                <div className="contrast-box">
                  <strong lang="de">Compare: {ex.contrastPair.otherDe}</strong>
                  <div className="secondary">{ex.contrastPair.why}</div>
                </div>
              )}

              {enVisible && ex.note && (
                <p className="muted" style={{ margin: 0, fontSize: '0.83rem' }}>
                  <strong>Note:</strong> {ex.note}
                </p>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length > visible.length && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.25rem' }}>
          <button type="button" className="btn primary" onClick={() => setLimit(l => l + 25)}>
            Load 25 more ({filtered.length - visible.length} remaining)
          </button>
          <button type="button" className="btn" onClick={() => setLimit(filtered.length)}>
            Show all {filtered.length}
          </button>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '1.75rem' }}>
          <p className="secondary">No example sentences match these filters.</p>
          <button
            type="button"
            className="btn sm"
            onClick={() => { setSearch(''); setSubtopicFilter('all'); setTypeFilter('All'); setOnlyBookmarks(false); }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

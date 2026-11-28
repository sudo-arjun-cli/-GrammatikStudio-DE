import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { LevelId, Manifest, UserProgress } from '../types/grammar';
import type { RouteView } from './Header';

interface Props {
  level: LevelId;
  manifest: Manifest;
  progress: UserProgress;
  onNavigate: (route: RouteView) => void;
}

export function LevelView({ level, manifest, progress, onNavigate }: Props) {
  const [query, setQuery] = useState('');
  const levelMeta = manifest.levels.find(l => l.id === level)!;
  const topics = useMemo(() => {
    const list = manifest.topics.filter(t => t.level === level);
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      t =>
        t.title.toLowerCase().includes(q) ||
        t.deTitle.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.subtopics.some(s => s.title.toLowerCase().includes(q))
    );
  }, [manifest.topics, level, query]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <span className={`badge ${level.toLowerCase()}`}>{levelMeta.badge}</span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', margin: '0.35rem 0 0.25rem' }}>
            {levelMeta.title}
          </h1>
          <p className="secondary" style={{ margin: 0 }}>{levelMeta.description}</p>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Search size={16} aria-hidden="true" className="muted" />
          <span className="sr-only">Filter {level} topics and subtopics</span>
          <input
            type="search"
            className="input"
            placeholder={`Search ${level} topics or subtopics…`}
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ minInlineSize: '250px' }}
          />
        </label>
      </div>

      <div className="grid-2">
        {topics.map(topic => {
          const prefix = `${topic.id}-q-`;
          const attempted = Object.entries(progress.exerciseHistory).filter(([id]) => id.startsWith(prefix));
          const mastered = attempted.filter(([, rec]) => rec.lastCorrect).length;
          const pct = Math.round((mastered / topic.exerciseCount) * 100);

          return (
            <div key={topic.id} className="topic-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span className={`badge ${level.toLowerCase()}`}>{level} • Topic {topic.order}</span>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>
                    {topic.exampleCount} examples • {topic.exerciseCount} exercises
                  </span>
                </div>
                <h2 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{topic.order}. {topic.title}</h2>
                <p className="muted" style={{ fontSize: '0.84rem', marginBottom: '0.6rem' }} lang="de">{topic.deTitle}</p>

                <div className="pill-list">
                  {topic.subtopics.slice(0, 6).map(st => (
                    <span key={st.id} className="subtopic-pill">{st.title}</span>
                  ))}
                  {topic.subtopics.length > 6 && (
                    <span className="subtopic-pill">+{topic.subtopics.length - 6} more</span>
                  )}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.3rem' }}>
                  <span className="muted">Exercise mastery: {mastered}/{topic.exerciseCount} ({pct}%)</span>
                </div>
                <div className="progress-track" style={{ marginBottom: '0.75rem', blockSize: '7px' }}>
                  <div className="progress-fill" style={{ inlineSize: `${pct}%` }} />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn primary sm"
                    onClick={() => onNavigate({ name: 'topic', topicId: topic.id, initialTab: 'rules' })}
                  >
                    Study Rules <ArrowRight size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => onNavigate({ name: 'topic', topicId: topic.id, initialTab: 'examples' })}
                  >
                    Examples ({topic.exampleCount})
                  </button>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => onNavigate({ name: 'topic', topicId: topic.id, initialTab: 'exercises' })}
                  >
                    Practice ({topic.exerciseCount})
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {topics.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p className="secondary">No {level} topics match „{query}“.</p>
          <button type="button" className="btn sm" onClick={() => setQuery('')}>Clear search</button>
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { ExerciseRecord, Manifest, TopicData, UserProgress } from '../types/grammar';
import type { RouteView } from './Header';
import { GrammarRulesTab } from './GrammarRulesTab';
import { ExamplesBankTab } from './ExamplesBankTab';
import { ExercisesTab } from './ExercisesTab';

type TabKey = 'rules' | 'examples' | 'exercises';

interface Props {
  topicId: string;
  initialTab?: TabKey;
  initialSubtopic?: string;
  manifest: Manifest;
  progress: UserProgress;
  onRecordAttempt: (topicId: string, exerciseId: string, isCorrect: boolean) => void;
  onToggleBookmark: (exampleId: string) => void;
  onToggleChecklist: (checklistId: string) => void;
  onVisitTopic: (topicId: string) => void;
  onNavigate: (route: RouteView) => void;
  speech: {
    supported: boolean;
    slowMode: boolean;
    setSlowMode: (v: boolean) => void;
    speakingId: string | null;
    speak: (text: string, id?: string) => void;
  };
}

const topicCache = new Map<string, TopicData>();

export function TopicView({
  topicId,
  initialTab = 'rules',
  initialSubtopic,
  manifest,
  progress,
  onRecordAttempt,
  onToggleBookmark,
  onToggleChecklist,
  onVisitTopic,
  onNavigate,
  speech,
}: Props) {
  const [topic, setTopic] = useState<TopicData | null>(() => topicCache.get(topicId) || null);
  const [error, setError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({
    rules: null,
    examples: null,
    exercises: null,
  });
  const panelRefs = useRef<Record<TabKey, HTMLDivElement | null>>({
    rules: null,
    examples: null,
    exercises: null,
  });

  useEffect(() => {
    setActiveTab(initialTab);
  }, [topicId, initialTab]);

  useEffect(() => {
    onVisitTopic(topicId);
  }, [topicId, onVisitTopic]);

  // Conditionally load focusgroup polyfill when native support is missing (tabs guide)
  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
      import('@microsoft/focusgroup-polyfill').then(mod => {
        if (typeof mod.polyfill === 'function') mod.polyfill(document.documentElement);
      }).catch(() => {});
    }
  }, []);

  // Load lazy topic JSON
  useEffect(() => {
    let cancelled = false;
    const cached = topicCache.get(topicId);
    if (cached) {
      setTopic(cached);
      setError('');
      return;
    }
    setTopic(null);
    setError('');
    fetch(`${import.meta.env.BASE_URL}data/topics/${topicId}.json`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<TopicData>;
      })
      .then(data => {
        if (cancelled) return;
        topicCache.set(topicId, data);
        setTopic(data);
      })
      .catch(err => {
        if (!cancelled) setError(String(err));
      });
    return () => { cancelled = true; };
  }, [topicId]);

  // Keep find-in-page beforematch synced for hidden="until-found" tabpanels
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    (['rules', 'examples', 'exercises'] as TabKey[]).forEach(key => {
      const panel = panelRefs.current[key];
      if (!panel) return;
      const handler = () => setActiveTab(key);
      panel.addEventListener('beforematch', handler);
      cleanups.push(() => panel.removeEventListener('beforematch', handler));
    });
    return () => cleanups.forEach(fn => fn());
  }, [topic]);

  // Move focusgroupstart & scroll selected tab into view
  const selectTab = (key: TabKey) => {
    setActiveTab(key);
    tabRefs.current[key]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, current: TabKey) => {
    const order: TabKey[] = ['rules', 'examples', 'exercises'];
    const idx = order.indexOf(current);
    if (e.key === 'ArrowRight') {
      const next = order[(idx + 1) % order.length];
      selectTab(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      const prev = order[(idx - 1 + order.length) % order.length];
      selectTab(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  const summary = manifest.topics.find(t => t.id === topicId);
  const relatedChecklist = manifest.checklist.filter(c => c.topicId === topicId);

  if (error) {
    return (
      <div className="card">
        <p className="feedback-banner err">Failed to load topic data: {error}</p>
        <button type="button" className="btn sm" onClick={() => onNavigate({ name: 'dashboard' })}>Back to Overview</button>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
        <p className="secondary">Loading {summary?.title || topicId}…</p>
      </div>
    );
  }

  const masteredCount = topic.exercises.filter(q => (progress.exerciseHistory[q.id] as ExerciseRecord | undefined)?.lastCorrect).length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.75rem' }}>
        <button
          type="button"
          className="btn sm"
          onClick={() => onNavigate({ name: 'level', level: topic.level })}
        >
          <ArrowLeft size={14} aria-hidden="true" /> All {topic.level} Topics
        </button>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          {relatedChecklist.map(chk => {
            const done = progress.completedChecklistIds.includes(chk.id);
            return (
              <button
                key={chk.id}
                type="button"
                className="chip"
                aria-pressed={done}
                onClick={() => onToggleChecklist(chk.id)}
              >
                {done ? '✓ ' : ''}{chk.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card" style={{ marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <span className={`badge ${topic.level.toLowerCase()}`}>{topic.level} • Topic {topic.order}</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', margin: '0.35rem 0 0.2rem' }}>
              {topic.order}. {topic.title}
            </h1>
            <p className="muted" style={{ margin: 0 }} lang="de">{topic.deTitle}</p>
          </div>
          <div style={{ textAlign: 'end' }}>
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              {masteredCount} / {topic.exercises.length} exercises mastered
            </div>
            <div className="muted" style={{ fontSize: '0.84rem' }}>
              {topic.examples.length} examples • {topic.subtopics.length} subtopics
            </div>
          </div>
        </div>
      </div>

      <div className="tabs">
        <div
          className="tablist"
          role="tablist"
          aria-label="Topic sections"
          {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
        >
          <button
            ref={el => { tabRefs.current.rules = el; }}
            type="button"
            role="tab"
            id="tab-rules"
            aria-selected={activeTab === 'rules'}
            {...(activeTab === 'rules' ? { focusgroupstart: '' } : {})}
            onClick={() => selectTab('rules')}
            onKeyDown={e => handleTabKeyDown(e, 'rules')}
          >
            Grammar &amp; Rules ({topic.subtopics.length})
          </button>
          <button
            ref={el => { tabRefs.current.examples = el; }}
            type="button"
            role="tab"
            id="tab-examples"
            aria-selected={activeTab === 'examples'}
            {...(activeTab === 'examples' ? { focusgroupstart: '' } : {})}
            onClick={() => selectTab('examples')}
            onKeyDown={e => handleTabKeyDown(e, 'examples')}
          >
            Example Sentences ({topic.examples.length})
          </button>
          <button
            ref={el => { tabRefs.current.exercises = el; }}
            type="button"
            role="tab"
            id="tab-exercises"
            aria-selected={activeTab === 'exercises'}
            {...(activeTab === 'exercises' ? { focusgroupstart: '' } : {})}
            onClick={() => selectTab('exercises')}
            onKeyDown={e => handleTabKeyDown(e, 'exercises')}
          >
            Exercises &amp; Tests ({topic.exercises.length})
          </button>
        </div>

        <div
          ref={el => { panelRefs.current.rules = el; }}
          role="tabpanel"
          aria-labelledby="tab-rules"
          tabIndex={activeTab === 'rules' ? 0 : undefined}
          hidden={activeTab !== 'rules' ? ('until-found' as unknown as boolean) : undefined}
        >
          <div className="tabpanel-inner">
            <GrammarRulesTab topic={topic} highlightSubtopic={initialSubtopic} />
          </div>
        </div>

        <div
          ref={el => { panelRefs.current.examples = el; }}
          role="tabpanel"
          aria-labelledby="tab-examples"
          tabIndex={activeTab === 'examples' ? 0 : undefined}
          hidden={activeTab !== 'examples' ? ('until-found' as unknown as boolean) : undefined}
        >
          <div className="tabpanel-inner">
            <ExamplesBankTab
              topic={topic}
              initialSubtopic={initialSubtopic}
              bookmarkedIds={progress.bookmarkedExamples}
              onToggleBookmark={onToggleBookmark}
              speech={speech}
            />
          </div>
        </div>

        <div
          ref={el => { panelRefs.current.exercises = el; }}
          role="tabpanel"
          aria-labelledby="tab-exercises"
          tabIndex={activeTab === 'exercises' ? 0 : undefined}
          hidden={activeTab !== 'exercises' ? ('until-found' as unknown as boolean) : undefined}
        >
          <div className="tabpanel-inner">
            <ExercisesTab
              topic={topic}
              initialSubtopic={initialSubtopic}
              exerciseHistory={progress.exerciseHistory}
              onRecordAttempt={onRecordAttempt}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

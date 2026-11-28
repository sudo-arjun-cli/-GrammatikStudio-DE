import type { Manifest, UserProgress } from '../types/grammar';
import type { RouteView } from './Header';

interface Props {
  manifest: Manifest;
  progress: UserProgress;
  onToggleChecklist: (id: string) => void;
  onNavigate: (route: RouteView) => void;
}

export function ChecklistView({ manifest, progress, onToggleChecklist, onNavigate }: Props) {
  const completed = progress.completedChecklistIds.length;
  const total = manifest.checklist.length;
  const pct = Math.round((completed / total) * 100);

  const a1Items = manifest.checklist.filter(c => c.level === 'A1');
  const a2Items = manifest.checklist.filter(c => c.level === 'A2');
  const b1Items = manifest.checklist.filter(c => c.level === 'B1');

  const renderGroup = (label: string, badgeClass: string, items: typeof a1Items) => (
    <section aria-labelledby={`chk-${label}`} className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <h2 id={`chk-${label}`} style={{ margin: 0, fontSize: '1.2rem' }}>{label} ({items.filter(i => progress.completedChecklistIds.includes(i.id)).length}/{items.length})</h2>
        <span className={`badge ${badgeClass}`}>{label}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {items.map(item => {
          const checked = progress.completedChecklistIds.includes(item.id);
          return (
            <div key={item.id} className="checklist-row">
              <label className="checklist-label">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleChecklist(item.id)}
                />
                <span style={{ textDecoration: checked ? 'line-through' : 'none', opacity: checked ? 0.72 : 1 }}>
                  {item.title}
                </span>
              </label>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => onNavigate({
                    name: 'topic',
                    topicId: item.topicId,
                    initialTab: 'rules',
                    initialSubtopic: item.subtopicFilter,
                  })}
                >
                  Revise
                </button>
                <button
                  type="button"
                  className="btn primary sm"
                  onClick={() => onNavigate({
                    name: 'topic',
                    topicId: item.topicId,
                    initialTab: 'exercises',
                    initialSubtopic: item.subtopicFilter,
                  })}
                >
                  Test
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div>
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '0.3rem' }}>
          Your Grammar Progress
        </h1>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.85rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--accent)' }}>{pct}%</span>
          <span className="secondary" style={{ fontWeight: 600 }}>
            {completed} of {total} major topics completed
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ inlineSize: `${pct}%` }} />
        </div>
      </div>

      <div className="grid-3">
        {renderGroup('A1', 'a1', a1Items)}
        {renderGroup('A2', 'a2', a2Items)}
        {renderGroup('B1', 'b1', b1Items)}
      </div>
    </div>
  );
}

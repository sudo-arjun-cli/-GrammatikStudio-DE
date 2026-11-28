import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Manifest, UserProgress } from '../types/grammar';
import type { RouteView } from './Header';

interface Props {
  manifest: Manifest;
  progress: UserProgress;
  onNavigate: (route: RouteView) => void;
}

export function LearningOrderView({ manifest, progress, onNavigate }: Props) {
  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '0.35rem' }}>
        Recommended Learning &amp; Revision Order
      </h1>
      <p className="secondary" style={{ marginBottom: '1.5rem' }}>
        Rather than revising topics randomly, follow this proven 2-phase sequence to lock in your foundation before complex clause construction.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        {manifest.learningPhases.map(phase => (
          <section key={phase.id} aria-labelledby={phase.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
              <span className={`badge ${phase.level.toLowerCase()}`}>{phase.subtitle}</span>
              <h2 id={phase.id} style={{ margin: 0, fontSize: '1.3rem' }}>{phase.title}</h2>
            </div>

            <div className="grid-2">
              {phase.steps.map(step => {
                const allChecked = step.checklistIds.every(cid => progress.completedChecklistIds.includes(cid));
                const primaryTopicId = step.topicIds[0];
                const primaryTopic = manifest.topics.find(t => t.id === primaryTopicId);

                return (
                  <div key={step.step} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.75rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                        <span className="badge">{phase.level} • Step {step.step}</span>
                        {allChecked && (
                          <span className="badge success">
                            <CheckCircle2 size={13} aria-hidden="true" /> Completed
                          </span>
                        )}
                      </div>
                      <h3 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>{step.title}</h3>
                      <p className="secondary" style={{ fontSize: '0.9rem', margin: 0 }}>{step.summary}</p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                      {step.topicIds.map(tid => {
                        const t = manifest.topics.find(x => x.id === tid);
                        if (!t) return null;
                        return (
                          <button
                            key={tid}
                            type="button"
                            className="btn sm"
                            onClick={() => onNavigate({ name: 'topic', topicId: tid, initialTab: 'rules' })}
                          >
                            {t.level} #{t.order}: {t.title.split(' (')[0]}
                          </button>
                        );
                      })}
                      {primaryTopic && (
                        <button
                          type="button"
                          className="btn primary sm"
                          onClick={() => onNavigate({ name: 'topic', topicId: primaryTopic.id, initialTab: 'exercises' })}
                        >
                          Practice <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

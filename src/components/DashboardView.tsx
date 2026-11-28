import { ArrowRight, CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react';
import type { Manifest, UserProgress } from '../types/grammar';
import type { RouteView } from './Header';

interface Props {
  manifest: Manifest;
  progress: UserProgress;
  onNavigate: (route: RouteView) => void;
}

export function DashboardView({ manifest, progress, onNavigate }: Props) {
  const completedCount = progress.completedChecklistIds.length;
  const totalChecklist = manifest.checklist.length;
  const pct = Math.round((completedCount / totalChecklist) * 100);

  const historyEntries = Object.values(progress.exerciseHistory);
  const answeredCount = historyEntries.length;
  const correctLast = historyEntries.filter(r => r.lastCorrect).length;
  const accuracy = answeredCount > 0 ? Math.round((correctLast / answeredCount) * 100) : 0;

  const totalMistakes = Object.values(progress.mistakeQueue).reduce((sum, arr) => sum + arr.length, 0);

  const a1Topics = manifest.topics.filter(t => t.level === 'A1');
  const a2Topics = manifest.topics.filter(t => t.level === 'A2');
  const b1Topics = manifest.topics.filter(t => t.level === 'B1');
  const a1ExCount = a1Topics.reduce((s, t) => s + t.exampleCount, 0);
  const a1QCount = a1Topics.reduce((s, t) => s + t.exerciseCount, 0);
  const a2ExCount = a2Topics.reduce((s, t) => s + t.exampleCount, 0);
  const a2QCount = a2Topics.reduce((s, t) => s + t.exerciseCount, 0);
  const b1ExCount = b1Topics.reduce((s, t) => s + t.exampleCount, 0);
  const b1QCount = b1Topics.reduce((s, t) => s + t.exerciseCount, 0);

  return (
    <div>
      <section className="hero-card" aria-labelledby="hero-heading">
        <div>
          <span className="badge accent" style={{ marginBottom: '0.65rem' }}>CEFR A1, A2 &amp; B1 Studio</span>
          <h1 id="hero-heading" className="hero-title">
            Revise A1–A2 &amp; Master B1 German Grammar Systematically
          </h1>
          <p className="secondary" style={{ marginBottom: '1rem' }}>
            Complete A1, A2, and B1 German grammar coverage with {manifest.totalExamples.toLocaleString()} curated example sentences across 5 real-life contexts and {manifest.totalExercises.toLocaleString()} interactive exercises across 6 drill formats.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" className="btn primary" onClick={() => onNavigate({ name: 'level', level: 'A1' })}>
              Revise A1 <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn" onClick={() => onNavigate({ name: 'level', level: 'A2' })}>
              Revise A2 <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn" onClick={() => onNavigate({ name: 'level', level: 'B1' })}>
              Learn B1 <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn" onClick={() => onNavigate({ name: 'learning-order' })}>
              <Compass size={16} aria-hidden="true" /> Learning Path
            </button>
            {totalMistakes > 0 && (
              <button type="button" className="btn" onClick={() => onNavigate({ name: 'mistakes' })}>
                <RotateCcw size={16} aria-hidden="true" /> Drill {totalMistakes} Weak Spots
              </button>
            )}
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-box">
            <div className="stat-value">{pct}%</div>
            <div className="stat-label">{completedCount} of {totalChecklist} checklist topics</div>
            <div className="progress-track" style={{ marginTop: '0.45rem' }}>
              <div className="progress-fill" style={{ inlineSize: `${pct}%` }} />
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{answeredCount}</div>
            <div className="stat-label">Exercises practiced ({accuracy}% current accuracy)</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{manifest.totalExamples.toLocaleString()}</div>
            <div className="stat-label">Example sentences (5 sample types)</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{manifest.totalExercises.toLocaleString()}</div>
            <div className="stat-label">Interactive exercises (6 test formats)</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="levels-heading" style={{ marginBottom: '1.75rem' }}>
        <h2 id="levels-heading" style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>Choose Your Level</h2>
        <div className="grid-3">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge a1">🇩🇪 A1 • Beginner</span>
                <span className="muted" style={{ fontSize: '0.8rem' }}>10 topics</span>
              </div>
              <h3 style={{ marginBottom: '0.35rem' }}>A1 German Grammar</h3>
              <p className="secondary" style={{ fontSize: '0.9rem' }}>
                Satzbau (V2 &amp; inversion), der/die/das, Nominativ &amp; Akkusativ, modal &amp; separable verbs, Perfekt, A1 prepositions, adjectives, pronouns, ADUSO conjunctions, numbers &amp; time.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="muted" style={{ fontSize: '0.8rem' }}>{a1ExCount} ex • {a1QCount} q</span>
              <button type="button" className="btn primary sm" onClick={() => onNavigate({ name: 'level', level: 'A1' })}>
                Open A1 <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge a2">🇩🇪 A2 • Elementary</span>
                <span className="muted" style={{ fontSize: '0.8rem' }}>10 topics</span>
              </div>
              <h3 style={{ marginBottom: '0.35rem' }}>A2 German Grammar</h3>
              <p className="secondary" style={{ fontSize: '0.9rem' }}>
                TeKaMoLo &amp; Nebensätze, Wechselpräpositionen, Dativ &amp; Genitiv basics, reflexives, Präteritum, Futur I, adjective declension, relative pronouns, double conjunctions, Konjunktiv II.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="muted" style={{ fontSize: '0.8rem' }}>{a2ExCount} ex • {a2QCount} q</span>
              <button type="button" className="btn primary sm" onClick={() => onNavigate({ name: 'level', level: 'A2' })}>
                Open A2 <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge b1">🇩🇪 B1 • Intermediate</span>
                <span className="muted" style={{ fontSize: '0.8rem' }}>10 topics</span>
              </div>
              <h3 style={{ marginBottom: '0.35rem' }}>B1 German Grammar</h3>
              <p className="secondary" style={{ fontSize: '0.9rem' }}>
                Genitiv &amp; N-Deklination, da-correlates, Plusquamperfekt &amp; nachdem, Vorgangs-/Zustandspassiv, past Konjunktiv II &amp; als ob, ohne/statt...zu, je...desto, Partizip I/II, word formation.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="muted" style={{ fontSize: '0.8rem' }}>{b1ExCount} ex • {b1QCount} q</span>
              <button type="button" className="btn primary sm" onClick={() => onNavigate({ name: 'level', level: 'B1' })}>
                Open B1 <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid-2" aria-label="Study tools">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={18} aria-hidden="true" />
            <h2 style={{ fontSize: '1.08rem', margin: 0 }}>Interactive {totalChecklist}-Topic Progress Checklist</h2>
          </div>
          <p className="secondary" style={{ fontSize: '0.9rem', margin: 0 }}>
            Track every Goethe/telc A1, A2, and B1 milestone (13 A1 + 13 A2 + 13 B1) and jump straight into targeted exercises for any topic.
          </p>
          <div>
            <button type="button" className="btn sm" onClick={() => onNavigate({ name: 'checklist' })}>
              View Progress Checklist ({completedCount}/{totalChecklist})
            </button>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={18} aria-hidden="true" />
            <h2 style={{ fontSize: '1.08rem', margin: 0 }}>Roadmap: B2 Coming Next</h2>
          </div>
          <p className="secondary" style={{ fontSize: '0.9rem', margin: 0 }}>
            Test yourself across all 30 A1, A2, and B1 topics with our Mixed Diagnostic Exam before advancing to B2 (Nominalstil, Konjunktiv I, extended Partizipialattribute).
          </p>
          <div>
            <button type="button" className="btn sm" onClick={() => onNavigate({ name: 'mistakes' })}>
              Take Mixed A1–B1 Diagnostic Test
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

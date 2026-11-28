import { useEffect, useRef, useState } from 'react';
import type { TopicData } from '../types/grammar';
import { ResponsiveTable } from './ResponsiveTable';

interface Props {
  topic: TopicData;
  highlightSubtopic?: string;
}

export function GrammarRulesTab({ topic, highlightSubtopic }: Props) {
  const accordionRef = useRef<HTMLElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  // Sync Expand/Collapse all button with actual <details> open state (accordion guide)
  useEffect(() => {
    const el = accordionRef.current;
    if (!el) return;
    const onToggle = () => {
      const items = Array.from(el.querySelectorAll<HTMLDetailsElement>(':scope > details'));
      if (items.length === 0) return;
      setAllExpanded(items.every(d => d.open));
    };
    el.addEventListener('toggle', onToggle, { capture: true });
    return () => el.removeEventListener('toggle', onToggle, { capture: true });
  }, [topic.id]);

  const handleToggleAll = () => {
    const el = accordionRef.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLDetailsElement>(':scope > details'));
    const next = !allExpanded;
    for (const d of items) d.open = next;
    setAllExpanded(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <section className="card" aria-labelledby="topic-summary-heading">
        <h2 id="topic-summary-heading" style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>Revision Summary</h2>
        <p className="secondary" style={{ margin: 0 }}>{topic.summary}</p>
      </section>

      <section aria-labelledby="key-rules-heading">
        <h2 id="key-rules-heading" style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Core Grammar Rules</h2>
        <div className="grid-3">
          {topic.keyRules.map((rule, i) => (
            <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <h3 style={{ fontSize: '1rem', margin: 0 }}>{rule.title}</h3>
              <code
                lang="de"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  background: 'var(--bg-subtle)',
                  padding: '0.4rem 0.55rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  display: 'block',
                }}
              >
                {rule.formula}
              </code>
              <p className="secondary" style={{ fontSize: '0.88rem', margin: 0 }}>{rule.explanation}</p>
            </div>
          ))}
        </div>
      </section>

      {topic.tables.length > 0 && (
        <section aria-labelledby="tables-heading">
          <h2 id="tables-heading" style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Reference Tables</h2>
          {topic.tables.map(tbl => (
            <ResponsiveTable key={tbl.id} table={tbl} />
          ))}
        </section>
      )}

      <section ref={accordionRef} className="accordion" aria-labelledby="subtopics-heading">
        <div className="accordion-header">
          <h2 id="subtopics-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
            All Subtopics ({topic.subtopics.length})
          </h2>
          <button
            type="button"
            className="btn sm"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        {/* Non-exclusive <details> accordion with NO headings inside <summary> */}
        {topic.subtopics.map((st, idx) => {
          const detail = topic.subtopicDetails[st.id];
          const shouldOpen = highlightSubtopic ? st.id === highlightSubtopic : idx === 0;
          return (
            <details key={st.id} open={shouldOpen}>
              <summary>
                <span>{st.title}</span>
              </summary>
              <div className="accordion-body">
                {detail ? (
                  <>
                    <p style={{ marginBottom: '0.45rem' }}>{detail.explanation}</p>
                    <code
                      lang="de"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.84rem',
                        background: 'var(--bg-subtle)',
                        padding: '0.28rem 0.5rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {detail.formula}
                    </code>
                  </>
                ) : (
                  <p style={{ margin: 0 }}>Included in the examples and exercises for this topic.</p>
                )}
              </div>
            </details>
          );
        })}
      </section>

      <section className="card" aria-labelledby="pitfalls-heading">
        <h2 id="pitfalls-heading" style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>
          Achtung! Common Revision Pitfalls
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {topic.pitfalls.map((p, i) => (
            <div key={i} className="pitfall-row">
              <div>
                <div className="badge danger" style={{ marginBottom: '0.3rem' }}>✗ Avoid</div>
                <p lang="de" style={{ margin: 0, fontWeight: 600 }}>{p.wrong}</p>
              </div>
              <div>
                <div className="badge success" style={{ marginBottom: '0.3rem' }}>✓ Say instead</div>
                <p lang="de" style={{ margin: '0 0 0.25rem', fontWeight: 700 }}>{p.right}</p>
                <p className="secondary" style={{ margin: 0, fontSize: '0.85rem' }}>{p.why}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

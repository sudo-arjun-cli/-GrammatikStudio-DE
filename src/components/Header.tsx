import { BookOpen, CheckSquare, Compass, GraduationCap, RotateCcw, Settings } from 'lucide-react';

export type RouteView =
  | { name: 'dashboard' }
  | { name: 'level'; level: 'A1' | 'A2' | 'B1' }
  | { name: 'topic'; topicId: string; initialTab?: 'rules' | 'examples' | 'exercises'; initialSubtopic?: string }
  | { name: 'learning-order' }
  | { name: 'checklist' }
  | { name: 'mistakes' };

interface Props {
  route: RouteView;
  onNavigate: (route: RouteView) => void;
  mistakeCount: number;
  onOpenCheatSheet: () => void;
  onOpenSettings: () => void;
}

export function Header({ route, onNavigate, mistakeCount, onOpenCheatSheet, onOpenSettings }: Props) {
  const isActive = (target: string) => {
    if (target === 'dashboard') return route.name === 'dashboard';
    if (target === 'A1') return (route.name === 'level' && route.level === 'A1') || (route.name === 'topic' && route.topicId.startsWith('a1'));
    if (target === 'A2') return (route.name === 'level' && route.level === 'A2') || (route.name === 'topic' && route.topicId.startsWith('a2'));
    if (target === 'B1') return (route.name === 'level' && route.level === 'B1') || (route.name === 'topic' && route.topicId.startsWith('b1'));
    return route.name === target;
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <button type="button" className="brand-btn" onClick={() => onNavigate({ name: 'dashboard' })}>
          <span className="brand-flag" aria-hidden="true">
            <span /><span /><span />
          </span>
          <span className="brand-title">GrammatikStudio DE</span>
        </button>

        <nav className="primary-nav" aria-label="Primary">
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('dashboard') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'dashboard' })}
          >
            <GraduationCap size={16} aria-hidden="true" />
            Overview
          </button>
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('A1') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'level', level: 'A1' })}
          >
            A1 Grammar
          </button>
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('A2') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'level', level: 'A2' })}
          >
            A2 Grammar
          </button>
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('B1') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'level', level: 'B1' })}
          >
            B1 Grammar
          </button>
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('learning-order') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'learning-order' })}
          >
            <Compass size={16} aria-hidden="true" />
            Learning Path
          </button>
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('checklist') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'checklist' })}
          >
            <CheckSquare size={16} aria-hidden="true" />
            Checklist
          </button>
          <button
            type="button"
            className="nav-link"
            aria-current={isActive('mistakes') ? 'page' : undefined}
            onClick={() => onNavigate({ name: 'mistakes' })}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Revision Lab
            {mistakeCount > 0 && <span className="badge danger">{mistakeCount}</span>}
          </button>
        </nav>

        <div className="header-actions">
          <button type="button" className="btn sm" onClick={onOpenCheatSheet}>
            <BookOpen size={15} aria-hidden="true" />
            Cheat Sheet
          </button>
          <button type="button" className="btn sm" onClick={onOpenSettings} aria-label="Open settings">
            <Settings size={15} aria-hidden="true" />
            Settings
          </button>
        </div>
      </div>
    </header>
  );
}

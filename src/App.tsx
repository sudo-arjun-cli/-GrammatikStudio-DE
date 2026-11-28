import { useEffect, useState } from 'react';
import type { Manifest } from './types/grammar';
import { useProgress } from './hooks/useProgress';
import { useSpeech } from './hooks/useSpeech';
import { useTheme } from './hooks/useTheme';
import { Header, type RouteView } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { LevelView } from './components/LevelView';
import { TopicView } from './components/TopicView';
import { LearningOrderView } from './components/LearningOrderView';
import { ChecklistView } from './components/ChecklistView';
import { MistakeReviewView } from './components/MistakeReviewView';
import { SettingsDialog } from './components/SettingsDialog';
import { QuickCheatSheetDialog } from './components/QuickCheatSheetDialog';

export function App() {
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [loadError, setLoadError] = useState('');
  const [route, setRoute] = useState<RouteView>({ name: 'dashboard' });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);

  const {
    progress,
    toggleChecklistItem,
    recordExerciseAttempt,
    toggleBookmark,
    setLastVisitedTopic,
    resetProgress,
    importProgress,
  } = useProgress();

  const speech = useSpeech();
  const theme = useTheme();

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/manifest.json`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Manifest>;
      })
      .then(setManifest)
      .catch(err => setLoadError(String(err)));
  }, []);

  const navigate = (next: RouteView) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mistakeCount = Object.values(progress.mistakeQueue).reduce((s, arr) => s + arr.length, 0);

  return (
    <div className="app-shell">
      <Header
        route={route}
        onNavigate={navigate}
        mistakeCount={mistakeCount}
        onOpenCheatSheet={() => setCheatSheetOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="main-content">
        {loadError && (
          <div className="card">
            <p className="feedback-banner err">Failed to load grammar curriculum: {loadError}</p>
          </div>
        )}

        {!manifest && !loadError && (
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <p className="secondary">Loading German A1 &amp; A2 Grammar Studio…</p>
          </div>
        )}

        {manifest && route.name === 'dashboard' && (
          <DashboardView manifest={manifest} progress={progress} onNavigate={navigate} />
        )}

        {manifest && route.name === 'level' && (
          <LevelView level={route.level} manifest={manifest} progress={progress} onNavigate={navigate} />
        )}

        {manifest && route.name === 'topic' && (
          <TopicView
            topicId={route.topicId}
            initialTab={route.initialTab}
            initialSubtopic={route.initialSubtopic}
            manifest={manifest}
            progress={progress}
            onRecordAttempt={recordExerciseAttempt}
            onToggleBookmark={toggleBookmark}
            onToggleChecklist={toggleChecklistItem}
            onVisitTopic={setLastVisitedTopic}
            onNavigate={navigate}
            speech={speech}
          />
        )}

        {manifest && route.name === 'learning-order' && (
          <LearningOrderView manifest={manifest} progress={progress} onNavigate={navigate} />
        )}

        {manifest && route.name === 'checklist' && (
          <ChecklistView
            manifest={manifest}
            progress={progress}
            onToggleChecklist={toggleChecklistItem}
            onNavigate={navigate}
          />
        )}

        {manifest && route.name === 'mistakes' && (
          <MistakeReviewView
            manifest={manifest}
            progress={progress}
            onRecordAttempt={recordExerciseAttempt}
            onNavigate={navigate}
          />
        )}
      </main>

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        preference={theme.preference}
        systemScheme={theme.systemScheme}
        onChangePreference={theme.updatePreference}
        progress={progress}
        onResetProgress={resetProgress}
        onImportProgress={importProgress}
      />

      <QuickCheatSheetDialog
        open={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />
    </div>
  );
}
export default App;

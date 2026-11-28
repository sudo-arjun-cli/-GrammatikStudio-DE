import { useEffect, useRef, useState } from 'react';
import type { ColorSchemePreference } from '../hooks/useTheme';
import type { UserProgress } from '../types/grammar';

interface Props {
  open: boolean;
  onClose: () => void;
  preference: ColorSchemePreference;
  systemScheme: 'light' | 'dark';
  onChangePreference: (pref: ColorSchemePreference) => void;
  progress: UserProgress;
  onResetProgress: () => void;
  onImportProgress: (raw: string) => boolean;
}

export function SettingsDialog({
  open,
  onClose,
  preference,
  systemScheme,
  onChangePreference,
  progress,
  onResetProgress,
  onImportProgress,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importStatus, setImportStatus] = useState<string>('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setConfirmReset(false);
      setImportStatus('');
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers lacking closedby="any" (dialog guide)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => { pressedOutside = outside(e); };
      const onUp = (e: PointerEvent) => { if (pressedOutside && outside(e)) dialog.close(); };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grammatikstudio-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = onImportProgress(text);
    setImportStatus(ok ? 'Progress imported successfully.' : 'Invalid progress JSON file.');
    e.target.value = '';
  };

  return (
    <dialog
      ref={dialogRef}
      id="settings-dialog"
      aria-labelledby="settings-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-head">
        <h1 id="settings-title">Settings &amp; Progress Backup</h1>
        <form method="dialog">
          <button type="submit" className="btn sm" autoFocus>Close</button>
        </form>
      </div>

      <div className="dialog-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <section aria-labelledby="appearance-heading">
          <h2 id="appearance-heading" style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>Appearance (Color Scheme)</h2>
          <p className="secondary" style={{ fontSize: '0.88rem', marginBottom: '0.7rem' }}>
            Follow your operating system automatically or pin Light or Dark mode.
          </p>
          <div className="chip-row" role="group" aria-label="Color scheme selection">
            <button
              type="button"
              className="chip"
              aria-pressed={preference === 'system'}
              onClick={() => onChangePreference('system')}
            >
              System (Currently {systemScheme})
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={preference === 'light'}
              onClick={() => onChangePreference('light')}
            >
              Light
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={preference === 'dark'}
              onClick={() => onChangePreference('dark')}
            >
              Dark
            </button>
          </div>
        </section>

        <section aria-labelledby="backup-heading">
          <h2 id="backup-heading" style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>Study Progress Data</h2>
          <p className="secondary" style={{ fontSize: '0.88rem', marginBottom: '0.75rem' }}>
            Export your 26-topic checklist, exercise scores, mistake queue, and bookmarked examples as JSON.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
            <button type="button" className="btn sm" onClick={handleExport}>Export JSON</button>
            <label className="btn sm" style={{ cursor: 'pointer' }}>
              Import JSON
              <input type="file" accept="application/json" onChange={handleFileImport} className="sr-only" />
            </label>
          </div>
          {importStatus && (
            <p className="secondary" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>{importStatus}</p>
          )}
        </section>

        <section aria-labelledby="reset-heading" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
          <h2 id="reset-heading" style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>Reset Learning Data</h2>
          {!confirmReset ? (
            <button type="button" className="btn sm" onClick={() => setConfirmReset(true)}>
              Reset all progress…
            </button>
          ) : (
            <div className="feedback-banner err" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <span>Are you sure? This clears all checklist ticks, exercise history, and bookmarks.</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn sm primary"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                >
                  Confirm Reset
                </button>
                <button type="button" className="btn sm" onClick={() => setConfirmReset(false)}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </dialog>
  );
}

import { useEffect, useRef } from 'react';
import { ResponsiveTable } from './ResponsiveTable';

interface Props {
  open: boolean;
  onClose: () => void;
}

const CASE_TABLE = {
  id: 'cheat-cases',
  caption: 'Four Cases: Definite, Indefinite & Pronouns',
  headers: ['Case', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
  rows: [
    ['Nominativ (Wer/Was?)', 'der / ein / er', 'die / eine / sie', 'das / ein / es', 'die / — / sie'],
    ['Akkusativ (Wen/Was?)', 'den / einen / ihn', 'die / eine / sie', 'das / ein / es', 'die / — / sie'],
    ['Dativ (Wem?)', 'dem / einem / ihm', 'der / einer / ihr', 'dem / einem / ihm', 'den (+n) / — / ihnen'],
    ['Genitiv (Wessen?)', 'des (+s/es) / eines (+s/es)', 'der / einer', 'des (+s/es) / eines (+s/es)', 'der / —'],
  ],
};

const PREP_TABLE = {
  id: 'cheat-preps',
  caption: 'Preposition Cases at a Glance',
  headers: ['Case', 'Prepositions'],
  rows: [
    ['Akkusativ (always)', 'durch, für, gegen, ohne, um'],
    ['Dativ (always)', 'aus, bei, mit, nach, seit, von, zu (+ gegenüber)'],
    ['Wechselpräpositionen', 'an, auf, hinter, in, neben, über, unter, vor, zwischen (Wo? Dat / Wohin? Akk)'],
    ['Genitiv (A2)', 'wegen, trotz, während'],
  ],
};

const ADJ_TABLE = {
  id: 'cheat-adj',
  caption: 'Adjective Declension Summary',
  headers: ['Pattern', 'Mask. Nom / Akk', 'Fem. Nom / Akk', 'Neut. Nom / Akk', 'All Dativ & Plural'],
  rows: [
    ['After der/die/das', '-e / -en', '-e / -e', '-e / -e', '-en'],
    ['After ein/mein/kein', '-er / -en', '-e / -e', '-es / -es', '-en'],
    ['Zero article (strong)', '-er / -en', '-e / -e', '-es / -es', '-em (m/n Dat), -er (f Dat), -e (Pl N/A)'],
  ],
};

const B1_TABLE = {
  id: 'cheat-b1',
  caption: 'B1 Passiv & Konjunktiv II Summary',
  headers: ['Structure', 'Formula', 'Example'],
  rows: [
    ['Vorgangspassiv (Präs / Prät / Perf)', 'wird / wurde / ist ... worden + Partizip II', 'Das Haus ist gebaut worden.'],
    ['Zustandspassiv', 'ist / war + Partizip II', 'Das Geschäft ist geöffnet.'],
    ['Konjunktiv II Past', 'hätte / wäre + Partizip II', 'Wenn ich das gewusst hätte!'],
    ['Past Modal Konjunktiv II', 'hätte + Infinitiv + Modal-Infinitiv', 'Du hättest anrufen sollen.'],
  ],
};

export function QuickCheatSheetDialog({ open, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCloseEvt = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', onCloseEvt);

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
        dialog.removeEventListener('close', onCloseEvt);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
    return () => dialog.removeEventListener('close', onCloseEvt);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="cheatsheet-dialog"
      aria-labelledby="cheatsheet-title"
      style={{ inlineSize: 'min(820px, 94vw)' }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-head">
        <h1 id="cheatsheet-title">German A1–B1 Quick Reference Cheat Sheet</h1>
        <form method="dialog">
          <button type="submit" className="btn sm" autoFocus>Close</button>
        </form>
      </div>
      <div className="dialog-body">
        <ResponsiveTable table={CASE_TABLE} />
        <ResponsiveTable table={PREP_TABLE} />
        <ResponsiveTable table={ADJ_TABLE} />
        <ResponsiveTable table={B1_TABLE} />
      </div>
    </dialog>
  );
}

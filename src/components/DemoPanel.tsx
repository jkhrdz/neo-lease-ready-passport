import { RotateCcw } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { Sheet } from './Sheet';
import { Toggle } from './Toggle';

/** Presenter controls. Grows in section B6 (advance month, jumps). */
export function DemoPanel() {
  const { state, dispatch, demoOpen, setDemoOpen } = useDemo();

  return (
    <Sheet open={demoOpen} onClose={() => setDemoOpen(false)} title="Demo controls">
      <div className="rounded-2xl bg-card2">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <div>
            <p className="text-[15px] font-medium">Student account</p>
            <p className="text-[13px] text-muted">Passport in the centre of the tab bar</p>
          </div>
          <Toggle label="Student account" checked={state.isStudent} onChange={(v) => dispatch({ type: 'setStudent', value: v })} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          dispatch({ type: 'reset' });
          setDemoOpen(false);
        }}
        className="mt-4 flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-white text-[16px] font-medium text-black hover:bg-white/90"
      >
        <RotateCcw size={17} /> Reset demo
      </button>
    </Sheet>
  );
}

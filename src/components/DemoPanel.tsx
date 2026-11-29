import { CalendarPlus, CalendarRange, GraduationCap, House, RotateCcw } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { stampDefs } from '../data/content';
import { Sheet } from './Sheet';
import { Toggle } from './Toggle';

/** Presenter controls: show months of progress in seconds. */
export function DemoPanel() {
  const { state, dispatch, demoOpen, setDemoOpen, showToast } = useDemo();
  // Time can move all the way to Home Ready; the first mortgage is then the student's own step
  const canAdvance = state.passportStarted && !state.stamps.includes(12);

  const advance = (type: 'advanceMonth' | 'advanceYear') => {
    const ending = state.trials.filter((t) => t.daysLeft <= (type === 'advanceYear' ? 360 : 30));
    dispatch({ type });
    if (ending.length === 1) showToast(`${ending[0].name} trial ended. No charge.`);
    else if (ending.length > 1) showToast('Trials ended on their own. No charge.');
  };

  const jump = (type: 'jumpLeaseReady' | 'jumpGraduation') => {
    dispatch({ type });
    setDemoOpen(false);
  };

  return (
    <Sheet open={demoOpen} onClose={() => setDemoOpen(false)} title="Demo controls">
      {/* Where the demo is now */}
      <p className="-mt-1 mb-3 text-[13.5px] text-muted tabular-nums">
        {state.passportStarted
          ? `Month ${state.monthIndex} · Streak ${state.streakMonths} · ${state.stamps.length} of ${stampDefs.length} stamps`
          : 'Passport not started yet'}
      </p>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={!canAdvance}
          onClick={() => advance('advanceMonth')}
          className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-white text-[15.5px] font-medium text-black transition-opacity disabled:opacity-35"
        >
          <CalendarPlus size={18} /> Advance 1 month
        </button>
        <button
          type="button"
          disabled={!canAdvance}
          onClick={() => advance('advanceYear')}
          className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-white text-[15.5px] font-medium text-black transition-opacity disabled:opacity-35"
        >
          <CalendarRange size={18} /> Advance 1 year
        </button>
      </div>
      {!state.passportStarted && <p className="mt-1.5 text-center text-[12.5px] text-faint">Start the Passport first, or use a jump</p>}

      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => jump('jumpLeaseReady')}
          className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-card2 text-[15px] font-medium hover:bg-line"
        >
          <House size={17} /> Lease Ready
        </button>
        <button
          type="button"
          onClick={() => jump('jumpGraduation')}
          className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-card2 text-[15px] font-medium hover:bg-line"
        >
          <GraduationCap size={18} /> Graduation
        </button>
      </div>

      <div className="mt-3 rounded-2xl bg-card2">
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
        className="mt-3 flex h-[48px] w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-medium text-[#ff7a7a] hover:bg-card2"
      >
        <RotateCcw size={16} /> Reset demo
      </button>
    </Sheet>
  );
}

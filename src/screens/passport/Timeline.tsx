import { useEffect, useRef } from 'react';
import { Check, House, Lock } from 'lucide-react';
import { timelineTicks } from '../../data/content';

/** One line from first account to first mortgage. Each tick unlocks a reward; tap one for details. */
export function Timeline({ stamps, onSelect }: { stamps: number[]; onSelect: (index: number) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const done = timelineTicks.map((t) => t.stamp !== null && stamps.includes(t.stamp));
  const current = done.lastIndexOf(true); // "you are here"
  const COL = 104;

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ left: Math.max(0, (current - 1) * COL), behavior: 'smooth' });
  }, [current]);

  const fill = current <= 0 ? 0 : (current / (timelineTicks.length - 1)) * 100;

  return (
    <div ref={scroller} className="no-scrollbar -mx-4 overflow-x-auto px-4">
      <div className="relative pb-1 pt-1" style={{ width: COL * timelineTicks.length }}>
        {/* Track */}
        <div className="absolute top-[23px] h-[3px] rounded-full bg-card2" style={{ left: COL / 2, right: COL / 2 }}>
          <div className="h-full rounded-full bg-done transition-[width] duration-500" style={{ width: `${fill}%` }} />
        </div>

        <ol className="relative flex">
          {timelineTicks.map((t, i) => {
            const isDone = done[i];
            const isHere = i === current;
            const isEnd = i === timelineTicks.length - 1;
            return (
              <li key={t.label} style={{ width: COL }}>
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-label={`${t.label}, ${t.when}. Show details`}
                  className="flex w-full flex-col items-center rounded-2xl px-2 pb-2 pt-1 text-center transition-colors hover:bg-card2 active:bg-card2"
                >
                  <span
                    className={`flex h-[40px] w-[40px] items-center justify-center rounded-full border-[3px] transition-colors ${
                      isEnd
                        ? 'border-white bg-white text-black'
                        : isDone
                          ? 'border-done bg-done text-white'
                          : 'border-card2 bg-bg text-faint'
                    } ${isHere ? 'shadow-[0_0_0_4px_rgba(35,167,122,0.25)]' : ''}`}
                  >
                    {isEnd ? <House size={18} strokeWidth={2.4} /> : isDone ? <Check size={18} strokeWidth={3} /> : <Lock size={15} />}
                  </span>
                  <span className={`mt-2 text-[13.5px] font-medium leading-tight ${isDone || isEnd ? 'text-fg' : 'text-muted'}`}>{t.label}</span>
                  <span className="mt-0.5 text-[11.5px] leading-tight text-faint">{t.when}</span>
                  <span
                    className={`mt-1.5 rounded-lg px-2.5 py-1 text-[11px] leading-snug ${
                      isDone ? 'bg-done/15 text-done' : 'bg-card2 text-muted'
                    }`}
                  >
                    {t.reward}
                  </span>
                  {isHere && <span className="mt-1.5 text-[12px] font-medium text-done">You are here</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

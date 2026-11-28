import { useMemo } from 'react';
import { ArrowRight, Gift, Stamp } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { celebrationDefs, stampDefs } from '../data/content';

const CONFETTI_COLORS = ['#ffffff', '#23a77a', '#f5a524', '#5c9dff', '#b56cf0'];

/** Full-screen moment when a stamp is earned. Quick: stamp lands in ~400 ms. */
export function Celebration() {
  const { state, dispatch } = useDemo();
  const id = state.celebrate[0];

  // Fixed per stamp so re-renders do not reshuffle the confetti
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: (i * 37) % 100,
        delay: ((i * 53) % 30) / 100,
        dur: 0.9 + ((i * 29) % 50) / 100,
        rot: (i * 47) % 360,
        drift: ((i % 7) - 3) * 14,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: i % 3 === 0 ? 6 : 8,
        h: i % 3 === 0 ? 12 : 6,
      })),
    [id],
  );

  if (id === undefined) return null;
  const def = celebrationDefs[id];
  const stamp = stampDefs.find((s) => s.id === id)!;
  const total = stampDefs.length;

  return (
    <div
      key={id}
      role="dialog"
      aria-modal="true"
      aria-label={`Stamp earned: ${def.title}`}
      className="animate-fade-in absolute inset-0 z-[55] flex flex-col overflow-hidden bg-[radial-gradient(ellipse_at_50%_28%,#123528_0%,#000_62%)]"
    >
      {/* Confetti */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {pieces.map((p, i) => (
          <span
            key={i}
            className="confetti absolute top-0 rounded-[1px]"
            style={
              {
                left: `${p.left}%`,
                width: p.w,
                height: p.h,
                background: p.color,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.dur}s`,
                '--rot': `${p.rot}deg`,
                '--drift': `${p.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-[50px] text-center">
        <div className="my-auto flex flex-col items-center py-4">
        {/* The stamp */}
        <div className="stamp-press flex h-[148px] w-[148px] shrink-0 items-center justify-center rounded-full border-[4px] border-done p-[6px]">
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-[2px] border-dashed border-done/70 text-done">
            <Stamp size={30} strokeWidth={2.2} />
            <span className="mt-1.5 max-w-[118px] text-[12px] font-bold uppercase leading-tight tracking-[0.08em]">{stamp.title}</span>
            <span className="mt-1 text-[11px] font-semibold tracking-[0.12em] text-done/80">
              {id} / {total}
            </span>
          </div>
        </div>

        <div className="celebrate-rise mt-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-done">Stamp earned</p>
          <h2 className="mt-1.5 text-[28px] font-semibold leading-tight tracking-tight">{def.title}</h2>
          <p className="mt-2 text-[15.5px] leading-snug text-muted">{def.body}</p>
        </div>

        {def.unlock && (
          <div className="celebrate-rise mt-5 flex w-full items-start gap-3 rounded-2xl bg-card px-4 py-3.5 text-left [animation-delay:120ms]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-now/20 text-now">
              <Gift size={20} />
            </span>
            <span>
              <span className="block text-[12px] font-semibold uppercase tracking-wide text-now">Unlocked</span>
              <span className="block text-[16px] font-semibold">{def.unlock.name}</span>
              <span className="mt-0.5 block text-[13.5px] leading-snug text-muted">{def.unlock.terms}</span>
            </span>
          </div>
        )}

        <div className="celebrate-rise mt-3 flex w-full items-start gap-3 rounded-2xl border border-line px-4 py-3.5 text-left [animation-delay:200ms]">
          <ArrowRight size={18} className="mt-0.5 shrink-0 text-muted" />
          <span>
            <span className="block text-[12px] font-semibold uppercase tracking-wide text-faint">Next rung</span>
            <span className="block text-[14.5px] leading-snug">{def.next}</span>
          </span>
        </div>
        </div>
      </div>

      <div className="relative shrink-0 px-5 pb-[34px] pt-3">
        <button
          type="button"
          onClick={() => dispatch({ type: 'dismissCelebration' })}
          className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

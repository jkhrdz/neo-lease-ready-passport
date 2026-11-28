import { ArrowRight, Check, Flame, Gift, Lightbulb, Lock, Stamp, Timer } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { daysToLease, leaseMonths, plans, stampDefs } from '../../data/content';
import { level, nowStep, type NowAction } from '../../state/passport';
import { Onboarding } from './Onboarding';
import { Timeline } from './Timeline';
import { useOpenStatement } from './Statement';

/** Passport tab: onboarding until started, then Passport home. */
export function Passport() {
  const { state } = useDemo();
  if (!state.passportStarted || !state.leaseMonth) return <Onboarding />;
  return <PassportHome />;
}

function PassportHome() {
  const { state, showToast, push } = useDemo();
  const openStatement = useOpenStatement();
  const lease = leaseMonths.find((m) => m.id === state.leaseMonth)!;
  const days = daysToLease(lease.id, state.monthIndex);
  const now = nowStep(state);
  const lvl = level(state);
  const doneCount = state.stamps.length;

  // Flows arrive in later sections; until then the button says where it is built
  const run = (a: NowAction) => {
    if (a === 'openCard') return push('openCard');
    if (a === 'statement') return openStatement();
    const where: Record<NowAction, string> = { openCard: 'B4', statement: 'B5', renter: 'B7', none: '' };
    if (a !== 'none') showToast(`Built in section ${where[a]}`);
  };

  return (
    <div className="pb-4">
      {/* Title */}
      <div className="flex items-center justify-between px-5 pb-1 pt-4">
        <h1 className="text-[28px] font-semibold tracking-tight">Passport</h1>
        <span className="rounded-full bg-card px-3 py-1.5 text-[13px] text-muted">{plans[state.plan].name}</span>
      </div>

      {/* Countdown hero */}
      <section className="mx-4 mt-3 rounded-3xl bg-card px-5 pb-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            {state.stamps.includes(8) ? (
              <>
                <p className="text-[30px] font-semibold leading-tight tracking-tight">Graduated</p>
                <p className="mt-1.5 text-[15px]">Next goal: your first home</p>
              </>
            ) : days > 0 ? (
              <>
                <p key={days} className="animate-fade-in text-[52px] font-semibold leading-none tracking-tight tabular-nums">
                  {days}
                </p>
                <p className="mt-1.5 text-[15px]">days to your lease</p>
              </>
            ) : (
              <>
                <p className="text-[24px] font-semibold leading-tight tracking-tight">Lease season is here</p>
                <p className="mt-1.5 text-[15px]">Time to apply with confidence</p>
              </>
            )}
            {!state.stamps.includes(8) && <p className="text-[13.5px] text-muted">Goal: {lease.label} 2027</p>}
            {state.streakMonths > 0 && (
              <p className="mt-2 flex items-center gap-1.5 text-[13.5px] text-done">
                <Flame size={15} /> {state.streakMonths}-month on-time streak
              </p>
            )}
          </div>
          <span className="flex shrink-0 flex-col items-end pl-3 text-right">
            <span className="text-[12px] uppercase tracking-wide text-faint">Level {lvl.n}</span>
            <span className="text-[15px] font-medium">{lvl.name}</span>
          </span>
        </div>

        {/* Stamp progress */}
        <div className="mt-5">
          <div className="flex justify-between text-[13.5px]">
            <span className="flex items-center gap-1.5">
              <Stamp size={15} /> {doneCount} of {stampDefs.length} stamps
            </span>
            <span className={state.stamps.includes(7) ? 'text-done' : 'text-muted'}>
              {state.stamps.includes(7) ? 'Lease Ready reached' : 'Lease Ready at stamp 7'}
            </span>
          </div>
          <div className="mt-2 flex gap-1">
            {stampDefs.map((s) => (
              <span
                key={s.id}
                className={`h-[6px] flex-1 rounded-full transition-colors ${
                  state.stamps.includes(s.id) ? 'bg-done' : s.id === now.stamp ? 'bg-now' : 'bg-card2'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Active trials */}
        {state.trials.map((t) => (
          <div key={t.id} className="mt-4 flex items-center gap-3 rounded-2xl bg-card2 px-3.5 py-3">
            <Gift size={18} className="shrink-0 text-now" />
            <span className="flex-1 text-[13.5px] leading-snug">
              <span className="font-medium">{t.name}</span>
              <span className="block text-muted">Free trial. No charge, ends on its own.</span>
            </span>
            <span className="flex items-center gap-1 text-[13px] text-muted tabular-nums">
              <Timer size={14} /> {t.daysLeft}d
            </span>
          </div>
        ))}
      </section>

      {/* The one thing to do now */}
      <section className="mx-4 mt-3 rounded-3xl border border-now/50 bg-now/10 px-5 py-4">
        <span className="rounded-full bg-now px-2.5 py-0.5 text-[12px] font-semibold uppercase tracking-wide text-black">Now</span>
        <h2 className="mt-2.5 text-[19px] font-semibold leading-snug">{now.title}</h2>
        <p className="mt-1 text-[14.5px] leading-snug text-muted">{now.body}</p>
        {now.cta && (
          <button
            type="button"
            onClick={() => run(now.action)}
            className="mt-4 flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-white text-[16px] font-medium text-black"
          >
            {now.cta} <ArrowRight size={18} />
          </button>
        )}
      </section>

      {/* Path to first mortgage */}
      <section className="mx-4 mt-3 rounded-3xl bg-card px-4 pb-4 pt-4">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="text-[17px] font-medium">Your path</h2>
          <span className="text-[13px] text-muted">First account to first home</span>
        </div>
        <div className="mt-4">
          <Timeline stamps={state.stamps} />
        </div>
      </section>

      {/* 10-second tip */}
      <section className="mx-4 mt-3 flex gap-3 rounded-3xl bg-[#1b2a4a] px-4 py-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/30 text-accent-soft">
          <Lightbulb size={18} />
        </span>
        <p className="text-[14.5px] leading-snug">
          <span className="block text-[12px] font-semibold uppercase tracking-wide text-accent-soft">10-second tip</span>
          {now.tip}
        </p>
      </section>

      {/* Stamps */}
      <h2 className="mt-7 px-5 text-[18px] font-medium">Stamps</h2>
      <ol className="mx-4 mt-2.5 divide-y divide-line/60 overflow-hidden rounded-3xl bg-card">
        {stampDefs.map((s) => {
          const done = state.stamps.includes(s.id);
          const isNow = !done && s.id === now.stamp;
          return (
            <li key={s.id} className={`flex items-center gap-3 px-4 py-3 ${!done && !isNow ? 'opacity-60' : ''}`}>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  done ? 'bg-done text-white' : isNow ? 'bg-now text-black' : 'bg-card2 text-faint'
                }`}
              >
                {done ? <Check size={19} strokeWidth={3} /> : isNow ? <span className="text-[15px] font-bold">{s.id}</span> : <Lock size={16} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium">{s.title}</span>
                <span className="block text-[13px] leading-snug text-muted">{s.reward ? `Unlocks: ${s.reward}` : s.detail}</span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                  done ? 'bg-done/15 text-done' : isNow ? 'bg-now/20 text-now' : 'bg-card2 text-faint'
                }`}
              >
                {done ? 'Done' : isNow ? 'Now' : 'Locked'}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

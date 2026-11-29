import { useState } from 'react';
import { ArrowRight, Check, ChevronRight, Flame, Gift, Lightbulb, Lock, Stamp, Timer } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { daysToLease, formatDate, formatMonthYear, plans, stampDefs, timelineTicks } from '../../data/content';
import { LEASE_READY_MONTH } from '../../state/demo';
import { level, nowStep, type NowAction } from '../../state/passport';
import { Onboarding } from './Onboarding';
import { Timeline } from './Timeline';
import { useOpenStatement } from './Statement';
import { MilestoneSheet, type MilestoneRef, type MilestoneStatus } from './MilestoneSheet';
import { GoalSheet } from './GoalSheet';

/** Passport tab: onboarding until started, then Passport home. */
export function Passport() {
  const { state } = useDemo();
  if (!state.passportStarted || !state.leaseDate) return <Onboarding />;
  return <PassportHome />;
}

/** Small blue badge, the same style as the app's "New" label. */
export function NowBadge() {
  return <span className="rounded-md bg-accent px-2 py-0.5 text-[12.5px] font-semibold text-white">Now</span>;
}

/** The app's "Pre-approved" style pill, used for done states. */
export function DonePill({ label = 'Done' }: { label?: string }) {
  return (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-black px-2.5 py-1 text-[12.5px] text-white">
      <Check size={13} strokeWidth={2.8} className="text-pos" /> {label}
    </span>
  );
}

function PassportHome() {
  const { state, push } = useDemo();
  const openStatement = useOpenStatement();
  const leaseDate = state.leaseDate!;
  const days = daysToLease(leaseDate, state.monthIndex);
  const now = nowStep(state);
  const lvl = level(state);
  const doneCount = state.stamps.length;
  const graduated = state.stamps.includes(8);

  const [detail, setDetail] = useState<MilestoneRef | null>(null);
  const [goalOpen, setGoalOpen] = useState(false);

  const run = (a: NowAction) => {
    if (a === 'openCard') return push('openCard');
    if (a === 'statement') return openStatement();
    if (a === 'renter') return push('renter');
  };

  const stampStatus = (id: number): MilestoneStatus =>
    state.stamps.includes(id) ? 'done' : id === now.stamp ? 'now' : 'locked';

  const tickStatus = (i: number): MilestoneStatus => {
    const t = timelineTicks[i];
    const doneIdx = timelineTicks.map((x) => x.stamp !== null && state.stamps.includes(x.stamp));
    if (doneIdx[i]) return i === doneIdx.lastIndexOf(true) ? 'here' : 'done';
    if (i === timelineTicks.length - 1) return 'goal';
    return t.stamp !== null && t.stamp === now.stamp ? 'now' : 'locked';
  };

  const detailStatus: MilestoneStatus = !detail ? 'locked' : detail.kind === 'tick' ? tickStatus(detail.index) : stampStatus(detail.id);
  const goalLabel = state.housing === 'renting' ? 'next lease' : 'first lease';

  return (
    <div className="pb-4">
      {/* Title */}
      <div className="flex items-center justify-between px-5 pb-1 pt-4">
        <h1 className="text-[28px] font-semibold tracking-tight">Passport</h1>
        <span className="rounded-full bg-card px-3 py-1.5 text-[13px] text-muted">{plans[state.plan].name}</span>
      </div>

      {/* Countdown: tap for the lease goal */}
      <button
        type="button"
        onClick={() => setGoalOpen(true)}
        aria-label="Open your lease goal"
        className="mx-4 mt-3 block w-[calc(100%-32px)] rounded-3xl bg-card px-5 pb-5 pt-5 text-left transition-colors active:bg-card2"
      >
        <span className="flex items-start justify-between">
          <span>
            {graduated ? (
              <>
                <span className="block text-[30px] font-semibold leading-tight tracking-tight">Graduated</span>
                <span className="mt-1.5 block text-[15px]">Next goal: your first home</span>
              </>
            ) : days > 0 ? (
              <>
                <span key={days} className="animate-fade-in block text-[52px] font-semibold leading-none tracking-tight tabular-nums">
                  {days}
                </span>
                <span className="mt-1.5 block text-[15px]">days to your {goalLabel}</span>
              </>
            ) : (
              <>
                <span className="block text-[24px] font-semibold leading-tight tracking-tight">Lease season is here</span>
                <span className="mt-1.5 block text-[15px]">Time to apply with confidence</span>
              </>
            )}
            {!graduated && <span className="block text-[13.5px] text-muted">Signing {formatDate(leaseDate)}</span>}
            {state.streakMonths > 0 && (
              <span className="mt-2 flex items-center gap-1.5 text-[13.5px] text-done">
                <Flame size={15} /> {state.streakMonths}-month on-time streak
              </span>
            )}
          </span>
          <span className="flex shrink-0 flex-col items-end pl-3 text-right">
            <span className="text-[13px] text-faint">Level {lvl.n}</span>
            <span className="text-[15px] font-medium">{lvl.name}</span>
            <ChevronRight size={18} className="mt-2 text-faint" />
          </span>
        </span>

        {/* Stamp progress */}
        <span className="mt-5 block">
          <span className="flex justify-between text-[13.5px]">
            <span className="flex items-center gap-1.5">
              <Stamp size={15} /> {doneCount} of {stampDefs.length} stamps
            </span>
            <span className={state.stamps.includes(7) ? 'text-done' : 'text-muted'}>
              {state.stamps.includes(7) ? 'Lease Ready reached' : 'Lease Ready at stamp 7'}
            </span>
          </span>
          <span className="mt-2 flex gap-1">
            {stampDefs.map((s) => (
              <span
                key={s.id}
                className={`h-[6px] flex-1 rounded-full transition-colors ${
                  state.stamps.includes(s.id) ? 'bg-done' : s.id === now.stamp ? 'bg-accent' : 'bg-card2'
                }`}
              />
            ))}
          </span>
        </span>

        {/* Active trials */}
        {state.trials.map((t) => (
          <span key={t.id} className="mt-4 flex items-center gap-3 rounded-2xl bg-card2 px-3.5 py-3">
            <Gift size={18} className="shrink-0" />
            <span className="flex-1 text-[13.5px] leading-snug">
              <span className="block font-medium">{t.name}</span>
              <span className="block text-muted">Free trial. No charge, ends on its own.</span>
            </span>
            <span className="flex items-center gap-1 text-[13px] text-muted tabular-nums">
              <Timer size={14} /> {t.daysLeft}d
            </span>
          </span>
        ))}
      </button>

      {/* The one thing to do now */}
      <section className="mx-4 mt-3 rounded-3xl bg-card px-5 py-4">
        <NowBadge />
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
          <span className="text-[13px] text-muted">Tap a step for details</span>
        </div>
        <div className="mt-3">
          <Timeline stamps={state.stamps} onSelect={(index) => setDetail({ kind: 'tick', index })} />
        </div>
      </section>

      {/* Tip, in the app's plain card style */}
      <section className="mx-4 mt-3 flex items-start gap-3.5 rounded-3xl bg-card px-4 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
          <Lightbulb size={19} />
        </span>
        <span>
          <span className="block text-[16px]">Good to know</span>
          <span className="mt-0.5 block text-[14.5px] leading-snug text-muted">{now.tip}</span>
        </span>
      </section>

      {/* Stamps */}
      <div className="mt-7 flex items-baseline justify-between px-5">
        <h2 className="text-[18px] font-medium">Stamps</h2>
        <span className="text-[13px] text-muted">Tap for details</span>
      </div>
      <ol className="mx-4 mt-2.5 divide-y divide-line/60 overflow-hidden rounded-3xl bg-card">
        {stampDefs.map((s) => {
          const done = state.stamps.includes(s.id);
          const isNow = !done && s.id === now.stamp;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setDetail({ kind: 'stamp', id: s.id })}
                aria-label={`${s.title}. Show details`}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-card2 active:bg-card2"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    done ? 'bg-done text-white' : isNow ? 'bg-accent text-white' : 'bg-card2 text-faint'
                  }`}
                >
                  {done ? <Check size={19} strokeWidth={3} /> : isNow ? <span className="text-[15px] font-bold">{s.id}</span> : <Lock size={16} />}
                </span>
                <span className={`min-w-0 flex-1 ${!done && !isNow ? 'opacity-60' : ''}`}>
                  <span className="block text-[15px] font-medium">{s.title}</span>
                  <span className="block text-[13px] leading-snug text-muted">{s.reward ? `Unlocks: ${s.reward}` : s.detail}</span>
                </span>
                {done ? <DonePill /> : isNow ? <NowBadge /> : <span className="shrink-0 text-[12.5px] text-faint">Locked</span>}
                <ChevronRight size={17} className="-mr-1 shrink-0 text-faint" />
              </button>
            </li>
          );
        })}
      </ol>

      <MilestoneSheet
        item={detail}
        status={detailStatus}
        onClose={() => setDetail(null)}
        action={now.cta ? { label: now.cta, run: () => run(now.action) } : null}
      />
      <GoalSheet
        open={goalOpen}
        onClose={() => setGoalOpen(false)}
        days={days}
        leaseDate={leaseDate}
        leaseReadyLabel={
          state.stamps.includes(7)
            ? 'Reached'
            : `Around ${formatMonthYear(addMonthsISO(Math.max(0, LEASE_READY_MONTH - state.monthIndex)))}`
        }
        onTrack={state.stamps.includes(7) ? 'ready' : days >= Math.max(0, LEASE_READY_MONTH - state.monthIndex) * 30 ? 'ontrack' : 'tight'}
      />
    </div>
  );
}

/** Today plus n months, as an ISO date (used to estimate when Lease Ready lands). */
function addMonthsISO(n: number) {
  const d = new Date();
  d.setMonth(d.getMonth() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
}

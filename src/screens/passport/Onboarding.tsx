import { useState } from 'react';
import { BadgeCheck, CalendarDays, Check, GraduationCap, Mail, Stamp } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { daysToLease, leaseMonths, persona, plans, studentStartPerks, type LeaseMonth } from '../../data/content';

export function Onboarding() {
  const { dispatch } = useDemo();
  const [month, setMonth] = useState<LeaseMonth | null>(null);
  const picked = leaseMonths.find((m) => m.id === month);

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 px-5 pb-6 pt-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
          <Stamp size={24} strokeWidth={2.2} />
        </span>
        <h1 className="mt-4 text-[28px] font-semibold leading-tight tracking-tight">Get lease ready</h1>
        <p className="mt-2 text-[15.5px] leading-snug text-muted">
          Build credit one stamp at a time, so you&rsquo;re ready when you sign your first lease.
        </p>

        {/* 1. School email */}
        <Step n={1} title="Verify your school email" />
        <div className="mt-2.5 flex items-center gap-3 rounded-2xl bg-card px-4 py-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card2">
            <Mail size={19} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15.5px]">{persona.schoolEmail}</span>
            <span className="flex items-center gap-1.5 text-[13px] text-muted">
              <GraduationCap size={14} /> {persona.school}
            </span>
          </span>
          <span className="flex items-center gap-1 rounded-full bg-pos/15 px-2.5 py-1 text-[13px] font-medium text-pos">
            <BadgeCheck size={15} /> Verified
          </span>
        </div>

        {/* 2. Lease month */}
        <Step n={2} title="When will you sign your lease?" />
        <p className="mt-1 text-[13.5px] text-muted">Second-year leases are usually signed in first year.</p>
        <div role="radiogroup" aria-label="Lease month" className="mt-3 grid grid-cols-4 gap-2">
          {leaseMonths.map((m) => {
            const on = m.id === month;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setMonth(m.id)}
                className={`flex h-[60px] flex-col items-center justify-center rounded-2xl text-[16px] font-medium transition-colors ${
                  on ? 'bg-white text-black' : 'bg-card text-fg hover:bg-card2'
                }`}
              >
                {m.id}
                <span className={`text-[12px] font-normal ${on ? 'text-black/60' : 'text-faint'}`}>2027</span>
              </button>
            );
          })}
        </div>

        {/* Live countdown */}
        <div className="mt-3 flex items-center gap-4 rounded-2xl bg-card px-4 py-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card2">
            <CalendarDays size={19} />
          </span>
          {picked ? (
            <div key={picked.id} className="animate-fade-in flex flex-1 items-baseline justify-between gap-2">
              <span>
                <span className="block text-[15px]">Days to your lease</span>
                <span className="block text-[13px] text-muted">{picked.label} 1, 2027</span>
              </span>
              <span className="text-[34px] font-semibold leading-none tracking-tight tabular-nums">{daysToLease(picked.id)}</span>
            </div>
          ) : (
            <span className="text-[15px] text-muted">Pick a month to start your countdown</span>
          )}
        </div>

        {/* 3. Plan */}
        <Step n={3} title="Your plan" />
        <div className="mt-2.5 rounded-2xl bg-card px-4 py-4">
          <div className="flex items-center justify-between">
            <span>
              <span className="block text-[17px] font-semibold">{plans.StudentStart.name}</span>
              <span className="block text-[13.5px] text-muted">No payroll deposit needed</span>
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-[15px] font-semibold text-black">$0</span>
          </div>
          <ul className="mt-3.5 space-y-2 border-t border-line pt-3.5">
            {studentStartPerks.map((p) => (
              <li key={p} className="flex gap-2.5 text-[14px] leading-snug">
                <Check size={17} className="mt-px shrink-0 text-pos" strokeWidth={2.6} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sticky call to action */}
      <div className="sticky bottom-0 bg-gradient-to-t from-bg from-70% to-transparent px-5 pb-3 pt-6">
        <button
          type="button"
          disabled={!month}
          onClick={() => month && dispatch({ type: 'startPassport', leaseMonth: month })}
          className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black transition-opacity disabled:opacity-35"
        >
          Start my Passport
        </button>
      </div>
    </div>
  );
}

function Step({ n, title }: { n: number; title: string }) {
  return (
    <h2 className="mt-7 flex items-center gap-2.5 text-[17px] font-medium">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-card2 text-[13px] font-semibold">{n}</span>
      {title}
    </h2>
  );
}

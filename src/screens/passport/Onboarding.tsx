import { useState } from 'react';
import { CalendarDays, Check, GraduationCap, Mail, Stamp } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import {
  daysToLease,
  formatDate,
  housingOptions,
  LEASE_DATE_MAX,
  leaseQuickPicks,
  persona,
  plans,
  schoolYears,
  studentStartPerks,
  todayISO,
  type Housing,
  type SchoolYear,
} from '../../data/content';

/** The app's own "Pre-approved" style: black pill, green check, white text. */
export function CheckPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[13.5px] text-white">
      <Check size={15} strokeWidth={2.6} className="text-pos" />
      {children}
    </span>
  );
}

function Chip({ on, onClick, children, sub }: { on: boolean; onClick: () => void; children: React.ReactNode; sub?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={`flex min-h-[48px] flex-col items-center justify-center rounded-2xl px-2 text-[15.5px] font-medium transition-colors ${
        on ? 'bg-white text-black' : 'bg-card text-fg hover:bg-card2'
      }`}
    >
      {children}
      {sub && <span className={`text-[12px] font-normal ${on ? 'text-black/60' : 'text-faint'}`}>{sub}</span>}
    </button>
  );
}

export function Onboarding() {
  const { dispatch } = useDemo();
  const [year, setYear] = useState<SchoolYear>('1st');
  const [housing, setHousing] = useState<Housing>('residence');
  const [date, setDate] = useState<string | null>(null);
  const question = housingOptions.find((h) => h.id === housing)!.question;

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 px-5 pb-6 pt-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
          <Stamp size={24} strokeWidth={2.2} />
        </span>
        <h1 className="mt-4 text-[28px] font-semibold leading-tight tracking-tight">Get lease ready</h1>
        <p className="mt-2 text-[15.5px] leading-snug text-muted">
          Build credit one stamp at a time, so you&rsquo;re ready when you sign your lease.
        </p>

        {/* School email */}
        <Step title="Your school email" />
        <div className="mt-2.5 flex items-center gap-3 rounded-2xl bg-card px-4 py-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
            <Mail size={19} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15.5px]">{persona.schoolEmail}</span>
            <span className="flex items-center gap-1.5 text-[13px] text-muted">
              <GraduationCap size={14} /> {persona.school}
            </span>
          </span>
          <CheckPill>Verified</CheckPill>
        </div>

        {/* Year */}
        <Step title="What year are you in?" />
        <div role="radiogroup" aria-label="Year" className="mt-3 grid grid-cols-4 gap-2">
          {schoolYears.map((y) => (
            <Chip key={y} on={y === year} onClick={() => setYear(y)}>
              {y}
            </Chip>
          ))}
        </div>

        {/* Housing */}
        <Step title="Where do you live now?" />
        <div role="radiogroup" aria-label="Housing" className="mt-3 grid grid-cols-3 gap-2">
          {housingOptions.map((h) => (
            <Chip key={h.id} on={h.id === housing} onClick={() => setHousing(h.id)}>
              <span className="text-[14.5px]">{h.label}</span>
            </Chip>
          ))}
        </div>

        {/* Lease date */}
        <Step title={question} />
        <div role="radiogroup" aria-label="Lease month" className="mt-3 grid grid-cols-6 gap-1.5">
          {leaseQuickPicks.map((m) => (
            <Chip key={m.iso} on={date?.slice(0, 7) === m.iso.slice(0, 7)} onClick={() => setDate(m.iso)} sub="2027">
              <span className="text-[14.5px]">{m.label}</span>
            </Chip>
          ))}
        </div>

        {/* Exact day + live countdown */}
        <label className="mt-3 flex items-center gap-3 rounded-2xl bg-card px-4 py-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
            <CalendarDays size={19} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] text-muted">Exact date</span>
            <input
              type="date"
              value={date ?? ''}
              min={todayISO()}
              max={LEASE_DATE_MAX}
              onChange={(e) => e.target.value && setDate(e.target.value)}
              aria-label="Exact lease signing date"
              className="date-input w-full bg-transparent text-[15.5px] text-fg outline-none"
            />
          </span>
          {date && (
            <span key={date} className="animate-fade-in shrink-0 text-right">
              <span className="block text-[30px] font-semibold leading-none tracking-tight tabular-nums">{daysToLease(date)}</span>
              <span className="block text-[12.5px] text-muted">days to go</span>
            </span>
          )}
        </label>
        {!date && <p className="mt-2 text-[13px] text-faint">Pick a month, then fine-tune the day if you know it.</p>}
        {date && <p className="mt-2 text-[13px] text-muted">Lease signing on {formatDate(date)}</p>}

        {/* Plan */}
        <Step title="Your plan" />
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
          disabled={!date}
          onClick={() => date && dispatch({ type: 'startPassport', leaseDate: date, schoolYear: year, housing })}
          className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black transition-opacity disabled:opacity-35"
        >
          Start my Passport
        </button>
      </div>
    </div>
  );
}

function Step({ title }: { title: string }) {
  return <h2 className="mt-7 text-[17px] font-medium">{title}</h2>;
}

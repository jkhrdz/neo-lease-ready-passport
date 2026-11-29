import { BadgeCheck, CalendarDays, GraduationCap, House, Info } from 'lucide-react';
import { Sheet } from '../../components/Sheet';
import { useDemo } from '../../state/DemoContext';
import { formatDate, housingOptions, LEASE_DATE_MAX, todayISO } from '../../data/content';

/** Expanded lease goal: the date, where the student stands, and a way to change the date. */
export function GoalSheet({
  open,
  onClose,
  days,
  leaseDate,
  leaseReadyLabel,
  onTrack,
}: {
  open: boolean;
  onClose: () => void;
  days: number;
  leaseDate: string;
  leaseReadyLabel: string;
  onTrack: 'ready' | 'ontrack' | 'tight';
}) {
  const { state, dispatch } = useDemo();
  const housing = housingOptions.find((h) => h.id === state.housing)!;

  const message = {
    ready: 'You are Lease Ready. Share your Renter Profile when you apply.',
    ontrack: 'You are on track to be Lease Ready before you sign.',
    tight: 'Your lease comes before month 6. Your Renter Profile still shows landlords the on-time streak you have built so far.',
  }[onTrack];

  return (
    <Sheet open={open} onClose={onClose} title="Your lease goal">
      <div className="flex items-end justify-between rounded-2xl bg-card2 px-4 py-4">
        <span>
          <span className="block text-[44px] font-semibold leading-none tracking-tight tabular-nums">{days}</span>
          <span className="mt-1 block text-[14px] text-muted">days to go</span>
        </span>
        <span className="text-right text-[15px]">
          Signing
          <span className="block font-semibold">{formatDate(leaseDate)}</span>
        </span>
      </div>

      <ul className="mt-3 divide-y divide-line/60 rounded-2xl border border-line">
        <li className="flex items-center justify-between gap-3 px-4 py-3 text-[14.5px]">
          <span className="flex items-center gap-2.5 text-muted">
            <GraduationCap size={16} /> Year
          </span>
          <span>{state.schoolYear} year</span>
        </li>
        <li className="flex items-center justify-between gap-3 px-4 py-3 text-[14.5px]">
          <span className="flex items-center gap-2.5 text-muted">
            <House size={16} /> Living
          </span>
          <span>{housing.label}</span>
        </li>
        <li className="flex items-center justify-between gap-3 px-4 py-3 text-[14.5px]">
          <span className="flex items-center gap-2.5 text-muted">
            <BadgeCheck size={16} /> Lease Ready
          </span>
          <span className={onTrack === 'ready' ? 'text-done' : ''}>{leaseReadyLabel}</span>
        </li>
      </ul>

      <p className="mt-3 flex gap-2.5 text-[14px] leading-snug text-muted">
        <Info size={16} className="mt-0.5 shrink-0" />
        {message}
      </p>

      <label className="mt-4 flex items-center gap-3 rounded-2xl bg-card2 px-4 py-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
          <CalendarDays size={19} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] text-muted">Change date</span>
          <input
            type="date"
            value={leaseDate}
            min={todayISO()}
            max={LEASE_DATE_MAX}
            onChange={(e) => e.target.value && dispatch({ type: 'setLeaseDate', leaseDate: e.target.value })}
            aria-label="Change lease signing date"
            className="date-input w-full bg-transparent text-[15.5px] text-fg outline-none"
          />
        </span>
      </label>
    </Sheet>
  );
}

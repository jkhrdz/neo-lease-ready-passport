import { Hammer, Stamp } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { daysToLease, plans } from '../../data/content';
import { Onboarding } from './Onboarding';

/** Passport tab: onboarding until started, then Passport home (full version in B2). */
export function Passport() {
  const { state } = useDemo();
  if (!state.passportStarted || !state.leaseMonth) return <Onboarding />;

  return (
    <div className="px-5 pt-4">
      <h1 className="text-[28px] font-semibold tracking-tight">Passport</h1>
      <div className="mt-5 rounded-2xl bg-card px-4 py-4">
        <p className="text-[42px] font-semibold leading-none tracking-tight tabular-nums">{daysToLease(state.leaseMonth, state.monthIndex)}</p>
        <p className="mt-1 text-[15px] text-muted">days to your lease</p>
        <p className="mt-4 flex items-center gap-2 text-[15px]">
          <Stamp size={18} /> {state.stamps.length} of 8 stamps · {plans[state.plan].name}
        </p>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-card px-4 py-4 text-[14px] text-muted">
        <Hammer size={18} className="shrink-0" />
        Full Passport home is built in section B2
      </div>
    </div>
  );
}

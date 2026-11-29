import { useState } from 'react';
import { ArrowLeft, BadgeCheck, ShieldCheck } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { money, plans, securedCard } from '../../data/content';
import { Toggle } from '../../components/Toggle';

export function OpenCard() {
  const { state, dispatch, pop } = useDemo();
  const [deposit, setDeposit] = useState(securedCard.defaultDeposit);
  const [autopay, setAutopay] = useState(true);
  const enough = state.chequingBalance >= deposit;

  const confirm = () => {
    dispatch({ type: 'openCard', deposit, autopay });
    dispatch({ type: 'setTab', tab: 'passport' }); // also closes this screen; celebration plays on top
  };

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 pb-4">
        <div className="px-3 pt-1">
          <button type="button" onClick={pop} aria-label="Back" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-card">
            <ArrowLeft size={22} />
          </button>
        </div>

        <div className="px-5">
          <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight">Open your secured card</h1>
          <p className="mt-1.5 text-[15px] leading-snug text-muted">A real credit card. Your deposit sets your limit.</p>

          {/* Card preview: plain shapes and text, no logos */}
          <div className="relative mt-5 h-[180px] overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,#1c1c1e_0%,#0b0b0c_100%)] px-5 py-4 ring-1 ring-white/10">
            <span className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-done/10" />
            <div className="flex items-start justify-between">
              <span className="text-[22px] font-bold tracking-tight text-white/80">neo</span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white/70">Secured</span>
            </div>
            <span className="mt-5 block h-[26px] w-[36px] rounded-[5px] bg-[linear-gradient(135deg,#d9d9d9,#8a8a8a)] opacity-70" />
            <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
              <span className="text-[13px] tracking-[0.18em] text-white/60">&bull;&bull;&bull;&bull; 2207</span>
              <span className="text-right">
                <span className="block text-[11px] uppercase tracking-wide text-white/50">Limit</span>
                <span key={deposit} className="animate-fade-in block text-[20px] font-semibold tabular-nums">
                  {money(deposit)}
                </span>
              </span>
            </div>
          </div>

          {/* Deposit */}
          <h2 className="mt-7 text-[17px] font-medium">Choose your deposit</h2>
          <div role="radiogroup" aria-label="Deposit" className="mt-3 grid grid-cols-3 gap-2">
            {securedCard.depositOptions.map((d) => {
              const on = d === deposit;
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setDeposit(d)}
                  className={`flex h-[60px] flex-col items-center justify-center rounded-2xl transition-colors ${
                    on ? 'bg-white text-black' : 'bg-card hover:bg-card2'
                  }`}
                >
                  <span className="text-[17px] font-semibold tabular-nums">${d}</span>
                  <span className={`text-[12px] ${on ? 'text-black/60' : 'text-faint'}`}>${d} limit</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-[13.5px] leading-snug text-muted">
            Refundable deposit from your Neo Chequing ({money(state.chequingBalance)} available).
          </p>

          {/* Plan */}
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-card px-4 py-4">
            <span>
              <span className="block text-[16.5px] font-semibold">{plans.StudentBuild.name}</span>
              <span className="block text-[13.5px] text-muted">Reported to Equifax and TransUnion</span>
            </span>
            <span className="text-right">
              <span className="block rounded-full bg-white px-3 py-1 text-[15px] font-semibold text-black">$0</span>
              <span className="mt-1 block text-[12px] text-faint">
                <s>{securedCard.buildRegularPrice}</s> while enrolled
              </span>
            </span>
          </div>

          {/* Autopay */}
          <div className="mt-3 rounded-2xl bg-card px-4 py-4">
            <div className="flex items-center justify-between gap-4">
              <span>
                <span className="block text-[16px] font-medium">Autopay in full</span>
                <span className="block text-[13.5px] text-muted">Pays your whole balance every month</span>
              </span>
              <Toggle label="Autopay in full" checked={autopay} onChange={setAutopay} />
            </div>
            <p
              className={`mt-3 flex items-center gap-2 border-t border-line pt-3 text-[14px] ${autopay ? 'text-pos' : 'text-muted'}`}
            >
              {autopay ? <BadgeCheck size={17} /> : <ShieldCheck size={17} />}
              {autopay ? "You'll never pay interest." : 'Pay in full each month to avoid interest.'}
            </p>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 bg-gradient-to-t from-bg from-70% to-transparent px-5 pb-3 pt-6">
        <button
          type="button"
          disabled={!enough}
          onClick={confirm}
          className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black transition-opacity disabled:opacity-35"
        >
          Open card with ${deposit} deposit
        </button>
      </div>
    </div>
  );
}

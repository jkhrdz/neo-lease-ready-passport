import { useState } from 'react';
import { ArrowLeft, BadgeCheck, BellRing, Lightbulb } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { cash, money, tips } from '../../data/content';
import { pct, statementPlan } from '../../state/demo';

/** Taps that open the alert: the card has been used for a few weeks by now. */
export function useOpenStatement() {
  const { dispatch, push } = useDemo();
  return () => {
    dispatch({ type: 'statementDue' });
    push('statement');
  };
}

export function Statement() {
  const { state, dispatch, pop } = useDemo();
  const card = state.card;
  const plan = statementPlan(card?.limit ?? 300);
  const [pay, setPay] = useState(plan.pay);
  const [payText, setPayText] = useState(String(plan.pay));
  // One slider step = 1% of the limit ($3 on a $300 card), so reported card use moves 1% per step
  const step = (card?.limit ?? 300) / 100;

  if (!card) return null;

  const paid = state.statementPaid !== null;
  const nowUse = pct(card.balance, card.limit);
  const afterUse = paid ? nowUse : pct(card.balance - pay, card.limit);
  // Exact share, multiplied first so 30% stays exactly 30 (no floating-point drift)
  const afterExact = ((card.balance - pay) * 100) / card.limit;
  const band = afterExact < 30 ? 'under' : afterExact === 30 ? 'at' : 'above';
  // One decimal near the line, so 30.3% never shows as "30%, above 30%"
  const afterLabel = Math.abs(afterExact - 30) < 0.5 && afterExact !== 30 ? afterExact.toFixed(1) : String(Math.round(afterExact));
  const bandText = { under: 'under 30%', at: 'right at 30%', above: 'above 30%' }[band];

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 pb-4">
        <div className="px-3 pt-1">
          <button type="button" onClick={pop} aria-label="Back" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-card">
            <ArrowLeft size={22} />
          </button>
        </div>

        <div className="px-5">
          {!paid ? (
            <>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-white">
                <BellRing size={22} />
              </span>
              <h1 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight">Your statement closes in 3 days</h1>
              <p className="mt-2 text-[15.5px] leading-snug text-muted">
                You&rsquo;re using {nowUse}% of your {cash(card.limit)} limit. Pay {cash(plan.pay)} now to report under 30%.
              </p>
            </>
          ) : (
            <>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-done/20 text-done">
                <BadgeCheck size={22} />
              </span>
              <h1 className="mt-4 text-[26px] font-semibold leading-tight tracking-tight">Paid {cash(state.statementPaid!)}</h1>
              <p className="mt-2 text-[15.5px] leading-snug text-muted">
                Your statement will report {nowUse}% card use. Autopay pays the rest in full on your due date.
              </p>
            </>
          )}

          {/* Usage now vs after paying */}
          <div className="mt-6 rounded-2xl bg-card px-4 py-4">
            <div className="flex items-end justify-between">
              <span>
                <span className="block text-[13px] text-muted">{paid ? 'Card use at statement' : 'Card use right now'}</span>
                <span className={`block text-[40px] font-semibold leading-none tracking-tight tabular-nums ${paid ? 'text-done' : 'text-fg'}`}>
                  {nowUse}%
                </span>
              </span>
              <span className="text-right text-[14px] tabular-nums">
                {money(card.balance)}
                <span className="block text-[12.5px] text-muted">of {money(card.limit)}</span>
              </span>
            </div>
            <UseBar use={nowUse} preview={paid ? null : afterUse} previewLabel={afterLabel} previewUnder={band === 'under'} />
          </div>

          {!paid && (
            <>
              {/* What if */}
              <div className="mt-3 rounded-2xl bg-card px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[15px] font-medium">What if I pay</span>
                  {/* Type an exact amount; the slider below moves 1% of the limit at a time */}
                  <label className="flex h-[40px] w-[120px] items-center gap-1 rounded-xl bg-card2 px-3 focus-within:ring-2 focus-within:ring-white/60">
                    <span className="text-[17px] font-semibold text-muted">$</span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={payText}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9.]/g, '');
                        const n = Number(raw);
                        // Can't pay more than the balance: snap the box to it straight away
                        if (raw !== '' && !Number.isNaN(n) && n > card.balance) {
                          setPay(card.balance);
                          setPayText(String(card.balance));
                          return;
                        }
                        setPayText(raw);
                        if (raw !== '' && !Number.isNaN(n)) setPay(Math.round(n * 100) / 100);
                      }}
                      onBlur={() => setPayText(String(pay))}
                      aria-label="Exact payment amount"
                      className="w-full bg-transparent text-right text-[17px] font-semibold tabular-nums text-fg outline-none"
                    />
                  </label>
                </div>
                <input
                  type="range"
                  min={0}
                  max={card.balance}
                  step={step}
                  value={pay}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setPay(v);
                    setPayText(String(v));
                  }}
                  aria-label="Payment amount"
                  className="what-if mt-3 w-full"
                />
                <p className="text-[12.5px] text-faint">Each step is 1% of your limit ({cash(step)})</p>
                <p className={`mt-2 text-[14px] ${band === 'under' ? 'text-done' : 'text-muted'}`}>
                  Reports {afterLabel}% card use, {bandText}
                </p>
              </div>

              {/* Tip */}
              <div className="mt-3 flex items-start gap-3.5 rounded-2xl bg-card px-4 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
                  <Lightbulb size={19} />
                </span>
                <span>
                  <span className="block text-[16px]">Good to know</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-muted">{tips.statement}</span>
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 bg-gradient-to-t from-bg from-70% to-transparent px-5 pb-3 pt-6">
        {!paid ? (
          <>
            <button
              type="button"
              disabled={pay <= 0}
              onClick={() => dispatch({ type: 'payStatement', amount: pay })}
              className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black transition-opacity disabled:opacity-35"
            >
              Pay {cash(pay)} now
            </button>
            <p className="mt-2 text-center text-[12.5px] text-faint">From Neo Chequing ({money(state.chequingBalance)} available)</p>
          </>
        ) : (
          <button
            type="button"
            onClick={() => dispatch({ type: 'setTab', tab: 'passport' })}
            className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black"
          >
            Back to Passport
          </button>
        )}
      </div>
    </div>
  );
}

/** Usage bar with a 30% marker. `preview` shows where the balance lands after paying. */
function UseBar({
  use,
  preview,
  previewLabel,
  previewUnder = true,
}: {
  use: number;
  preview: number | null;
  previewLabel?: string;
  previewUnder?: boolean;
}) {
  const color = use < 30 ? 'bg-done' : 'bg-white/80';
  return (
    <div className="mt-4">
      <div className="relative h-[12px] overflow-hidden rounded-full bg-card2">
        <div className={`absolute inset-y-0 left-0 rounded-full ${color} transition-[width] duration-500`} style={{ width: `${Math.min(use, 100)}%` }} />
        {preview !== null && (
          <div
            className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-200 ${previewUnder ? 'bg-done' : 'bg-white/40'}`}
            style={{ width: `${Math.max(preview, 0)}%` }}
          />
        )}
        <div className="absolute inset-y-[-2px] left-[30%] w-[2px] bg-white" />
      </div>
      <div className="relative mt-1.5 h-4 text-[12px] text-muted">
        <span className="absolute left-[30%] -translate-x-1/2">30%</span>
        {preview !== null && (
          <span className={`absolute right-0 ${previewUnder ? 'text-done' : 'text-muted'}`}>After paying: {previewLabel ?? preview}%</span>
        )}
      </div>
    </div>
  );
}

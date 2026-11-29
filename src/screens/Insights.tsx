import { useState } from 'react';
import { ChevronDown, ChevronRight, Info, Stamp } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import type { SheetSpec } from '../state/sheets';
import {
  currentMonth,
  money,
  moneyInByMonth,
  moneyOutByMonth,
  months,
  spendingByMonth,
  spendingCategories,
  transactions,
  type Txn,
} from '../data/content';
import { TxnRow } from '../components/TxnRow';

type Sub = 'spending' | 'cashflow' | 'credit';
const SUBS: { id: Sub; label: string }[] = [
  { id: 'spending', label: 'Spending' },
  { id: 'cashflow', label: 'Cash Flow' },
  { id: 'credit', label: 'Credit Score' },
];

const IN_COLOR = '#2fbf8a';
const OUT_COLOR = '#f5a524';
const last = months.length - 1;

export function Insights() {
  const [sub, setSub] = useState<Sub>('spending');

  return (
    <div className="pb-4">
      {/* Header band, same grey as the status bar above it */}
      <div className="border-b border-line bg-panel">
        <h1 className="px-5 pb-5 pt-5 text-[28px] font-semibold tracking-tight">Insights</h1>
        <div role="tablist" className="grid grid-cols-3">
          {SUBS.map((s) => {
            const active = s.id === sub;
            return (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSub(s.id)}
                className={`relative flex h-[46px] items-start justify-center pt-1 text-[16px] transition-colors ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {s.label}
                {active && <span className="absolute bottom-0 left-1/2 h-[4px] w-[94px] -translate-x-1/2 rounded-t-full bg-white" />}
              </button>
            );
          })}
        </div>
      </div>

      <div key={sub} className="animate-fade-in">
        {sub === 'spending' && <Spending />}
        {sub === 'cashflow' && <CashFlow />}
        {sub === 'credit' && <CreditScore />}
      </div>
    </div>
  );
}

/* ---------- Spending ---------- */

const MONTH_NAMES: Record<(typeof months)[number], string> = {
  Jun: 'June',
  Jul: 'July',
  Aug: 'August',
  Sep: 'September',
  Oct: 'October',
  Nov: currentMonth,
};

const CATEGORY_KIND: Record<string, Txn['kind']> = {
  'Books and supplies': 'books',
  Transportation: 'transit',
  'Phone and internet': 'phone',
  Groceries: 'grocery',
  'Food and drink': 'food',
};

const ACCOUNT_FILTER: SheetSpec = {
  kind: 'list',
  title: 'Show spending for',
  items: [
    { title: 'All accounts', sub: 'Selected', toast: 'Showing all accounts' },
    { title: 'Neo Chequing', toast: 'Showing Neo Chequing' },
  ],
};

function Spending() {
  const { openSheet } = useDemo();
  const [sel, setSel] = useState(last);
  const total = spendingByMonth[sel];
  const max = Math.max(...spendingByMonth);
  // Category split is illustrative: November's mix, scaled to the selected month
  const scale = total / spendingByMonth[last];

  return (
    <div className="px-5 pt-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-semibold">{MONTH_NAMES[months[sel]]}</h2>
        <button type="button" onClick={() => openSheet(ACCOUNT_FILTER)} className="flex h-[34px] items-center gap-1.5 rounded-full bg-card px-3.5 text-[14px]">
          All accounts <ChevronDown size={16} />
        </button>
      </div>
      <p key={sel} className="animate-fade-in mt-4 text-[28px] font-semibold tracking-tight tabular-nums">{money(total)}</p>
      <p className="text-[15px]">Total spending</p>

      <Bars
        series={[spendingByMonth.map((v) => v / max)]}
        colors={[IN_COLOR]}
        selected={sel}
        onSelect={setSel}
        label={`Spending by month. ${MONTH_NAMES[months[sel]]}: ${money(total)}`}
      />

      <h3 className="mt-7 text-[18px] font-medium">Categories</h3>
      <ul className="mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {spendingCategories.map((c) => {
          const amount = c.amount * scale;
          const pct = Math.round((amount / total) * 100);
          return (
            <li key={c.name}>
              <button
                type="button"
                onClick={() =>
                  openSheet({
                    kind: 'info',
                    title: c.name,
                    body: `${money(amount)} in ${MONTH_NAMES[months[sel]]}, ${pct}% of your spending.`,
                    rows: transactions
                      .filter((t) => t.kind === CATEGORY_KIND[c.name])
                      .map((t) => ({ label: `${t.name}, ${t.date}`, value: money(t.amount) })),
                  })
                }
                className="w-full px-4 py-3 text-left transition-colors hover:bg-card2 active:bg-card2"
              >
                <span className="flex items-center justify-between text-[15px]">
                  <span className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </span>
                  <span className="flex items-center gap-1.5 tabular-nums">
                    {money(amount)} <ChevronRight size={16} className="text-faint" />
                  </span>
                </span>
                <span className="mt-2 flex items-center gap-2.5">
                  <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-card2">
                    <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: c.color }} />
                  </span>
                  <span className="w-9 text-right text-[12.5px] text-faint tabular-nums">{pct}%</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- Cash Flow ---------- */

function CashFlow() {
  const { openSheet } = useDemo();
  const [sel, setSel] = useState(last);
  const inSel = moneyInByMonth[sel];
  const outSel = moneyOutByMonth[sel];
  const max = Math.max(...moneyInByMonth, ...moneyOutByMonth);

  return (
    <div className="px-5 pt-5">
      <h2 className="text-[18px] font-semibold">{MONTH_NAMES[months[sel]]}</h2>
      <p key={sel} className="animate-fade-in mt-4 text-[28px] font-semibold tracking-tight tabular-nums">{money(inSel - outSel)}</p>
      <button type="button" onClick={() => openSheet({ kind: 'info', title: 'Net cash flow', body: 'Money in minus money out for the month, across your Neo accounts. A positive number means you kept more than you spent.' })} className="flex items-center gap-1.5 text-[15px]">
        Net cash flow <Info size={17} />
      </button>

      <Bars
        series={[moneyInByMonth.map((v) => v / max), moneyOutByMonth.map((v) => v / max)]}
        colors={[IN_COLOR, OUT_COLOR]}
        selected={sel}
        onSelect={setSel}
        label={`Money in and out by month. ${MONTH_NAMES[months[sel]]}: in ${money(inSel)}, out ${money(outSel)}`}
      />

      <button type="button" onClick={() => openSheet({ kind: 'info', title: `Account activity, ${MONTH_NAMES[months[sel]]}`, rows: [{ label: 'Money in', value: money(inSel) }, { label: 'Money out', value: money(outSel) }, { label: 'Net', value: money(inSel - outSel) }] })} className="mt-6 block w-full rounded-2xl bg-card px-5 py-5 text-left transition-colors active:bg-card2">
        <span className="block text-[16px] font-medium">Account activity</span>
        <span className="mt-4 flex justify-between">
          <span>
            <span className="block text-[19px] font-semibold tabular-nums">{money(inSel)}</span>
            <span className="mt-1 flex items-center gap-2 text-[14.5px] text-muted">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: IN_COLOR }} /> Money in
            </span>
          </span>
          <span className="text-right">
            <span className="block text-[19px] font-semibold tabular-nums">{money(outSel)}</span>
            <span className="mt-1 flex items-center justify-end gap-2 text-[14.5px] text-muted">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: OUT_COLOR }} /> Money out
            </span>
          </span>
        </span>
      </button>

      <h3 className="mt-7 text-[18px] font-medium">Transactions</h3>
      <ul className="-mx-[4px] mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {transactions.slice(0, 6).map((t) => (
          <TxnRow key={t.id} t={t} />
        ))}
      </ul>
    </div>
  );
}
/* ---------- Credit Score ---------- */

function CreditScore() {
  const { state, dispatch, push } = useDemo();

  if (state.scoreBand) return <ScoreBand band={state.scoreBand} streak={state.streakMonths} />;

  return (
    <div className="flex flex-col items-center px-5 pt-12 text-center">
      <ScoreArt />
      <h2 className="mt-7 text-[26px] font-semibold leading-tight tracking-tight">
        Upgrade now to unlock
        <br />
        Credit Score
      </h2>
      <p className="mt-3 text-[15px] leading-snug">
        Choose your next membership and access the tools you need to reach your financial goals.
      </p>
      <button type="button" onClick={() => push('memberships')} className="mt-8 h-[50px] w-full rounded-2xl bg-white text-[16px] font-medium text-black">
        Explore memberships
      </button>

      {state.isStudent && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'setTab', tab: 'passport' })}
          className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-card px-4 py-3.5 text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card2">
            <Stamp size={20} />
          </span>
          <span className="flex-1">
            <span className="block text-[15px] font-medium">Students: build your first score</span>
            <span className="block text-[13.5px] text-muted">Start your Lease Ready Passport</span>
          </span>
        </button>
      )}
    </div>
  );
}

/** Score band once the first score has appeared (month 4). Illustrative only; no number is promised. */
function ScoreBand({ band, streak }: { band: string; streak: number }) {
  const [label, range] = band.replace(')', '').split(' (');
  const BANDS = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  const idx = BANDS.indexOf(label);

  return (
    <div className="px-5 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-semibold">Your credit score</h2>
        <span className="rounded-full bg-card px-2.5 py-1 text-[12px] text-muted">Illustrative</span>
      </div>

      <div className="mt-4 rounded-2xl bg-card px-5 py-5">
        <p className="text-[13px] text-muted">TransUnion score band</p>
        <p className="mt-1 text-[34px] font-semibold leading-none tracking-tight text-done">{label}</p>
        <p className="mt-1.5 text-[15px] tabular-nums">{range}</p>

        <div className="mt-5 flex gap-1">
          {BANDS.map((b, i) => (
            <span key={b} className={`h-[8px] flex-1 rounded-full ${i === idx ? 'bg-done' : i < idx ? 'bg-done/35' : 'bg-card2'}`} />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[11.5px] text-faint">
          <span>Poor</span>
          <span>Excellent</span>
        </div>
      </div>

      <h3 className="mt-6 text-[16px] font-medium">What is helping</h3>
      <ul className="mt-2.5 divide-y divide-line/60 rounded-2xl bg-card">
        <li className="flex justify-between px-4 py-3 text-[15px]">
          <span>On-time payments</span>
          <span className="text-done tabular-nums">{streak} in a row</span>
        </li>
        <li className="flex justify-between px-4 py-3 text-[15px]">
          <span>Card use</span>
          <span className="text-done">Under 30%</span>
        </li>
        <li className="flex justify-between px-4 py-3 text-[15px]">
          <span>Credit file</span>
          <span className="text-muted">New, keep building</span>
        </li>
      </ul>
      <p className="mt-3 text-[12.5px] leading-snug text-faint">Scores update monthly. Your score may go up or down.</p>
    </div>
  );
}

/** Simple bars-and-trend drawing, in the same spirit as the app's empty-state art. */
function ScoreArt() {
  return (
    <svg width="96" height="80" viewBox="0 0 96 80" aria-hidden>
      <rect x="6" y="46" width="16" height="30" fill="#9cc3ff" />
      <rect x="30" y="26" width="16" height="50" fill="#9cc3ff" />
      <rect x="62" y="30" width="16" height="46" fill="#9cc3ff" />
      <path d="M8 22 L28 4 M38 6 L54 14 M64 14 L80 6" stroke="#1d6cff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Shared bar chart ---------- */

function Bars({
  series,
  colors,
  label,
  selected,
  onSelect,
}: {
  series: number[][];
  colors: string[];
  label: string;
  selected: number;
  onSelect: (i: number) => void;
}) {
  const H = 150;
  return (
    <figure aria-label={label} className="mt-6">
      <div className="flex items-end gap-1" style={{ height: H }}>
        {months.map((m, i) => {
          const on = i === selected;
          return (
            <button
              key={m}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Show ${m}`}
              aria-pressed={on}
              className="flex h-full flex-1 items-end justify-center gap-[3px] rounded-t-md px-1"
            >
              {series.map((s, si) => (
                <span
                  key={si}
                  className="block flex-1 rounded-t-[3px] transition-all"
                  style={{
                    height: Math.max(4, s[i] * H),
                    background: colors[si],
                    opacity: on ? 1 : 0.32,
                  }}
                />
              ))}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex gap-1">
        {months.map((m, i) => (
          <span key={m} className={`flex-1 text-center text-[13px] ${i === selected ? 'text-fg' : 'text-faint'}`}>
            {m}
          </span>
        ))}
      </div>
    </figure>
  );
}
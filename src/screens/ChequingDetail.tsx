import { useState } from 'react';
import { ArrowLeft, ChevronDown, Ellipsis, Plus, Wallet } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import type { SheetSpec } from '../state/sheets';
import { ADD_FUNDS, MOVE_FUNDS } from './Accounts';
import { chequing, money, plans } from '../data/content';
import { chequingTxns } from '../state/demo';
import { TxnRow } from '../components/TxnRow';

const MORE: SheetSpec = {
  kind: 'list',
  title: 'Neo Chequing',
  items: [
    {
      title: 'Account details',
      sub: 'Institution, transit and account number',
      open: { kind: 'info', title: 'Account details', rows: [{ label: 'Account', value: '•••• 4821' }, { label: 'Type', value: 'Chequing' }] },
    },
    { title: 'Statements', sub: 'Monthly PDF statements', open: { kind: 'info', title: 'Statements', rows: [{ label: 'November 2026', value: 'Available Dec 1' }, { label: 'October 2026', value: 'Ready' }] } },
    { title: 'Direct deposit form', sub: 'Send to your employer', toast: 'Direct deposit form sent to your email' },
  ],
};

export function ChequingDetail() {
  const { state, pop } = useDemo();
  const { openSheet } = useDemo();
  const [details, setDetails] = useState(true);

  return (
    <div className="pb-4">
      <div className="flex items-center justify-between px-3 pt-1">
        <button type="button" onClick={pop} aria-label="Back" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-card">
          <ArrowLeft size={22} />
        </button>
        <button type="button" onClick={() => openSheet(MORE)} aria-label="More" className="flex h-10 w-10 items-center justify-center rounded-full bg-card">
          <Ellipsis size={20} />
        </button>
      </div>

      <div className="px-5 pt-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent">
          <Wallet size={22} />
        </span>
        <h1 className="mt-4 text-[22px] font-semibold">{chequing.name}</h1>

        <p className="mt-6 text-[14px] text-muted">Total balance</p>
        <p className="mt-0.5 text-[36px] font-semibold tracking-tight tabular-nums">{money(state.chequingBalance)}</p>

        <button type="button" onClick={() => setDetails((d) => !d)} className="mt-1 flex h-9 items-center gap-1 text-[14px] text-link">
          {details ? 'Hide details' : 'View details'}
          <ChevronDown size={16} className={`transition-transform ${details ? 'rotate-180' : ''}`} />
        </button>

        {details && (
          <dl className="animate-fade-in mt-2 space-y-3 border-t border-line pt-4 text-[14.5px]">
            <div className="flex justify-between">
              <dt className="text-muted">Available</dt>
              <dd className="font-medium tabular-nums">{money(state.chequingBalance)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Plan</dt>
              <dd className="font-medium">{plans[state.plan].name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Account</dt>
              <dd className="font-medium tabular-nums">&bull;&bull;&bull;&bull; {chequing.last4}</dd>
            </div>
          </dl>
        )}

        <div className="mt-7 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => openSheet(ADD_FUNDS)} className="flex h-[48px] items-center justify-center gap-1.5 rounded-xl bg-white text-[15px] font-medium text-black">
            <Plus size={18} strokeWidth={2.6} /> Add funds
          </button>
          <button type="button" onClick={() => openSheet(MOVE_FUNDS)} className="h-[48px] rounded-xl bg-card2 text-[15px] font-medium">
            Move funds
          </button>
        </div>
      </div>

      <h2 className="mt-8 px-5 text-[18px] font-medium">Transactions</h2>
      <ul className="mx-[16px] mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {chequingTxns(state).map((t) => (
          <TxnRow key={t.id} t={t} />
        ))}
      </ul>
    </div>
  );
}

import { useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, BadgeCheck, Check, ChevronRight, Receipt, Send } from 'lucide-react';
import { Sheet } from './Sheet';
import { useDemo } from '../state/DemoContext';
import type { MoneyMode, SheetSpec } from '../state/sheets';
import { cash, essentialsFees, money, payees, plans, upcomingBills, type Txn } from '../data/content';

const KIND_LABEL: Record<Txn['kind'], string> = {
  pay: 'Income',
  grocery: 'Groceries',
  transfer: 'Transfers',
  books: 'Books and supplies',
  phone: 'Phone and internet',
  food: 'Food and drink',
  transit: 'Transportation',
};

/** The one bottom sheet every tap can open: info, lists, money flows and transaction details. */
export function GlobalSheet() {
  const { sheet, closeSheet } = useDemo();
  if (!sheet) return null;
  return <SheetBody key={JSON.stringify(sheet)} spec={sheet} onClose={closeSheet} />;
}

function SheetBody({ spec, onClose }: { spec: SheetSpec; onClose: () => void }) {
  const { openSheet, push, showToast, dispatch } = useDemo();

  if (spec.kind === 'info') {
    return (
      <Sheet open onClose={onClose} title={spec.title}>
        {spec.body && <p className="text-[15px] leading-snug text-muted">{spec.body}</p>}
        {spec.rows && (
          <ul className="mt-3 divide-y divide-line/60 rounded-2xl bg-card2">
            {spec.rows.map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-3 px-4 py-3 text-[15px]">
                <span className="text-muted">{r.label}</span>
                <span className="text-right">{r.value}</span>
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={() => {
            onClose();
            if (spec.cta?.action === 'firstMortgage') dispatch({ type: 'firstMortgage' });
            else if (spec.cta) showToast(spec.cta.done);
          }}
          className="mt-5 h-[50px] w-full rounded-2xl bg-white text-[16px] font-medium text-black"
        >
          {spec.cta?.label ?? 'Done'}
        </button>
      </Sheet>
    );
  }

  if (spec.kind === 'list') {
    return (
      <Sheet open onClose={onClose} title={spec.title}>
        {spec.body && <p className="mb-3 text-[15px] leading-snug text-muted">{spec.body}</p>}
        <ul className="divide-y divide-line/60 overflow-hidden rounded-2xl bg-card2">
          {spec.items.map((it) => (
            <li key={it.title}>
              <button
                type="button"
                onClick={() => {
                  if (it.open) return openSheet(it.open);
                  if (it.screen) return push(it.screen);
                  onClose();
                  if (it.toast) showToast(it.toast);
                }}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-line"
              >
                <span className="flex-1">
                  <span className="block text-[16px]">{it.title}</span>
                  {it.sub && <span className="block text-[13.5px] text-muted">{it.sub}</span>}
                </span>
                <ChevronRight size={18} className="text-muted" />
              </button>
            </li>
          ))}
        </ul>
      </Sheet>
    );
  }

  if (spec.kind === 'txn') {
    const t = spec.txn;
    return (
      <Sheet open onClose={onClose} title={t.name}>
        <p className={`text-[34px] font-semibold tracking-tight tabular-nums ${t.amount > 0 ? 'text-pos' : ''}`}>
          {money(t.amount, { sign: t.amount > 0 })}
        </p>
        <ul className="mt-3 divide-y divide-line/60 rounded-2xl bg-card2">
          {[
            ['Date', t.date],
            ['Account', 'Neo Chequing'],
            ['Category', KIND_LABEL[t.kind]],
            ['Status', 'Completed'],
          ].map(([l, v]) => (
            <li key={l} className="flex justify-between px-4 py-3 text-[15px]">
              <span className="text-muted">{l}</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={onClose} className="mt-5 h-[50px] w-full rounded-2xl bg-white text-[16px] font-medium text-black">
          Done
        </button>
      </Sheet>
    );
  }

  return <MoneyFlow mode={spec.mode} to={spec.to} billId={spec.billId} onClose={onClose} />;
}

/* ---------- Money flows: send, pay a bill, add funds, withdraw ---------- */

const MODE: Record<MoneyMode, { title: string; verb: string; done: string; Icon: typeof Send; chips: number[] }> = {
  send: { title: 'Send money', verb: 'Send', done: 'Sent', Icon: Send, chips: [10, 20, 50, 100] },
  pay: { title: 'Pay a bill', verb: 'Pay', done: 'Paid', Icon: Receipt, chips: [] },
  add: { title: 'Add funds', verb: 'Add', done: 'Added', Icon: ArrowDownToLine, chips: [50, 100, 200, 500] },
  withdraw: { title: 'Withdraw', verb: 'Withdraw', done: 'Withdrawn', Icon: ArrowUpFromLine, chips: [20, 50, 100, 200] },
};

function MoneyFlow({ mode, to, billId, onClose }: { mode: MoneyMode; to?: string; billId?: string; onClose: () => void }) {
  const { state, dispatch } = useDemo();
  const m = MODE[mode];
  const [payee, setPayee] = useState(to ?? payees[0].name);
  const [bill, setBill] = useState(billId ?? upcomingBills[0].id);
  const billObj = upcomingBills.find((b) => b.id === bill)!;
  const [amount, setAmount] = useState<number>(mode === 'pay' ? billObj.amount : m.chips[1] ?? 20);
  const [done, setDone] = useState(false);

  const outgoing = mode !== 'add';
  const value = mode === 'pay' ? billObj.amount : amount;
  const enough = !outgoing || state.chequingBalance >= value;
  const target = mode === 'send' ? payee : mode === 'pay' ? billObj.name : 'your linked bank account';
  const feeLine =
    mode === 'send'
      ? state.plan === 'Essentials'
        ? `No fee today. From ${essentialsFees.startDate}, $${essentialsFees.eTransfer} per e-Transfer on ${plans.Essentials.name}.`
        : `No e-Transfer fee on ${plans[state.plan].name}.`
      : mode === 'add'
        ? 'From your linked bank account to Neo Chequing.'
        : mode === 'withdraw'
          ? 'To your linked bank account, within 1 to 2 business days.'
          : `From Neo Chequing (${money(state.chequingBalance)} available).`;

  const confirm = () => {
    const name = mode === 'send' ? `e-Transfer to ${payee}` : mode === 'pay' ? billObj.name : mode === 'add' ? 'Added from linked bank' : 'Withdrawal to linked bank';
    const kind: Txn['kind'] = mode === 'pay' ? billObj.kind : mode === 'add' ? 'pay' : 'transfer';
    dispatch({
      type: 'moveMoney',
      txn: { id: `x${Date.now()}`, name, date: 'Today', amount: outgoing ? -value : value, kind },
    });
    setDone(true);
  };

  if (done) {
    return (
      <Sheet open onClose={onClose} title={m.title}>
        <div className="flex flex-col items-center py-4 text-center">
          <span className="animate-fade-in flex h-16 w-16 items-center justify-center rounded-full bg-done text-white">
            <Check size={32} strokeWidth={3} />
          </span>
          <p className="mt-4 text-[22px] font-semibold">
            {m.done} {cash(value)}
          </p>
          <p className="mt-1 text-[15px] text-muted">{mode === 'add' ? 'to Neo Chequing' : `to ${target}`}</p>
          <p className="mt-3 flex items-center gap-1.5 text-[13.5px] text-muted">
            <BadgeCheck size={15} className="text-pos" /> Neo Chequing balance: {money(state.chequingBalance)}
          </p>
        </div>
        <button type="button" onClick={onClose} className="mt-3 h-[50px] w-full rounded-2xl bg-white text-[16px] font-medium text-black">
          Done
        </button>
      </Sheet>
    );
  }

  return (
    <Sheet open onClose={onClose} title={m.title}>
      {mode === 'send' && (
        <>
          <p className="text-[13.5px] text-muted">To</p>
          <div className="no-scrollbar -mx-5 mt-2 flex gap-3 overflow-x-auto px-5 pb-1">
            {payees.map((p) => (
              <button key={p.id} type="button" onClick={() => setPayee(p.name)} className="flex w-[60px] shrink-0 flex-col items-center gap-1.5">
                <span
                  className={`flex h-[52px] w-[52px] items-center justify-center rounded-full text-[15px] font-semibold transition-shadow ${
                    payee === p.name ? 'shadow-[0_0_0_3px_#262626,0_0_0_5px_#fff]' : ''
                  }`}
                  style={{ background: p.color }}
                >
                  {p.initials}
                </span>
                <span className="w-full truncate text-center text-[12.5px]">{p.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {mode === 'pay' && (
        <ul className="divide-y divide-line/60 overflow-hidden rounded-2xl bg-card2">
          {upcomingBills.map((b) => (
            <li key={b.id}>
              <button type="button" onClick={() => setBill(b.id)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${bill === b.id ? 'border-white bg-white' : 'border-line'}`}
                >
                  {bill === b.id && <Check size={12} strokeWidth={3.5} className="text-black" />}
                </span>
                <span className="flex-1">
                  <span className="block text-[15.5px]">{b.name}</span>
                  <span className="block text-[13px] text-muted">Due {b.due}</span>
                </span>
                <span className="text-[15.5px] tabular-nums">{money(b.amount)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {mode !== 'pay' && (
        <>
          <p className="mt-4 text-[13.5px] text-muted">Amount</p>
          <p className="mt-1 text-[40px] font-semibold leading-none tracking-tight tabular-nums">{cash(amount)}</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {m.chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setAmount(c)}
                className={`h-[44px] rounded-xl text-[15px] font-medium transition-colors ${amount === c ? 'bg-white text-black' : 'bg-card2'}`}
              >
                ${c}
              </button>
            ))}
          </div>
        </>
      )}

      <p className="mt-4 text-[13.5px] leading-snug text-muted">{feeLine}</p>
      {!enough && <p className="mt-1 text-[13.5px] text-muted">Not enough in Neo Chequing for this amount.</p>}

      <button
        type="button"
        disabled={!enough}
        onClick={confirm}
        className="mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-white text-[16px] font-medium text-black transition-opacity disabled:opacity-35"
      >
        <m.Icon size={18} /> {m.verb} {cash(value)}
        {mode === 'send' ? ` to ${payee}` : ''}
      </button>
    </Sheet>
  );
}

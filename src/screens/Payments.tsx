import { ArrowDownToLine, ArrowLeftRight, Bus, ChevronRight, Info, Plus, Receipt, Send, Smartphone, type LucideIcon } from 'lucide-react';
import { BadgeCheck, House } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import type { SheetSpec } from '../state/sheets';
import { MOVE_FUNDS } from './Accounts';
import { cash, essentialsFees, money, payees, plans, rentSplit, upcomingBills } from '../data/content';
import { chequingTxns } from '../state/demo';
import { TxnRow } from '../components/TxnRow';

const DEPOSIT: SheetSpec = {
  kind: 'list',
  title: 'Deposit',
  items: [
    { title: 'Direct deposit', sub: 'Get paid straight into Neo Chequing', toast: 'Direct deposit form sent to your email' },
    { title: 'Deposit a cheque', sub: 'Take a photo of the front and back', toast: 'Camera ready. Hold your cheque flat.' },
    { title: 'Add from linked bank', sub: 'Move money in from another bank', open: { kind: 'money', mode: 'add' } },
  ],
};

const ACTIONS: { label: string; sub: string; Icon: LucideIcon; open: SheetSpec }[] = [
  { label: 'Send e-Transfer', sub: 'To anyone in Canada', Icon: Send, open: { kind: 'money', mode: 'send' } },
  { label: 'Pay bills', sub: 'Phone, transit and more', Icon: Receipt, open: { kind: 'money', mode: 'pay' } },
  { label: 'Deposit', sub: 'Cheques and direct deposit', Icon: ArrowDownToLine, open: DEPOSIT },
  { label: 'Transfer', sub: 'Between your accounts', Icon: ArrowLeftRight, open: MOVE_FUNDS },
];

const BILL_ICONS: Record<'transit' | 'phone', LucideIcon> = { transit: Bus, phone: Smartphone };

export function Payments() {
  const { state, push, openSheet } = useDemo();
  const onEssentials = state.plan === 'Essentials';
  const recent = chequingTxns(state).filter((t) => t.kind === 'transfer' || t.kind === 'phone' || t.kind === 'transit');

  return (
    <div className="pb-4">
      <h1 className="px-5 pb-1 pt-4 text-[28px] font-semibold tracking-tight">Payments</h1>

      {/* Rent split */}
      <button
        type="button"
        onClick={() => push('rentSplit')}
        className="mx-[16px] mt-4 flex w-[calc(100%-32px)] items-center gap-3 rounded-2xl bg-card px-4 py-4 text-left active:bg-card2"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#262626] ring-1 ring-white/10">
          <House size={21} className="text-[#b56cf0]" fill="#b56cf0" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-medium">Rent split</span>
          <span className="block truncate text-[13.5px] text-muted">
            {rentSplit.house} · {cash(rentSplit.share)} each
          </span>
        </span>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
            state.rentPaid ? 'bg-black text-white' : 'bg-card2 text-muted'
          }`}
        >
          {state.rentPaid ? 'Paid' : `Due ${rentSplit.due}`}
        </span>
        <ChevronRight size={18} className="text-muted" />
      </button>

      {/* Main actions */}
      <div className="grid grid-cols-2 gap-3 px-[16px] pt-4">
        {ACTIONS.map(({ label, sub, Icon, open }) => (
          <button key={label} type="button" onClick={() => openSheet(open)} className="flex flex-col items-start rounded-2xl bg-card px-4 pb-4 pt-4 text-left active:bg-card2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent-soft">
              <Icon size={21} strokeWidth={2.2} />
            </span>
            <span className="mt-3 text-[15.5px] font-medium">{label}</span>
            <span className="mt-0.5 text-[13px] leading-snug text-muted">{sub}</span>
          </button>
        ))}
      </div>

      {/* Upcoming fee notice (case: Essentials, from Jan 1, 2027) */}
      {onEssentials ? (
        <div className="mx-[16px] mt-4 flex gap-3 rounded-2xl bg-[#4b5b61] px-4 py-3.5">
          <Info size={20} className="mt-0.5 shrink-0" />
          <div className="text-[14.5px] leading-snug">
            From {essentialsFees.startDate}, e-Transfers on the {plans.Essentials.name} plan cost ${essentialsFees.eTransfer} each.
            <button type="button" onClick={() => push('memberships')} className="mt-1.5 flex items-center gap-0.5 font-medium text-white underline underline-offset-2">
              Compare plans
            </button>
          </div>
        </div>
      ) : (
        <div className="mx-[16px] mt-4 flex items-center gap-3 rounded-2xl bg-card px-4 py-3.5 text-[14.5px] leading-snug">
          <BadgeCheck size={20} className="shrink-0 text-pos" />
          e-Transfers are free on {plans[state.plan].name}.
        </div>
      )}

      {/* Send again */}
      <div className="mt-7 flex items-baseline justify-between px-5">
        <h2 className="text-[18px] font-medium">Send again</h2>
        <button type="button" onClick={() => openSheet({ kind: 'list', title: 'Contacts', items: payees.map((p) => ({ title: p.name, sub: 'Interac e-Transfer', open: { kind: 'money', mode: 'send', to: p.name } })) })} className="text-[15px] text-link">
          See all
        </button>
      </div>
      <div className="no-scrollbar mt-3 flex gap-4 overflow-x-auto px-5 pb-1">
        <button type="button" onClick={() => openSheet({ kind: 'info', title: 'Add a contact', body: 'Add a friend by email or phone number to send e-Transfers in a tap.', cta: { label: 'Add contact', done: 'Contact added' } })} className="flex w-[58px] shrink-0 flex-col items-center gap-1.5">
          <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-card2">
            <Plus size={22} />
          </span>
          <span className="text-[12.5px] text-muted">New</span>
        </button>
        {payees.map((p) => (
          <button key={p.id} type="button" onClick={() => openSheet({ kind: 'money', mode: 'send', to: p.name })} className="flex w-[58px] shrink-0 flex-col items-center gap-1.5">
            <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full text-[16px] font-semibold" style={{ background: p.color }}>
              {p.initials}
            </span>
            <span className="w-full truncate text-center text-[12.5px]">{p.name}</span>
          </button>
        ))}
      </div>

      {/* Upcoming bills */}
      <h2 className="mt-7 px-5 text-[18px] font-medium">Upcoming</h2>
      <ul className="mx-[16px] mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {upcomingBills.map((b) => {
          const Icon = BILL_ICONS[b.kind];
          return (
            <li key={b.id}>
              <button type="button" onClick={() => openSheet({ kind: 'money', mode: 'pay', billId: b.id })} className="flex min-h-[60px] w-full items-center gap-3 px-4 py-2.5 text-left active:bg-card2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card2">
                  <Icon size={19} />
                </span>
                <span className="flex-1">
                  <span className="block text-[15px]">{b.name}</span>
                  <span className="block text-[13px] text-faint">Due {b.due}</span>
                </span>
                <span className="text-[15px] tabular-nums">{money(b.amount)}</span>
                <ChevronRight size={18} className="text-muted" />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Recent payments */}
      <h2 className="mt-7 px-5 text-[18px] font-medium">Recent payments</h2>
      <ul className="mx-[16px] mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {recent.map((t) => (
          <TxnRow key={t.id} t={t} />
        ))}
      </ul>
    </div>
  );
}

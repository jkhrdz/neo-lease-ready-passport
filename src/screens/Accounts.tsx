import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  ArrowUpFromLine,
  BellRing,
  ChevronRight,
  DollarSign,
  Eye,
  EyeOff,
  Link2,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';
import { useDemo, useNotInDemo } from '../state/DemoContext';
import { chequing, money, persona, plans, products, securedCard } from '../data/content';
import { chequingTxns } from '../state/demo';
import { ProductArt } from '../components/Art';
import { Sheet } from '../components/Sheet';
import { CheckPill } from './passport/Onboarding';
import { useOpenStatement } from './passport/Statement';
import { TxnRow } from '../components/TxnRow';

/** Shared top row on Accounts: rewards cash pill and profile button. */
export function TopRow() {
  const notInDemo = useNotInDemo();
  return (
    <div className="flex items-center justify-between px-[18px] pt-1.5">
      <button type="button" onClick={notInDemo} className="flex h-[38px] items-center gap-2 rounded-full bg-card py-1 pl-1 pr-3.5">
        <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-black">
          <Sparkles size={15} />
        </span>
        <span className="text-[16px] font-medium tabular-nums">$0.00</span>
      </button>
      <button type="button" onClick={notInDemo} aria-label="Profile" className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-card2">
        <User size={20} fill="currentColor" />
      </button>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : 'Evening';
}

/** Black rounded icon tile with a solid dollar disc, like the app's account rows. */
function AccountIcon() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white/85">
        <DollarSign size={15} strokeWidth={2.8} className="text-black" />
      </span>
    </span>
  );
}

type SheetKind = 'add' | 'move' | null;
const SHEETS: Record<'add' | 'move', { title: string; rows: { Icon: LucideIcon; title: string; sub: string }[] }> = {
  add: {
    title: 'Add funds',
    rows: [
      { Icon: Link2, title: 'Linked bank account', sub: 'Up to $100,000 within 5 business days.' },
      { Icon: ArrowDownToLine, title: 'Request Interac e-Transfer', sub: 'Up to $3,000 within 30 minutes.' },
    ],
  },
  move: {
    title: 'Move funds',
    rows: [
      { Icon: ArrowUpFromLine, title: 'Withdraw', sub: 'Transfer funds to an external account.' },
      { Icon: ArrowLeftRight, title: 'Move within Neo', sub: 'Add Neo accounts to transfer funds.' },
    ],
  },
};

export function Accounts() {
  const { state, push } = useDemo();
  const notInDemo = useNotInDemo();
  const openStatement = useOpenStatement();
  const [hidden, setHidden] = useState(false);
  const [sheet, setSheet] = useState<SheetKind>(null);
  const amt = (n: number) => (hidden ? '••••' : money(n));

  const ACTIONS: { label: string; Icon: LucideIcon; primary?: boolean; onClick: () => void }[] = [
    { label: 'Pay', Icon: ArrowUp, primary: true, onClick: notInDemo },
    { label: 'Add funds', Icon: Plus, onClick: () => setSheet('add') },
    { label: 'Move funds', Icon: ArrowLeftRight, onClick: () => setSheet('move') },
    { label: 'Send', Icon: Send, onClick: notInDemo },
  ];

  return (
    <div className="pb-4">
      <TopRow />

      <div className="flex items-center gap-3 px-[16px] pt-6">
        <h1 className="text-[26px] font-semibold text-[#e2e2e2]">
          {greeting()}, {persona.firstName}
        </h1>
        <button
          type="button"
          onClick={() => setHidden((h) => !h)}
          aria-label={hidden ? 'Show balances' : 'Hide balances'}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-card2 text-muted"
        >
          {hidden ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-4 gap-2.5 px-[16px] pt-6">
        {ACTIONS.map(({ label, Icon, primary, onClick }) => (
          <button key={label} type="button" onClick={onClick} className="flex flex-col items-center gap-2">
            <span
              className={`flex h-[60px] w-full items-center justify-center rounded-2xl transition-colors ${
                primary ? 'bg-white text-black active:bg-white/80' : 'bg-card2 text-white active:bg-line'
              }`}
            >
              {primary ? (
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-black text-white">
                  <Icon size={15} strokeWidth={2.8} />
                </span>
              ) : (
                <Icon size={22} strokeWidth={2.2} />
              )}
            </span>
            <span className="text-[14px]">{label}</span>
          </button>
        ))}
      </div>

      {/* Statement-day notice, in the app's "pick up where you left off" style */}
      {state.card && !state.stamps.includes(4) && (
        <button
          type="button"
          onClick={openStatement}
          className="animate-fade-in mx-[16px] mt-6 flex w-[calc(100%-32px)] items-start gap-3.5 rounded-2xl bg-card px-4 py-4 text-left active:bg-card2"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
            <BellRing size={19} />
          </span>
          <span className="flex-1">
            <span className="block text-[16px]">Your statement closes in 3 days</span>
            <span className="mt-0.5 block text-[14px] text-muted">Check your card use before it closes.</span>
            <span className="mt-2 flex items-center gap-1.5 text-[15px] text-link">
              Review <ArrowRight size={17} />
            </span>
          </span>
        </button>
      )}

      {/* Chequing group */}
      <div className="mx-[16px] mt-6 overflow-hidden rounded-2xl bg-card">
        <div className="flex items-center justify-between px-4 pb-1 pt-4 text-[15.5px] text-muted">
          <span>Chequing</span>
          <span className="tabular-nums">{amt(state.chequingBalance)}</span>
        </div>
        <button type="button" onClick={() => push('chequing')} className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-card2">
          <AccountIcon />
          <span className="min-w-0 flex-1">
            <span className="block text-[16px]">{chequing.name}</span>
            {state.plan === 'Essentials' ? (
              <span className="mt-1.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-black px-3 py-1 text-[13px]">
                <ShieldCheck size={15} className="text-link" /> Unlock Neo Advance
              </span>
            ) : (
              <span className="block text-[13.5px] text-muted">{plans[state.plan].name} plan</span>
            )}
          </span>
          <span className="text-[16px] tabular-nums">{amt(state.chequingBalance)}</span>
          <ChevronRight size={18} className="text-faint" />
        </button>
      </div>

      {/* Credit group, once the card is open */}
      {state.card && (
        <div className="animate-fade-in mx-[16px] mt-2.5 overflow-hidden rounded-2xl bg-card">
          <div className="flex items-center justify-between px-4 pb-1 pt-4 text-[15.5px] text-muted">
            <span>Credit</span>
            <span className="tabular-nums">{amt(state.card.balance)}</span>
          </div>
          <button type="button" onClick={openStatement} className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-card2">
            <AccountIcon />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[16px]">{state.card.secured === false ? 'Neo Mastercard' : securedCard.name}</span>
              <span className="block text-[13.5px] text-muted">
                {amt(state.card.limit - state.card.balance)} available of {amt(state.card.limit)}
              </span>
            </span>
            <span className="text-[16px] tabular-nums">{amt(state.card.balance)}</span>
            <ChevronRight size={18} className="text-faint" />
          </button>
        </div>
      )}

      {/* Recent transactions */}
      <div className="mt-7 flex items-baseline justify-between px-[18px]">
        <h2 className="text-[18px] font-medium">Recent transactions</h2>
        <button type="button" onClick={() => push('chequing')} className="text-[15px] text-link">
          See all
        </button>
      </div>
      <ul className="mx-[16px] mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {chequingTxns(state)
          .slice(0, 4)
          .map((t) => (
            <TxnRow key={t.id} t={t} />
          ))}
      </ul>

      {/* Products */}
      <div className="mt-7 space-y-2.5 px-[16px]">
        {products.map((p) => (
          <button key={p.id} type="button" onClick={notInDemo} className="flex w-full items-stretch overflow-hidden rounded-2xl bg-card text-left active:bg-card2">
            <ProductArt kind={p.art} />
            <span className="flex flex-1 items-start gap-2 px-4 py-4">
              <span className="flex-1">
                <span className="block text-[16px]">{p.name}</span>
                <span className="mt-0.5 block text-[14px] leading-snug text-muted">{p.blurb}</span>
                {p.id === 'savings' && (
                  <span className="mt-2.5 inline-flex">
                    <CheckPill>Ready to open</CheckPill>
                  </span>
                )}
              </span>
              <ChevronRight size={20} className="mt-0.5 text-white" />
            </span>
          </button>
        ))}

        <button type="button" onClick={notInDemo} className="flex h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-card text-[16.5px] font-medium active:bg-card2">
          <Plus size={22} strokeWidth={2.2} /> Add account
        </button>
      </div>

      {/* Refer and earn */}
      <div className="mx-[16px] mt-7 flex overflow-hidden rounded-2xl bg-card">
        <div className="flex-1 px-4 py-5">
          <p className="text-[16px] font-medium">Refer and earn</p>
          <p className="mt-1.5 text-[14px] leading-snug text-muted">Earn up to $60* when you share Neo with friends.</p>
          <button type="button" onClick={notInDemo} className="mt-5 h-[34px] rounded-lg bg-white px-3.5 text-[14px] font-medium text-black">
            Refer friends
          </button>
        </div>
        {/* Abstract art in place of a photo */}
        <div aria-hidden className="relative w-[118px] shrink-0 overflow-hidden bg-[#1b2a4a]">
          <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/70" />
          <span className="absolute -bottom-8 left-2 h-24 w-24 rounded-full bg-[#5c9dff]/40" />
          <span className="absolute bottom-6 right-5 h-9 w-9 rounded-full bg-white/80" />
        </div>
      </div>

      {/* Add funds / Move funds, as in the real app */}
      {sheet && (
        <Sheet open onClose={() => setSheet(null)} title={SHEETS[sheet].title}>
          <ul className="divide-y divide-line/60 overflow-hidden rounded-2xl bg-card2">
            {SHEETS[sheet].rows.map(({ Icon, title, sub }) => (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => {
                    setSheet(null);
                    notInDemo();
                  }}
                  className="flex w-full items-center gap-3.5 px-4 py-4 text-left active:bg-line"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black">
                    <Icon size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[16px]">{title}</span>
                    <span className="block text-[13.5px] text-muted">{sub}</span>
                  </span>
                  <ChevronRight size={18} className="text-muted" />
                </button>
              </li>
            ))}
          </ul>
        </Sheet>
      )}
    </div>
  );
}

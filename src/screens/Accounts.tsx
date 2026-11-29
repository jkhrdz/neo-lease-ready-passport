import { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  BellRing,
  ChevronRight,
  DollarSign,
  Eye,
  EyeOff,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import type { SheetSpec } from '../state/sheets';
import { chequing, money, persona, plans, products, securedCard } from '../data/content';
import { chequingTxns } from '../state/demo';
import { ProductArt } from '../components/Art';
import { CheckPill } from './passport/Onboarding';
import { useOpenStatement } from './passport/Statement';
import { TxnRow } from '../components/TxnRow';

/** Shared top row on Accounts: rewards cash pill and profile button. */
export function TopRow() {
  const { push } = useDemo();
  return (
    <div className="flex items-center justify-between px-[18px] pt-1.5">
      <button type="button" onClick={() => push('rewardsBalance')} className="flex h-[38px] items-center gap-2 rounded-full bg-card py-1 pl-1 pr-3.5">
        <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-black">
          <Sparkles size={15} />
        </span>
        <span className="text-[16px] font-medium tabular-nums">$0.00</span>
      </button>
      <button type="button" onClick={() => push('profile')} aria-label="Profile" className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-card2">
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

/** Sheets that mirror the real app's Add funds and Move funds menus; each option starts a money flow. */
export const ADD_FUNDS: SheetSpec = {
  kind: 'list',
  title: 'Add funds',
  items: [
    { title: 'Linked bank account', sub: 'Up to $100,000 within 5 business days.', open: { kind: 'money', mode: 'add' } },
    { title: 'Request Interac e-Transfer', sub: 'Up to $3,000 within 30 minutes.', toast: 'Request sent. Share it with the person paying you.' },
  ],
};

export const MOVE_FUNDS: SheetSpec = {
  kind: 'list',
  title: 'Move funds',
  items: [
    { title: 'Withdraw', sub: 'Transfer funds to an external account.', open: { kind: 'money', mode: 'withdraw' } },
    {
      title: 'Move within Neo',
      sub: 'Add Neo accounts to transfer funds.',
      open: { kind: 'info', title: 'Move within Neo', body: 'Open a Neo Savings account to move money between your Neo accounts instantly.' },
    },
  ],
};

const PRODUCT_SHEETS: Record<string, SheetSpec> = {
  mastercard: {
    kind: 'info',
    title: 'Neo Mastercard',
    body: 'An unsecured credit card. With the Lease Ready Passport, students start with a secured card and move up as their history grows.',
    cta: { label: 'Got it', done: 'Saved for later' },
  },
  savings: {
    kind: 'info',
    title: 'Neo Savings',
    body: "Earn one of Canada's strongest savings rates, with no monthly fee and no minimum balance.",
    rows: [
      { label: 'Monthly fee', value: '$0' },
      { label: 'Minimum balance', value: '$0' },
    ],
    cta: { label: 'Open Neo Savings', done: 'Neo Savings application started' },
  },
};

const ADD_ACCOUNT: SheetSpec = {
  kind: 'list',
  title: 'Add account',
  items: [
    { title: 'Neo Savings', sub: 'Ready to open', open: PRODUCT_SHEETS.savings },
    { title: 'Neo Mastercard', sub: 'Unsecured credit card', open: PRODUCT_SHEETS.mastercard },
    { title: 'Neo Mortgage', sub: 'For your first home', open: { kind: 'info', title: 'Neo Mortgage', body: 'The end of the Passport path: a first home with Neo Mortgage. Not available for properties in Quebec.' } },
  ],
};
export function Accounts() {
  const { state, push } = useDemo();
  const { openSheet } = useDemo();
  const openStatement = useOpenStatement();
  const [hidden, setHidden] = useState(false);
  const amt = (n: number) => (hidden ? '••••' : money(n));

  const ACTIONS: { label: string; Icon: LucideIcon; primary?: boolean; onClick: () => void }[] = [
    { label: 'Pay', Icon: ArrowUp, primary: true, onClick: () => openSheet({ kind: 'money', mode: 'pay' }) },
    { label: 'Add funds', Icon: Plus, onClick: () => openSheet(ADD_FUNDS) },
    { label: 'Move funds', Icon: ArrowLeftRight, onClick: () => openSheet(MOVE_FUNDS) },
    { label: 'Send', Icon: Send, onClick: () => openSheet({ kind: 'money', mode: 'send' }) },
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
        <button type="button" onClick={() => push('chequing')} className="flex w-full items-start gap-3 px-4 py-3.5 text-left active:bg-card2">
          <AccountIcon />
          <span className="min-w-0 flex-1">
            {/* Name and balance share the top line; the pill sits underneath with the full width */}
            <span className="flex items-center justify-between gap-3 pt-2">
              <span className="truncate text-[16px]">{chequing.name}</span>
              <span className="shrink-0 text-[16px] tabular-nums">{amt(state.chequingBalance)}</span>
            </span>
            {state.plan === 'Essentials' ? (
              <span className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-black px-3 py-1 text-[13px]">
                <ShieldCheck size={15} className="shrink-0 text-link" />
                <span className="truncate">Unlock Neo Advance</span>
              </span>
            ) : (
              <span className="mt-0.5 block truncate text-[13.5px] text-muted">{plans[state.plan].name} plan</span>
            )}
          </span>
          <ChevronRight size={18} className="mt-2.5 shrink-0 text-faint" />
        </button>
      </div>

      {/* Credit group, once the card is open */}
      {state.card && (
        <div className="animate-fade-in mx-[16px] mt-2.5 overflow-hidden rounded-2xl bg-card">
          <div className="flex items-center justify-between px-4 pb-1 pt-4 text-[15.5px] text-muted">
            <span>Credit</span>
            <span className="tabular-nums">{amt(state.card.balance)}</span>
          </div>
          <button type="button" onClick={openStatement} className="flex w-full items-start gap-3 px-4 py-3.5 text-left active:bg-card2">
            <AccountIcon />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-3 pt-2">
                <span className="truncate text-[16px]">{state.card.secured === false ? 'Neo Mastercard' : securedCard.name}</span>
                <span className="shrink-0 text-[16px] tabular-nums">{amt(state.card.balance)}</span>
              </span>
              <span className="mt-0.5 block truncate text-[13.5px] text-muted">
                {amt(state.card.limit - state.card.balance)} available of {amt(state.card.limit)}
              </span>
            </span>
            <ChevronRight size={18} className="mt-2.5 shrink-0 text-faint" />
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
          <button key={p.id} type="button" onClick={() => openSheet(PRODUCT_SHEETS[p.id])} className="flex w-full items-stretch overflow-hidden rounded-2xl bg-card text-left active:bg-card2">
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

        <button type="button" onClick={() => openSheet(ADD_ACCOUNT)} className="flex h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-card text-[16.5px] font-medium active:bg-card2">
          <Plus size={22} strokeWidth={2.2} /> Add account
        </button>
      </div>

      {/* Refer and earn */}
      <div className="mx-[16px] mt-7 flex overflow-hidden rounded-2xl bg-card">
        <div className="flex-1 px-4 py-5">
          <p className="text-[16px] font-medium">Refer and earn</p>
          <p className="mt-1.5 text-[14px] leading-snug text-muted">Earn up to $60* when you share Neo with friends.</p>
          <button type="button" onClick={() => push('refer')} className="mt-5 h-[34px] rounded-lg bg-white px-3.5 text-[14px] font-medium text-black">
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

    </div>
  );
}

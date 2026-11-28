import { ArrowLeftRight, ArrowUp, BellRing, ChevronRight, Plus, Search, Send, Sparkles, User } from 'lucide-react';
import { useDemo, useNotInDemo } from '../state/DemoContext';
import { chequing, money, persona, plans, products, securedCard } from '../data/content';
import { chequingTxns } from '../state/demo';
import { MiniCard, ProductArt } from '../components/Art';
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

const ACTIONS = [
  { label: 'Pay', Icon: ArrowUp, primary: true },
  { label: 'Add funds', Icon: Plus },
  { label: 'Move funds', Icon: ArrowLeftRight },
  { label: 'Send', Icon: Send },
];

export function Accounts() {
  const { state, push } = useDemo();
  const notInDemo = useNotInDemo();
  const openStatement = useOpenStatement();

  return (
    <div className="pb-4">
      <TopRow />

      <div className="px-[16px] pt-6">
        <h1 className="text-[24px] font-semibold text-[#e2e2e2]">Welcome, {persona.firstName}</h1>
        <p className="mt-1 text-[15.5px]">Glad you&rsquo;re here. Let&rsquo;s find your next move.</p>
      </div>

      {/* Statement-day notification, until the first statement is reported */}
      {state.card && !state.stamps.includes(4) && (
        <button
          type="button"
          onClick={openStatement}
          className="animate-fade-in mx-[16px] mt-5 flex w-[calc(100%-32px)] items-center gap-3 rounded-2xl border border-now/50 bg-now/10 px-4 py-3.5 text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-now/20 text-now">
            <BellRing size={20} />
          </span>
          <span className="flex-1">
            <span className="block text-[15px] font-medium">Your statement closes in 3 days</span>
            <span className="block text-[13.5px] text-muted">Check your card use before it closes</span>
          </span>
          <ChevronRight size={20} className="text-muted" />
        </button>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-4 gap-2.5 px-[16px] pt-7">
        {ACTIONS.map(({ label, Icon, primary }) => (
          <button key={label} type="button" onClick={notInDemo} className="flex flex-col items-center gap-2">
            <span
              className={`flex h-[60px] w-full items-center justify-center rounded-2xl ${primary ? 'bg-white text-black' : 'bg-card2 text-white'}`}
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

      {/* Your account */}
      <button
        type="button"
        onClick={() => push('chequing')}
        className="mx-[16px] mt-7 flex w-[calc(100%-32px)] items-stretch overflow-hidden rounded-2xl bg-card text-left active:bg-card2"
      >
        <ProductArt kind="chequing" />
        <span className="flex flex-1 items-center gap-2 px-4 py-4">
          <span className="flex-1">
            <span className="block text-[16px]">{chequing.name}</span>
            <span className="block text-[13.5px] text-muted">{plans[state.plan].name} plan</span>
          </span>
          <span className="text-[17px] font-medium tabular-nums">{money(state.chequingBalance)}</span>
          <ChevronRight size={20} className="text-muted" />
        </span>
      </button>

      {/* Secured card, once opened from the Passport */}
      {state.card && (
        <button
          type="button"
          onClick={openStatement}
          className="animate-fade-in mx-[16px] mt-2.5 flex w-[calc(100%-32px)] items-stretch overflow-hidden rounded-2xl bg-card text-left active:bg-card2"
        >
          <span className="flex w-[78px] shrink-0 items-center justify-center bg-[#3a3a3a]">
            <MiniCard tone="dark" />
          </span>
          <span className="flex flex-1 items-center gap-2 px-4 py-4">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[16px]">{state.card.secured === false ? 'Neo Mastercard' : securedCard.name}</span>
              <span className="block text-[13.5px] text-muted">
                {money(state.card.limit - state.card.balance)} available of {money(state.card.limit)}
              </span>
            </span>
            <span className="text-[17px] font-medium tabular-nums">{money(state.card.balance)}</span>
            <ChevronRight size={20} className="text-muted" />
          </span>
        </button>
      )}

      {/* Recent transactions */}
      <div className="mt-7 flex items-baseline justify-between px-[18px]">
        <h2 className="text-[18px] font-medium">Recent transactions</h2>
        <button type="button" onClick={() => push('chequing')} className="text-[15px] text-link">
          See all
        </button>
      </div>
      <ul className="mx-[16px] mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {chequingTxns(state).slice(0, 4).map((t) => (
          <TxnRow key={t.id} t={t} />
        ))}
      </ul>

      {/* Products */}
      <div className="mt-7 space-y-2.5 px-[16px]">
        {products.map((p) => (
          <button key={p.id} type="button" onClick={notInDemo} className="flex w-full items-stretch overflow-hidden rounded-2xl bg-card text-left">
            <ProductArt kind={p.art} />
            <span className="flex flex-1 items-start gap-2 px-4 py-4">
              <span className="flex-1">
                <span className="block text-[16px]">{p.name}</span>
                <span className="mt-0.5 block text-[14px] leading-snug text-muted">{p.blurb}</span>
              </span>
              <ChevronRight size={20} className="mt-0.5 text-white" />
            </span>
          </button>
        ))}

        <button type="button" onClick={notInDemo} className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-card text-[16px] font-medium">
          <Search size={20} strokeWidth={2.4} /> View all products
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
    </div>
  );
}

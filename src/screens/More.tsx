import { useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Gauge,
  Gift,
  IdCard,
  Link2,
  Megaphone,
  Repeat,
  Shield,
  Sparkles,
  Star,
  User,
  UserRound,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { persona, plans, type PlanId } from '../data/content';
import type { SheetSpec } from '../state/sheets';

/* ---------- Shared pieces ---------- */

function Header({ title, right }: { title?: string; right?: React.ReactNode }) {
  const { pop } = useDemo();
  return (
    <div className="flex items-center justify-between px-4 pt-2">
      <button type="button" onClick={pop} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-xl bg-card2">
        <X size={22} />
      </button>
      {title && <h1 className="text-[18px] font-semibold">{title}</h1>}
      <span className="flex h-11 w-11 items-center justify-center">{right}</span>
    </div>
  );
}

type Row = { Icon: LucideIcon; label: string; badge?: string; open?: SheetSpec; screen?: 'memberships' | 'refer' | 'rewardsBalance' };

function RowList({ title, rows }: { title: string; rows: Row[] }) {
  const { openSheet, push } = useDemo();
  return (
    <section className="mt-7">
      <h2 className="px-5 text-[14.5px] text-muted">{title}</h2>
      <ul className="mx-4 mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl bg-card">
        {rows.map((r) => (
          <li key={r.label}>
            <button
              type="button"
              onClick={() => (r.screen ? push(r.screen) : r.open && openSheet(r.open))}
              className="flex w-full items-center gap-4 px-4 py-4 text-left active:bg-card2"
            >
              <r.Icon size={21} />
              <span className="flex-1 text-[16px]">{r.label}</span>
              {r.badge && <span className="rounded-md bg-accent px-2 py-0.5 text-[12.5px] font-semibold text-white">{r.badge}</span>}
              <ChevronRight size={18} className="text-muted" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Profile ---------- */

export function Profile() {
  const { state, push, openSheet } = useDemo();
  const plan = plans[state.plan].name;

  return (
    <div className="pb-6">
      <Header
        title="Profile"
        right={
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => openSheet({ kind: 'info', title: 'Notifications', body: 'You are all caught up. New alerts, like statement reminders, show up here.' })}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-card2"
          >
            <Bell size={20} />
          </button>
        }
      />

      <div className="mx-4 mt-5 overflow-hidden rounded-2xl bg-card p-3">
        <div className="h-[118px] rounded-xl bg-[#141414] p-3">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white px-2.5 py-1 text-[14px]">
            <Star size={15} /> {plan}
          </span>
        </div>
        <div className="px-2 pb-2 pt-4">
          <p className="text-[20px] font-semibold">{persona.fullName}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-[14px] text-muted">
            <UserRound size={15} /> {plan} Neo Member
          </p>
          <button type="button" onClick={() => push('memberships')} className="mt-4 h-[46px] w-full rounded-xl bg-black text-[15.5px] font-medium">
            Manage membership
          </button>
        </div>
      </div>

      <button type="button" onClick={() => push('memberships')} className="mx-4 mt-2.5 flex w-[calc(100%-32px)] items-center gap-4 rounded-2xl bg-card px-4 py-4 text-left">
        <Star size={21} />
        <span className="flex-1 text-[16px]">See all memberships</span>
        <ChevronRight size={18} className="text-muted" />
      </button>

      <RowList
        title="Profile"
        rows={[
          {
            Icon: User,
            label: 'Personal details',
            open: {
              kind: 'info',
              title: 'Personal details',
              rows: [
                { label: 'Name', value: persona.fullName },
                { label: 'School email', value: persona.schoolEmail },
                { label: 'Phone', value: '(519) 555-0142' },
              ],
            },
          },
          {
            Icon: Shield,
            label: 'Security',
            open: {
              kind: 'info',
              title: 'Security',
              rows: [
                { label: 'Face ID', value: 'On' },
                { label: 'Two-step verification', value: 'On' },
                { label: 'Password', value: 'Changed Oct 2026' },
              ],
            },
          },
          { Icon: IdCard, label: 'Member ID', open: { kind: 'info', title: 'Member ID', rows: [{ label: 'Member ID', value: 'NEO-4821-JK' }] } },
        ]}
      />

      <RowList
        title="Rewards"
        rows={[
          { Icon: Megaphone, label: 'Promotions', open: { kind: 'info', title: 'Promotions', body: 'No active promotions right now. New offers will show up here.' } },
          { Icon: Gift, label: 'Refer friends and earn', screen: 'refer' },
          { Icon: Gift, label: 'Earn as an ambassador', open: { kind: 'info', title: 'Earn as an ambassador', body: 'Campus ambassadors share Neo with their school community and earn for every friend who joins.' } },
        ]}
      />

      <RowList
        title="Payments & deposits"
        rows={[
          { Icon: Link2, label: 'Linked accounts', open: { kind: 'info', title: 'Linked accounts', rows: [{ label: 'Bank account', value: '•••• 0193' }] } },
          {
            Icon: Gauge,
            label: 'Transaction limits',
            badge: 'New',
            open: {
              kind: 'info',
              title: 'Interac e-Transfer limits',
              body: 'Your limit today is based on whichever limit has the lowest amount remaining.',
              rows: [
                { label: '24-hour limit', value: '$10,000' },
                { label: '7-day limit', value: '$10,000' },
                { label: '30-day limit', value: '$30,000' },
              ],
            },
          },
          { Icon: Wallet, label: 'Interac Autodeposit', open: { kind: 'info', title: 'Interac Autodeposit', rows: [{ label: 'Autodeposit', value: persona.schoolEmail }] } },
        ]}
      />
    </div>
  );
}

/* ---------- Memberships ---------- */

const MEMBERSHIPS: { id: PlanId; blurb: string; price: string; regular?: string; perks: string[] }[] = [
  {
    id: 'Essentials',
    blurb: 'Everyday banking with no monthly fee.',
    price: 'Free',
    perks: ['Neo Chequing, no monthly fee', 'From Jan 1, 2027: $1 per e-Transfer, $4.99 per NSF'],
  },
  {
    id: 'StudentStart',
    blurb: 'Start building credit from day one.',
    price: '$0 with your school email',
    regular: 'Regularly $0 with payroll, or $4.99/mo',
    perks: ['TransUnion score monitoring and Credit Builder', 'Advance up to $100 at 0% interest', 'Free e-Transfers, no NSF fees'],
  },
  {
    id: 'StudentBuild',
    blurb: 'Build your credit history with a secured card.',
    price: '$0 while enrolled',
    regular: 'Regularly $9.99/mo',
    perks: ['Secured card from a $50 deposit, reported to Equifax and TransUnion', 'Advance up to $300 at 0% interest', 'Higher potential limits than Start'],
  },
  {
    id: 'Grow',
    blurb: "Neo's highest limits and perks.",
    price: '$14.99/mo',
    perks: ['Highest potential credit limits', 'Advance up to $500 at 0% interest', 'Foreign transaction fees reimbursed, priority phone support'],
  },
];

export function Memberships() {
  const { state, openSheet } = useDemo();
  return (
    <div className="pb-6">
      <Header />
      <h1 className="px-5 pt-4 text-[28px] font-semibold tracking-tight">Memberships</h1>
      <p className="px-5 pt-1 text-[15px] text-muted">Student pricing comes with the Lease Ready Passport.</p>

      <div className="mt-5 space-y-3 px-4">
        {MEMBERSHIPS.map((m) => {
          const current = m.id === state.plan;
          return (
            <div key={m.id} className="rounded-2xl bg-card px-5 py-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[24px] font-semibold tracking-tight">{plans[m.id].name}</h2>
                {current && (
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-black px-2.5 py-1 text-[12.5px]">
                    <Check size={13} strokeWidth={2.8} className="text-pos" /> Your plan
                  </span>
                )}
              </div>
              <p className="mt-1 text-[14.5px] text-muted">{m.blurb}</p>
              <p className="mt-3 text-[16px] font-semibold">{m.price}</p>
              {m.regular && <p className="text-[13px] text-faint">{m.regular}</p>}
              <ul className="mt-3 space-y-2.5 border-t border-line pt-3">
                {m.perks.map((p) => (
                  <li key={p} className="flex gap-3 text-[14.5px] leading-snug">
                    <Check size={18} className="mt-px shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              {!current && (
                <button
                  type="button"
                  onClick={() =>
                    openSheet({
                      kind: 'info',
                      title: `Explore ${plans[m.id].name}`,
                      body: `${m.blurb} ${m.price}.`,
                      cta: { label: 'Got it', done: `${plans[m.id].name} saved to your plan options` },
                    })
                  }
                  className="mt-4 h-[48px] w-full rounded-xl bg-card2 text-[15.5px] font-medium"
                >
                  Explore {plans[m.id].name}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Rewards balance ---------- */

export function RewardsBalance() {
  const { openSheet } = useDemo();
  return (
    <div className="pb-6">
      <div className="bg-panel pb-6">
        <Header
          right={
            <button
              type="button"
              aria-label="Help"
              onClick={() => openSheet({ kind: 'info', title: 'About rewards', body: 'Rewards you earn with a Neo Mastercard show up here, ready to cash out.' })}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black"
            >
              <CircleHelp size={20} />
            </button>
          }
        />
        <div className="px-5 pt-5">
          <p className="text-[34px] font-bold leading-none tracking-tight">neo</p>
          <p className="mt-5 text-[15px] text-muted">Rewards balance</p>
          <p className="mt-1 flex items-center gap-2 text-[38px] font-semibold tracking-tight">
            <Sparkles size={26} /> $0.00
          </p>
          <div className="mt-4 space-y-2 text-[15.5px]">
            <div className="flex justify-between">
              <span>Available balance</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between">
              <span>Lifetime earned</span>
              <span className="text-pos">$0.00</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openSheet({ kind: 'info', title: 'Cash out', body: 'There is nothing to cash out yet. Your balance will appear here once you earn rewards.' })}
            className="mt-5 h-[48px] w-full rounded-xl bg-[#e8e8ea] text-[15.5px] font-medium text-black"
          >
            Cash out
          </button>
        </div>
      </div>

      <div className="mx-4 -mt-1 rounded-2xl bg-card px-4 py-4">
        <p className="flex items-center gap-2 text-[16px]">
          <Sparkles size={17} /> Monthly summary <span className="text-[14px] text-muted">November 2026</span>
        </p>
        <div className="mt-3 grid grid-cols-3 text-center">
          {[
            ['$0.00', 'Total'],
            ['--- %', 'Overall'],
            ['--- %', 'Partner avg.'],
          ].map(([v, l]) => (
            <span key={l}>
              <span className="block text-[17px] font-semibold">{v}</span>
              <span className="block text-[13px] text-muted">{l}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center px-8 pt-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line">
          <Sparkles size={20} />
        </span>
        <p className="mt-3 text-[16px] font-medium">No reward history</p>
        <p className="mt-1 text-[14.5px] text-muted">Rewards you earn will show up here.</p>
      </div>
    </div>
  );
}

/* ---------- Refer and earn ---------- */

export function Refer() {
  const { showToast } = useDemo();
  const [open, setOpen] = useState<number | null>(0);

  const offers = [
    { amount: '$50', when: 'When a friend gets an eligible Neo credit card.', you: '$50', friend: '$25' },
    { amount: '$10', when: 'When a friend opens a Neo Chequing account and deposits $50.00.', you: '$10', friend: '$10' },
  ];

  const share = async () => {
    try {
      await navigator.clipboard.writeText('https://neo.example/refer/jordan');
    } catch {
      /* clipboard blocked: still confirm */
    }
    showToast('Referral link copied');
  };

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 pb-4">
        <Header />
        <div className="flex items-start justify-between px-5 pt-5">
          <div>
            <h1 className="text-[28px] font-semibold tracking-tight">Refer and earn</h1>
            <p className="mt-1 text-[15px] text-muted">Every time a friend opens a Neo product.</p>
          </div>
          {/* Simple original art */}
          <span aria-hidden className="relative mt-1 h-16 w-16 shrink-0">
            <span className="absolute bottom-0 right-0 h-11 w-12 rounded-md bg-done" />
            <span className="absolute right-3 top-0 h-5 w-5 rounded-full bg-white" />
            <Sparkles size={22} className="absolute left-0 top-1 text-done" />
          </span>
        </div>

        <div className="mt-6 space-y-3 px-4">
          {offers.map((o, i) => {
            const isOpen = open === i;
            return (
              <div key={o.amount} className="overflow-hidden rounded-2xl bg-card">
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-start gap-4 px-4 py-4 text-left">
                  <span className="shrink-0">
                    <span className="block text-[13px] font-semibold">EARN</span>
                    <span className="block text-[26px] font-semibold leading-tight text-done">{o.amount}</span>
                  </span>
                  <span className="flex-1 pt-0.5 text-[15px] leading-snug">{o.when}</span>
                  <ChevronDown size={20} className={`mt-1 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="animate-fade-in border-t border-line px-4 py-4">
                    <p className="flex items-center gap-3 text-[15px]">
                      <Sparkles size={17} /> You get {o.you}
                    </p>
                    <p className="mt-2.5 flex items-center gap-3 text-[15px]">
                      <Sparkles size={17} /> Your friend gets {o.friend}
                    </p>
                    <p className="mt-4 text-[15px] font-medium">How it works</p>
                    <ul className="mt-2.5 space-y-3 text-[14px] leading-snug">
                      <li className="flex gap-3">
                        <Link2 size={18} className="shrink-0" /> <span><span className="block text-[15px]">Share</span><span className="text-muted">Send your referral link to your friends.</span></span>
                      </li>
                      <li className="flex gap-3">
                        <Sparkles size={18} className="shrink-0" /> <span><span className="block text-[15px]">Earn</span><span className="text-muted">You and your friend each get a bonus when they open an eligible Neo product.</span></span>
                      </li>
                      <li className="flex gap-3">
                        <Repeat size={18} className="shrink-0" /> <span><span className="block text-[15px]">Repeat</span><span className="text-muted">Keep earning by referring more friends.</span></span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="sticky bottom-0 bg-gradient-to-t from-bg from-70% to-transparent px-5 pb-3 pt-6">
        <button type="button" onClick={share} className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black">
          Share
        </button>
      </div>
    </div>
  );
}

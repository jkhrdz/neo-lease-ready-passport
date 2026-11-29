import { ArrowLeft, BadgeCheck, Bell, Check, Clock, Flame, House, Info, ScrollText } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { cash, essentialsFees, money, persona, plans, rentSplit } from '../data/content';

type Status = 'Paid' | 'Pending' | 'Due';

const STATUS_STYLE: Record<Status, string> = {
  Paid: 'bg-black text-white',
  Pending: 'bg-accent text-white rounded-md',
  Due: 'bg-card2 text-muted',
};

/** Split rent with roommates and keep a record of who paid what and when. */
export function RentSplit() {
  const { state, dispatch, pop, showToast } = useDemo();
  const { share, total } = rentSplit;
  const youPaid = state.rentPaid;
  const enough = state.chequingBalance >= share;
  const freeTransfers = state.plan !== 'Essentials';

  const people = [
    { id: 'me', name: `${persona.firstName} (you)`, initials: 'JK', color: '#ffffff', status: (youPaid ? 'Paid' : 'Due') as Status, when: youPaid ? 'Paid today' : `Due ${rentSplit.due}` },
    ...rentSplit.roommates,
  ];
  const collected = people.filter((p) => p.status === 'Paid').length * share;
  const history = youPaid ? [{ id: 'me', text: `You paid ${cash(share)}`, date: 'Today' }, ...rentSplit.history] : rentSplit.history;

  const pay = () => {
    dispatch({ type: 'payRentShare' });
    showToast('Your share is paid and recorded');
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
          <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight">Rent split</h1>
          <p className="mt-1 flex items-center gap-1.5 text-[15px] text-muted">
            <House size={15} /> {rentSplit.house} · {rentSplit.month} rent
          </p>

          {/* Summary */}
          <div className="mt-5 rounded-3xl bg-card px-5 py-5">
            <div className="flex items-end justify-between">
              <span>
                <span className="block text-[13px] text-muted">Collected</span>
                <span className="block text-[32px] font-semibold leading-none tracking-tight tabular-nums">{cash(collected)}</span>
                <span className="mt-1 block text-[14px] text-muted">
                  of {cash(total)} · {cash(share)} each
                </span>
              </span>
              <span className="flex items-center gap-1 text-[13px] text-muted">
                <Clock size={14} /> Due {rentSplit.due}
              </span>
            </div>
            <div className="mt-4 flex gap-1">
              {people.map((p) => (
                <span
                  key={p.id}
                  className={`h-[8px] flex-1 rounded-full transition-colors ${
                    p.status === 'Paid' ? 'bg-done' : p.status === 'Pending' ? 'bg-now' : 'bg-card2'
                  }`}
                />
              ))}
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[14px] text-done">
              <Flame size={15} /> House streak: {rentSplit.houseStreak} months paid on time
            </p>
          </div>

          {/* Roommates */}
          <h2 className="mt-7 text-[18px] font-medium">Roommates</h2>
          <ul className="mt-2.5 divide-y divide-line/60 rounded-2xl bg-card">
            {people.map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-4 py-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold"
                  style={{ background: p.color, color: p.id === 'me' ? '#000' : '#fff' }}
                >
                  {p.initials}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-medium">{p.name}</span>
                  <span className="block text-[13px] text-muted">
                    {cash(share)} · {p.when}
                  </span>
                </span>
                {p.status === 'Due' && p.id !== 'me' ? (
                  <button
                    type="button"
                    onClick={() => showToast(`Reminder sent to ${p.name}`)}
                    className="flex h-9 items-center gap-1.5 rounded-full bg-card2 px-3 text-[13px] font-medium hover:bg-line"
                  >
                    <Bell size={14} /> Remind
                  </button>
                ) : (
                  <span key={p.status} className={`animate-fade-in rounded-full px-2.5 py-1 text-[12px] font-semibold ${STATUS_STYLE[p.status]}`}>
                    {p.status === 'Paid' && <Check size={12} strokeWidth={3} className="mr-1 inline" />}
                    {p.status}
                  </span>
                )}
              </li>
            ))}
          </ul>

          {/* History */}
          <h2 className="mt-7 flex items-center gap-2 text-[18px] font-medium">
            <ScrollText size={18} /> Payment record
          </h2>
          <ul className="mt-2.5 divide-y divide-line/60 rounded-2xl bg-card">
            {history.map((h) => (
              <li key={h.id} className="flex items-center justify-between px-4 py-3 text-[14.5px]">
                <span>{h.text}</span>
                <span className="text-[13px] text-faint">{h.date}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex gap-3 rounded-2xl border border-line px-4 py-3.5">
            <Info size={18} className="mt-0.5 shrink-0 text-muted" />
            <p className="text-[13.5px] leading-snug text-muted">
              Every payment is recorded with its date, so a late roommate does not fall on whoever&rsquo;s name is on the lease.
            </p>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 bg-gradient-to-t from-bg from-70% to-transparent px-5 pb-3 pt-6">
        {youPaid ? (
          <div className="flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-done text-[16px] font-medium text-white">
            <BadgeCheck size={18} /> Your share is paid
          </div>
        ) : (
          <button
            type="button"
            disabled={!enough}
            onClick={pay}
            className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black transition-opacity disabled:opacity-35"
          >
            Pay my share, {cash(share)}
          </button>
        )}
        <p className="mt-2 text-center text-[12.5px] text-faint">
          {!youPaid && !enough
            ? `Not enough in Neo Chequing (${money(state.chequingBalance)}). Add funds to pay.`
            : freeTransfers
              ? `No e-Transfer fee on ${plans[state.plan].name}`
              : `$${essentialsFees.eTransfer} e-Transfer fee on ${plans.Essentials.name} from ${essentialsFees.startDate}`}
        </p>
      </div>
    </div>
  );
}

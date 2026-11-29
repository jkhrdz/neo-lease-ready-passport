import { BookOpen, Bus, Briefcase, Pizza, Send, ShoppingCart, Smartphone, type LucideIcon } from 'lucide-react';
import { money, type Txn } from '../data/content';
import { useDemo } from '../state/DemoContext';

const ICONS: Record<Txn['kind'], { Icon: LucideIcon; bg: string; fg: string }> = {
  pay: { Icon: Briefcase, bg: '#16382c', fg: '#4fd1a1' },
  grocery: { Icon: ShoppingCart, bg: '#2e3412', fg: '#b5d334' },
  transfer: { Icon: Send, bg: '#14294d', fg: '#7fb0ff' },
  books: { Icon: BookOpen, bg: '#3a2a12', fg: '#f2b551' },
  phone: { Icon: Smartphone, bg: '#2c1f44', fg: '#b994ff' },
  food: { Icon: Pizza, bg: '#40201a', fg: '#ff8a6b' },
  transit: { Icon: Bus, bg: '#3d3410', fg: '#f5d04a' },
};

/** A transaction row. Looks and feels tappable; detail screens are not part of the demo. */
export function TxnRow({ t }: { t: Txn }) {
  const { openSheet } = useDemo();
  const { Icon, bg, fg } = ICONS[t.kind];
  return (
    <li>
      <button
        type="button"
        onClick={() => openSheet({ kind: 'txn', txn: t })}
        className="flex min-h-[60px] w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-card2 active:bg-card2"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: bg, color: fg }}>
          <Icon size={19} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px]">{t.name}</span>
          <span className="block text-[13px] text-faint">{t.date}</span>
        </span>
        <span className={`text-[15px] tabular-nums ${t.amount > 0 ? 'text-pos' : ''}`}>{money(t.amount, { sign: t.amount > 0 })}</span>
      </button>
    </li>
  );
}

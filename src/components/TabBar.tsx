import { ArrowDownUp, ChartNoAxesColumn, DollarSign, Sparkles, Stamp } from 'lucide-react';
import type { ReactNode } from 'react';
import { useDemo } from '../state/DemoContext';
import { tabOrder, type Tab } from '../state/demo';
import { useFrame } from './PhoneFrame';

/** Accounts icon in the real app is a solid disc with a cut-out dollar sign. */
function DollarDisc({ active }: { active: boolean }) {
  return (
    <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-current">
      <DollarSign size={15} strokeWidth={active ? 3 : 2.6} className="text-bar" />
    </span>
  );
}

const TABS: Record<Tab, { label: string; icon: (active: boolean) => ReactNode }> = {
  accounts: { label: 'Accounts', icon: (a) => <DollarDisc active={a} /> },
  insights: { label: 'Insights', icon: (a) => <ChartNoAxesColumn size={23} strokeWidth={a ? 2.8 : 2.4} /> },
  passport: { label: 'Passport', icon: (a) => <Stamp size={22} strokeWidth={a ? 2.4 : 2} /> },
  rewards: { label: 'Rewards', icon: (a) => <Sparkles size={22} strokeWidth={a ? 2.2 : 1.9} /> },
  payments: { label: 'Payments', icon: (a) => <ArrowDownUp size={22} strokeWidth={a ? 2.6 : 2.2} /> },
};

export function TabBar() {
  const { state, dispatch } = useDemo();
  const { device } = useFrame();
  const order = tabOrder(state.isStudent);

  return (
    <nav
      aria-label="Main"
      className="relative z-20 shrink-0 border-t border-line bg-bar"
      style={{ paddingBottom: device ? 'max(env(safe-area-inset-bottom), 8px)' : 24 }}
    >
      <ul className="flex pt-2">
        {order.map((id) => {
          const { label, icon } = TABS[id];
          const active = state.tab === id;

          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => dispatch({ type: 'setTab', tab: id })}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[50px] w-full flex-col items-center justify-center gap-[5px] text-[12px] transition-colors ${
                  active ? 'text-fg' : 'text-faint hover:text-muted'
                }`}
              >
                <span className="flex h-[24px] items-center justify-center">{icon(active)}</span>
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

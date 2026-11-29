import { ArrowRight, BadgeCheck, CalendarClock, Check, Gift, House, Lightbulb, Lock, Route, Wallet } from 'lucide-react';
import { Sheet } from '../../components/Sheet';
import { celebrationDefs, stampDefs, timelineTicks } from '../../data/content';

export type MilestoneRef = { kind: 'tick'; index: number } | { kind: 'stamp'; id: number };
export type MilestoneStatus = 'done' | 'here' | 'now' | 'locked' | 'goal';

const STATUS: Record<MilestoneStatus, { label: string; pill: string; icon: string }> = {
  done: { label: 'Done', pill: 'bg-black text-white', icon: 'bg-done text-white' },
  here: { label: 'You are here', pill: 'bg-black text-white', icon: 'bg-done text-white' },
  now: { label: 'Now', pill: 'bg-accent text-white rounded-md', icon: 'bg-accent text-white' },
  locked: { label: 'Locked', pill: 'bg-card2 text-faint', icon: 'bg-card2 text-faint' },
  goal: { label: 'The goal', pill: 'bg-white text-black', icon: 'bg-white text-black' },
};

/** Expanded view of a path step or a stamp. */
export function MilestoneSheet({
  item,
  status,
  onClose,
  action,
}: {
  item: MilestoneRef | null;
  status: MilestoneStatus;
  onClose: () => void;
  action?: { label: string; run: () => void } | null;
}) {
  if (!item) return null;

  const content =
    item.kind === 'tick'
      ? (() => {
          const t = timelineTicks[item.index];
          return {
            title: t.label,
            when: t.when,
            what: t.what,
            unlock: t.unlock,
            plan: t.plan,
            how: t.how,
            why: null as string | null,
            final: item.index === timelineTicks.length - 1,
          };
        })()
      : (() => {
          const s = stampDefs.find((d) => d.id === item.id)!;
          return {
            title: s.title,
            when: `Stamp ${stampDefs.indexOf(s) + 1} of ${stampDefs.length}`,
            what: celebrationDefs[s.id].body,
            unlock: celebrationDefs[s.id].unlock ?? null,
            plan: null as string | null,
            how: s.how,
            why: s.why,
            final: false,
          };
        })();

  const st = STATUS[status];
  const done = status === 'done' || status === 'here';

  return (
    <Sheet open onClose={onClose} title={content.title}>
      {/* Status and timing */}
      <div className="-mt-1 flex items-center gap-2.5">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full ${st.icon}`}>
          {content.final ? <House size={17} /> : done ? <Check size={17} strokeWidth={3} /> : status === 'now' ? <ArrowRight size={17} /> : <Lock size={15} />}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${st.pill}`}>{st.label}</span>
        <span className="flex items-center gap-1.5 text-[13.5px] text-muted">
          <CalendarClock size={14} /> {content.when}
        </span>
      </div>

      <p className="mt-4 text-[15.5px] leading-snug">{content.what}</p>

      {content.unlock && (
        <div className="mt-4 flex items-start gap-3 rounded-2xl bg-card2 px-4 py-3.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-white">
            <Gift size={18} />
          </span>
          <span>
            <span className="block text-[13px] text-muted">{done ? 'Unlocked' : 'Unlocks'}</span>
            <span className="block text-[15.5px] font-semibold">{content.unlock.name}</span>
            <span className="mt-0.5 block text-[13.5px] leading-snug text-muted">{content.unlock.terms}</span>
          </span>
        </div>
      )}

      <ul className="mt-3 space-y-3 rounded-2xl border border-line px-4 py-3.5 text-[14.5px] leading-snug">
        {content.plan && (
          <li className="flex gap-3">
            <Wallet size={17} className="mt-0.5 shrink-0 text-muted" />
            <span>
              <span className="block text-[13px] text-muted">Plan</span>
              {content.plan}
            </span>
          </li>
        )}
        <li className="flex gap-3">
          {done ? <BadgeCheck size={17} className="mt-0.5 shrink-0 text-done" /> : <Route size={17} className="mt-0.5 shrink-0 text-muted" />}
          <span>
            <span className="block text-[13px] text-muted">{done ? 'How you got here' : 'How to get there'}</span>
            {content.how}
          </span>
        </li>
        {content.why && (
          <li className="flex gap-3">
            <Lightbulb size={17} className="mt-0.5 shrink-0 text-accent-soft" />
            <span>
              <span className="block text-[13px] text-muted">Why it matters</span>
              {content.why}
            </span>
          </li>
        )}
      </ul>

      {action && status === 'now' && (
        <button
          type="button"
          onClick={() => {
            onClose();
            action.run();
          }}
          className="mt-4 flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-white text-[16px] font-medium text-black"
        >
          {action.label} <ArrowRight size={18} />
        </button>
      )}
    </Sheet>
  );
}

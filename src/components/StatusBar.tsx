import { BatteryFull, Signal, Wifi } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { useLongPress } from '../hooks/useLongPress';

/** Fake iOS status bar, desktop frame only. Long-press opens demo controls. */
export function StatusBar({ tone = 'bg' }: { tone?: 'bg' | 'panel' }) {
  const { setDemoOpen } = useDemo();
  const press = useLongPress(() => setDemoOpen(true));

  return (
    <div
      {...press}
      className={`flex h-[54px] shrink-0 select-none items-center justify-between px-8 pt-1 text-fg transition-colors ${
        tone === 'panel' ? 'bg-panel' : 'bg-bg'
      }`}
    >
      <span className="w-[54px] text-center text-[16px] font-semibold tracking-tight">9:41</span>
      <span className="flex items-center gap-[5px]">
        <Signal size={17} strokeWidth={2.6} />
        <Wifi size={17} strokeWidth={2.6} />
        <BatteryFull size={24} strokeWidth={1.8} />
      </span>
    </div>
  );
}

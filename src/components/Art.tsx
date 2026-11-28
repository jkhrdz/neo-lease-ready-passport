import { House, PiggyBank } from 'lucide-react';

/** Generic card art: plain sans "neo" text, no logos or network marks. */
export function MiniCard({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const dark = tone === 'dark';
  return (
    <span
      className={`flex h-[54px] w-[36px] flex-col justify-between rounded-[5px] px-[5px] py-[6px] shadow-md ${
        dark ? 'bg-[#111] text-[#6b6b6b] ring-1 ring-white/10' : 'bg-[#e9e9ea] text-[#9a9a9a]'
      } ${className}`}
    >
      <span className="text-[8px] font-semibold leading-none tracking-tight">neo</span>
      <span className={`h-[5px] w-[9px] self-end rounded-[1px] ${dark ? 'bg-white/15' : 'bg-black/10'}`} />
    </span>
  );
}

/** Left art panel used by the product cards on Accounts. */
export function ProductArt({ kind }: { kind: 'cards' | 'goals' | 'chequing' }) {
  return (
    <span className="relative flex w-[78px] shrink-0 items-center justify-center overflow-hidden bg-[#3a3a3a]">
      {kind === 'cards' && (
        <span className="flex items-center gap-1.5">
          <MiniCard tone="light" className="-ml-7 opacity-60" />
          <MiniCard tone="dark" />
          <MiniCard tone="light" className="-mr-7 opacity-60" />
        </span>
      )}
      {kind === 'chequing' && <MiniCard tone="light" />}
      {kind === 'goals' && (
        <span className="flex items-center gap-2">
          <span className="-ml-9 flex h-10 w-10 items-center justify-center rounded-xl bg-[#262626] opacity-60">
            <PiggyBank size={20} className="text-[#7ad36b]" />
          </span>
          <span className="flex flex-col items-center gap-1">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#262626]">
              <House size={21} className="text-[#b56cf0]" fill="#b56cf0" />
            </span>
            <span className="text-[11px] text-muted">Rent</span>
          </span>
        </span>
      )}
    </span>
  );
}

import { Hammer } from 'lucide-react';

/** Temporary screen for tabs that are built in later sections. */
export function Placeholder({ title, section }: { title: string; section: string }) {
  return (
    <div className="px-5 pt-6">
      <h1 className="text-[28px] font-semibold tracking-tight">{title}</h1>
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-card px-4 py-4 text-[14px] text-muted">
        <Hammer size={18} className="shrink-0" />
        Built in section {section}
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';
import { X } from 'lucide-react';

/** Bottom sheet that stays inside the phone screen. */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button type="button" aria-label="Close" onClick={onClose} className="animate-fade-in absolute inset-0 bg-black/60" />
      <div role="dialog" aria-label={title} className="animate-sheet-up relative rounded-t-[28px] bg-card px-5 pb-10 pt-3">
        <div className="mx-auto mb-3 h-[5px] w-10 rounded-full bg-line" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[19px] font-semibold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-card2">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

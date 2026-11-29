import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Bottom sheet that stays inside the phone screen. Rendered into the shell's overlay root,
 * so a sheet opened from inside a scrolling screen is never clipped or scrolled away.
 */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;

  const sheet = (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button type="button" aria-label="Close" onClick={onClose} className="animate-fade-in absolute inset-0 bg-black/60" />
      <div role="dialog" aria-label={title} className="animate-sheet-up relative max-h-[88%] overflow-y-auto rounded-t-[28px] bg-card px-5 pb-10 pt-3 no-scrollbar">
        <div className="mx-auto mb-3 h-[5px] w-10 rounded-full bg-line" />
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-[19px] font-semibold leading-snug">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-card2">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );

  const root = document.getElementById('overlay-root');
  return root ? createPortal(sheet, root) : sheet;
}

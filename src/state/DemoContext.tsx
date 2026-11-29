import { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState, type ReactNode } from 'react';
import { initialState, reducer, type Action, type DemoState } from './demo';
import type { SheetSpec } from './sheets';

const STORAGE_KEY = 'neo-lrp-demo';

function load(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<DemoState>;
    if (parsed.version !== initialState.version) return initialState;
    // A pushed screen or pending celebration is never restored, but the tab and Passport progress are
    return { ...initialState, ...parsed, celebrate: [] };
  } catch {
    return initialState;
  }
}

function save(state: DemoState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: demo still works in memory */
  }
}

/** Sub-screens pushed on top of a tab (not persisted). */
export type Screen = 'chequing' | 'openCard' | 'statement' | 'renter' | 'rentSplit' | 'profile' | 'memberships' | 'rewardsBalance' | 'refer';

type Ctx = {
  state: DemoState;
  dispatch: (a: Action) => void;
  demoOpen: boolean;
  setDemoOpen: (open: boolean) => void;
  screen: Screen | null;
  push: (s: Screen) => void;
  pop: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  sheet: SheetSpec | null;
  openSheet: (s: SheetSpec) => void;
  closeSheet: () => void;
};

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, rawDispatch] = useReducer(reducer, undefined, load);
  const [demoOpen, setDemoOpen] = useState(false);
  const [screen, setScreen] = useState<Screen | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [sheet, setSheet] = useState<SheetSpec | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => save(state), [state]);

  const dispatch = useCallback((a: Action) => {
    // Switching tabs, jumping or resetting always closes any pushed screen
    if (a.type === 'setTab' || a.type === 'reset' || a.type === 'jumpLeaseReady' || a.type === 'jumpGraduation') {
      setScreen(null);
      setSheet(null);
    }
    rawDispatch(a);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  }, []);

  // Keyboard shortcut for presenting from a laptop: "." opens demo controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === '.') setDemoOpen((o) => !o);
      if (e.key === 'Escape') setDemoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <DemoContext.Provider
      value={{
        state,
        dispatch,
        demoOpen,
        setDemoOpen,
        screen,
        push: (s: Screen) => {
          setSheet(null);
          setScreen(s);
        },
        pop: () => setScreen(null),
        toast,
        showToast,
        sheet,
        openSheet: setSheet,
        closeSheet: () => setSheet(null),
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider');
  return ctx;
}

/** Opens a simple sheet for buttons whose full flow is outside the demo, so every tap does something. */
export function useNotInDemo() {
  const { openSheet } = useDemo();
  // Buttons pass their click event first, so only plain text counts as a title or body
  return (title?: unknown, body?: unknown) =>
    openSheet({
      kind: 'info',
      title: typeof title === 'string' ? title : 'Coming up in the app',
      body: typeof body === 'string' ? body : 'This part of the Neo app works as it does today. The demo focuses on the Lease Ready Passport.',
    });
}

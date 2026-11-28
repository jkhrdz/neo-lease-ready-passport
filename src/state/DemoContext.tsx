import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from 'react';
import { initialState, reducer, type Action, type DemoState } from './demo';

const STORAGE_KEY = 'neo-lrp-demo';

function load(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as Partial<DemoState>;
    if (parsed.version !== initialState.version) return initialState;
    return { ...initialState, ...parsed };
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

type Ctx = {
  state: DemoState;
  dispatch: (a: Action) => void;
  demoOpen: boolean;
  setDemoOpen: (open: boolean) => void;
};

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => save(state), [state]);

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
    <DemoContext.Provider value={{ state, dispatch, demoOpen, setDemoOpen }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider');
  return ctx;
}

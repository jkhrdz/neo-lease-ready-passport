import { chequing, transactions, trialDefs, type LeaseMonth, type PlanId, type Txn } from '../data/content';

/** Chequing transactions, plus the secured card deposit once the card is open. */
export function chequingTxns(s: { card: { deposit: number } | null }): Txn[] {
  if (!s.card) return transactions;
  return [{ id: 'deposit', name: 'Secured card deposit', date: 'Nov 28', amount: -s.card.deposit, kind: 'transfer' }, ...transactions];
}

export type Tab = 'accounts' | 'insights' | 'passport' | 'rewards' | 'payments';

export type Trial = { id: string; name: string; daysLeft: number };

/** Secured card: the limit always equals the deposit. */
export type Card = { deposit: number; limit: number; balance: number; autopay: boolean };

export type DemoState = {
  version: 4;
  tab: Tab;
  isStudent: boolean;
  chequingBalance: number;
  // Passport
  passportStarted: boolean;
  leaseMonth: LeaseMonth | null;
  plan: PlanId;
  stamps: number[]; // ids of earned stamps, 1..8
  monthIndex: number; // months since sign-up
  trials: Trial[];
  card: Card | null;
  celebrate: number[]; // stamp ids waiting for a celebration screen (cleared on reload)
};

export const initialState: DemoState = {
  version: 4,
  tab: 'accounts',
  isStudent: true,
  chequingBalance: chequing.balance,
  passportStarted: false,
  leaseMonth: null,
  plan: 'Essentials',
  stamps: [],
  monthIndex: 0,
  trials: [],
  card: null,
  celebrate: [],
};

export type Action =
  | { type: 'setTab'; tab: Tab }
  | { type: 'setStudent'; value: boolean }
  | { type: 'startPassport'; leaseMonth: LeaseMonth }
  | { type: 'openCard'; deposit: number; autopay: boolean }
  | { type: 'dismissCelebration' }
  | { type: 'reset' };

const addStamp = (stamps: number[], id: number) => (stamps.includes(id) ? stamps : [...stamps, id].sort((a, b) => a - b));

export function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'setTab':
      return { ...state, tab: action.tab };
    case 'setStudent':
      return { ...state, isStudent: action.value };
    case 'startPassport': {
      if (state.passportStarted) return state;
      const t = trialDefs.advance300;
      return {
        ...state,
        passportStarted: true,
        leaseMonth: action.leaseMonth,
        plan: 'StudentStart',
        stamps: [1],
        trials: [{ id: t.id, name: t.name, daysLeft: t.days }],
        celebrate: [1],
      };
    }
    case 'openCard': {
      if (state.card) return state;
      return {
        ...state,
        plan: 'StudentBuild',
        chequingBalance: Math.round((state.chequingBalance - action.deposit) * 100) / 100,
        card: { deposit: action.deposit, limit: action.deposit, balance: 0, autopay: action.autopay },
        stamps: addStamp(state.stamps, 3),
        // Student Build includes a $300 Neo Advance, so that trial is no longer needed
        trials: state.trials.filter((t) => t.id !== trialDefs.advance300.id),
        celebrate: [...state.celebrate, 3],
      };
    }
    case 'dismissCelebration':
      return { ...state, celebrate: state.celebrate.slice(1) };
    case 'reset':
      return initialState;
  }
}

/** Real Neo tabs are Accounts, Insights, Rewards, Payments. Students get Passport in the centre. */
export const tabOrder = (isStudent: boolean): Tab[] =>
  isStudent
    ? ['accounts', 'insights', 'passport', 'rewards', 'payments']
    : ['accounts', 'insights', 'rewards', 'payments', 'passport'];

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
  statementPaid: number | null; // amount paid from the statement alert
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
  statementPaid: null,
  celebrate: [],
};

/** Card use the student reaches before their first statement (case: 70%). */
export const STATEMENT_USE = 0.7;

/**
 * Statement alert numbers. Pays down to a round balance just under 30% of the limit.
 * $300 limit: balance $210 (70%), pay $130, reports $80 (27%).
 */
export function statementPlan(limit: number) {
  const balance = Math.round(limit * STATEMENT_USE);
  const leave = Math.floor((limit * 0.27) / 5) * 5;
  return { balance, pay: balance - leave, leave };
}

export const pct = (balance: number, limit: number) => Math.round((balance / limit) * 100);

export type Action =
  | { type: 'setTab'; tab: Tab }
  | { type: 'setStudent'; value: boolean }
  | { type: 'startPassport'; leaseMonth: LeaseMonth }
  | { type: 'openCard'; deposit: number; autopay: boolean }
  | { type: 'statementDue' }
  | { type: 'payStatement'; amount: number }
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
    case 'statementDue': {
      // A few weeks after opening, the card has been used for everyday purchases
      if (!state.card || state.stamps.includes(4) || state.card.balance > 0) return state;
      return { ...state, card: { ...state.card, balance: statementPlan(state.card.limit).balance } };
    }
    case 'payStatement': {
      if (!state.card || state.stamps.includes(4)) return state;
      const amount = Math.min(action.amount, state.card.balance);
      return {
        ...state,
        card: { ...state.card, balance: Math.round((state.card.balance - amount) * 100) / 100 },
        chequingBalance: Math.round((state.chequingBalance - amount) * 100) / 100,
        statementPaid: amount,
        stamps: addStamp(state.stamps, 4),
        celebrate: [...state.celebrate, 4],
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

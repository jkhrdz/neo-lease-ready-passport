import { trialDefs, type LeaseMonth, type PlanId } from '../data/content';

export type Tab = 'accounts' | 'insights' | 'passport' | 'rewards' | 'payments';

export type Trial = { id: string; name: string; daysLeft: number };

export type DemoState = {
  version: 3;
  tab: Tab;
  isStudent: boolean;
  // Passport
  passportStarted: boolean;
  leaseMonth: LeaseMonth | null;
  plan: PlanId;
  stamps: number[]; // ids of earned stamps, 1..8
  monthIndex: number; // months since sign-up
  trials: Trial[];
  celebrate: number[]; // stamp ids waiting for a celebration screen (cleared on reload)
};

export const initialState: DemoState = {
  version: 3,
  tab: 'accounts',
  isStudent: true,
  passportStarted: false,
  leaseMonth: null,
  plan: 'Essentials',
  stamps: [],
  monthIndex: 0,
  trials: [],
  celebrate: [],
};

export type Action =
  | { type: 'setTab'; tab: Tab }
  | { type: 'setStudent'; value: boolean }
  | { type: 'startPassport'; leaseMonth: LeaseMonth }
  | { type: 'dismissCelebration' }
  | { type: 'reset' };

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

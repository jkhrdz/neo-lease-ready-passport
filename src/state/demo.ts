export type Tab = 'accounts' | 'insights' | 'passport' | 'rewards' | 'payments';

export type DemoState = {
  version: 2;
  tab: Tab;
  isStudent: boolean;
};

export const initialState: DemoState = {
  version: 2,
  tab: 'accounts',
  isStudent: true,
};

export type Action =
  | { type: 'setTab'; tab: Tab }
  | { type: 'setStudent'; value: boolean }
  | { type: 'reset' };

export function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'setTab':
      return { ...state, tab: action.tab };
    case 'setStudent':
      return { ...state, isStudent: action.value };
    case 'reset':
      return initialState;
  }
}

/** Real Neo tabs are Accounts, Insights, Rewards, Payments. Students get Passport in the centre. */
export const tabOrder = (isStudent: boolean): Tab[] =>
  isStudent
    ? ['accounts', 'insights', 'passport', 'rewards', 'payments']
    : ['accounts', 'insights', 'rewards', 'payments', 'passport'];

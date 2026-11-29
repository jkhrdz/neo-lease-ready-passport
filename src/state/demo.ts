import { chequing, monthlyNetIncome, rentSplit, scoreBandDemo, transactions, trialDefs, DEMO_LEASE_DATE, type Housing, type PlanId, type SchoolYear, type Txn } from '../data/content';

/** Chequing transactions, plus the secured card deposit once the card is open. */
export function chequingTxns(s: { card: { deposit: number } | null; extraTxns?: Txn[] }): Txn[] {
  const extra = s.extraTxns ?? [];
  if (!s.card) return [...extra, ...transactions];
  return [...extra, { id: 'deposit', name: 'Secured card deposit', date: 'Nov 28', amount: -s.card.deposit, kind: 'transfer' }, ...transactions];
}

export type Tab = 'accounts' | 'insights' | 'passport' | 'rewards' | 'payments';

export type Trial = { id: string; name: string; daysLeft: number };

/** Secured card: the limit always equals the deposit. At graduation it moves to an unsecured card. */
export type Card = { deposit: number; limit: number; balance: number; autopay: boolean; secured?: boolean };

export type DemoState = {
  version: 5;
  tab: Tab;
  isStudent: boolean;
  chequingBalance: number;
  // Passport
  passportStarted: boolean;
  introSeen: boolean; // the "Meet Jordan" intro shows again after every reset
  leaseDate: string | null; // ISO date the student signs their lease
  schoolYear: SchoolYear;
  housing: Housing;
  plan: PlanId;
  stamps: number[]; // ids of earned stamps, 1..8
  monthIndex: number; // months since sign-up
  streakMonths: number; // on-time card payments in a row
  scoreBand: string | null; // appears at month 4
  trials: Trial[];
  card: Card | null;
  statementPaid: number | null; // amount paid from the statement alert
  showScoreOnProfile: boolean; // Renter Profile: score band is off unless the student turns it on
  rentPaid: boolean; // Jordan's share of this month's rent split
  extraTxns: Txn[]; // money moved during the demo (send, pay, add, withdraw), newest first
  celebrate: number[]; // stamp ids waiting for a celebration screen (cleared on reload)
};

export const initialState: DemoState = {
  version: 5,
  tab: 'accounts',
  isStudent: true,
  chequingBalance: chequing.balance,
  passportStarted: false,
  introSeen: false,
  leaseDate: null,
  schoolYear: '1st',
  housing: 'residence',
  plan: 'Essentials',
  stamps: [],
  monthIndex: 0,
  streakMonths: 0,
  scoreBand: null,
  trials: [],
  card: null,
  statementPaid: null,
  showScoreOnProfile: false,
  rentPaid: false,
  extraTxns: [],
  celebrate: [],
};

/** Card use the student reaches before their first statement (case: 70%). */
export const STATEMENT_USE = 0.7;
/** Low card use reported in later months, once the habit is set. */
export const HABIT_USE = 0.18;
export const SCORE_MONTH = 4;
export const LEASE_READY_MONTH = 6;
export const STREAK_FOR_STAMP = 3;
export const DEMO_DEPOSIT = 300;
export const YEAR_1 = 12;
export const YEAR_2 = 24;
export const YEAR_3 = 36;
export const GRAD_MONTH = 44;
export const HOME_READY_MONTH = GRAD_MONTH + 24; // two years after graduation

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
  | { type: 'startPassport'; leaseDate: string; schoolYear: SchoolYear; housing: Housing }
  | { type: 'setLeaseDate'; leaseDate: string }
  | { type: 'dismissIntro' }
  | { type: 'openCard'; deposit: number; autopay: boolean }
  | { type: 'statementDue' }
  | { type: 'payStatement'; amount: number }
  | { type: 'advanceMonth' }
  | { type: 'advanceYear' }
  | { type: 'firstMortgage' }
  | { type: 'jumpLeaseReady' }
  | { type: 'jumpGraduation' }
  | { type: 'setScoreOnProfile'; value: boolean }
  | { type: 'payRentShare' }
  | { type: 'moveMoney'; txn: Txn }
  | { type: 'dismissCelebration' }
  | { type: 'reset' };

const addStamp = (stamps: number[], id: number) => (stamps.includes(id) ? stamps : [...stamps, id].sort((a, b) => a - b));
const trial = (t: { id: string; name: string; days: number }): Trial => ({ id: t.id, name: t.name, daysLeft: t.days });
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Gives a state a card and Student Build if it does not have them yet (used by the jumps). */
function ensureCard(s: DemoState): DemoState {
  if (s.card) return s;
  return {
    ...s,
    passportStarted: true,
    leaseDate: s.leaseDate ?? DEMO_LEASE_DATE,
    chequingBalance: round2(s.chequingBalance - DEMO_DEPOSIT),
    card: { deposit: DEMO_DEPOSIT, limit: DEMO_DEPOSIT, balance: 0, autopay: true, secured: true },
  };
}

export function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'setTab':
      return { ...state, tab: action.tab };
    case 'setStudent':
      return { ...state, isStudent: action.value };

    case 'startPassport': {
      if (state.passportStarted) return state;
      return {
        ...state,
        passportStarted: true,
        leaseDate: action.leaseDate,
        schoolYear: action.schoolYear,
        housing: action.housing,
        plan: 'StudentStart',
        stamps: [1],
        trials: [trial(trialDefs.advance300)],
        celebrate: [1],
      };
    }

    case 'openCard': {
      if (state.card) return state;
      return {
        ...state,
        plan: 'StudentBuild',
        chequingBalance: round2(state.chequingBalance - action.deposit),
        card: { deposit: action.deposit, limit: action.deposit, balance: 0, autopay: action.autopay, secured: true },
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
        card: { ...state.card, balance: round2(state.card.balance - amount) },
        chequingBalance: round2(state.chequingBalance - amount),
        statementPaid: amount,
        stamps: addStamp(state.stamps, 4),
        celebrate: [...state.celebrate, 4],
      };
    }

    case 'advanceMonth': {
      if (!state.passportStarted || state.stamps.includes(12)) return state;
      const monthIndex = state.monthIndex + 1;
      let { stamps, trials, celebrate, card, streakMonths, scoreBand, plan } = state;
      const has = (id: number) => stamps.includes(id);
      const earn = (id: number) => {
        if (!has(id)) {
          stamps = addStamp(stamps, id);
          celebrate = [...celebrate, id];
        }
      };

      // Trials count down and end on their own, never charging
      trials = trials.map((t) => ({ ...t, daysLeft: t.daysLeft - 30 })).filter((t) => t.daysLeft > 0);

      // A Neo Advance repaid on time
      earn(2);

      if (card) {
        // Autopay in full: another on-time month, low card use reported
        streakMonths += 1;
        earn(4);
        card = { ...card, balance: Math.round(card.limit * HABIT_USE) };
        if (streakMonths >= STREAK_FOR_STAMP && !has(5)) {
          earn(5);
          trials = [...trials, trial(trialDefs.priority)];
        }
        if (monthIndex >= SCORE_MONTH && !has(6)) {
          earn(6);
          scoreBand = scoreBandDemo;
        }
        if (monthIndex >= LEASE_READY_MONTH && has(5) && has(6) && !has(7)) {
          earn(7);
          trials = [...trials, trial(trialDefs.fxFees)];
        }
        // Years 1 to 3: longer streaks, rent on time, a growing file
        if (monthIndex >= YEAR_1 && has(7) && !has(9)) {
          earn(9);
          trials = [...trials, trial(trialDefs.advance500)];
        }
        if (monthIndex >= YEAR_2 && has(9) && !has(10)) earn(10);
        if (monthIndex >= YEAR_3 && has(10) && !has(11)) {
          earn(11);
          trials = [...trials, trial(trialDefs.growPreview)];
        }
        // Graduation: Grow with 3 months free, and the move to an unsecured card
        if (monthIndex >= GRAD_MONTH && has(11) && !has(8)) {
          earn(8);
          plan = 'Grow';
          card = { ...card, secured: false };
          trials = [...trials.filter((t) => t.id !== trialDefs.growPreview.id), trial(trialDefs.growFree)];
        }
        // Home Ready: two years after graduation
        if (monthIndex >= HOME_READY_MONTH && has(8) && !has(12)) earn(12);
      }

      return {
        ...state,
        monthIndex,
        stamps,
        trials,
        celebrate,
        card,
        plan,
        streakMonths,
        scoreBand,
        // A month of pay, minus everyday spending; new month, new rent
        chequingBalance: round2(state.chequingBalance + monthlyNetIncome),
        rentPaid: false,
      };
    }

    case 'advanceYear': {
      // Twelve months at once; every stamp earned along the way still gets its celebration
      let s = state;
      for (let i = 0; i < 12; i++) s = reducer(s, { type: 'advanceMonth' });
      return s;
    }

    case 'firstMortgage': {
      if (!state.stamps.includes(12) || state.stamps.includes(13)) return state;
      return { ...state, stamps: addStamp(state.stamps, 13), celebrate: [...state.celebrate, 13], tab: 'passport' };
    }
    case 'jumpLeaseReady': {
      const s = ensureCard(state);
      const card = s.card!;
      const monthIndex = Math.max(s.monthIndex, LEASE_READY_MONTH);
      return {
        ...s,
        plan: 'StudentBuild',
        stamps: [1, 2, 3, 4, 5, 6, 7],
        monthIndex,
        chequingBalance: round2(s.chequingBalance + monthlyNetIncome * (monthIndex - s.monthIndex)),
        streakMonths: Math.max(s.streakMonths, LEASE_READY_MONTH),
        scoreBand: scoreBandDemo,
        card: { ...card, secured: true, balance: Math.round(card.limit * HABIT_USE) },
        statementPaid: s.statementPaid ?? statementPlan(card.limit).pay,
        // Priority support trial has ended by now; FX fees trial just unlocked
        trials: [trial(trialDefs.fxFees)],
        celebrate: [7],
        tab: 'passport',
      };
    }

    case 'jumpGraduation': {
      const s = ensureCard(state);
      const card = s.card!;
      const monthIndex = Math.max(s.monthIndex, GRAD_MONTH);
      return {
        ...s,
        plan: 'Grow',
        stamps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        monthIndex,
        // Capped so the balance stays believable after a multi-year jump
        chequingBalance: round2(Math.min(s.chequingBalance + monthlyNetIncome * (monthIndex - s.monthIndex), 4850)),
        streakMonths: Math.max(s.streakMonths, GRAD_MONTH),
        scoreBand: scoreBandDemo,
        // Moves to Neo's unsecured standard Mastercard
        card: { ...card, secured: false, balance: Math.round(card.limit * HABIT_USE) },
        statementPaid: s.statementPaid ?? statementPlan(card.limit).pay,
        trials: [trial(trialDefs.growFree)],
        celebrate: [8],
        tab: 'passport',
      };
    }

    case 'setLeaseDate':
      return { ...state, leaseDate: action.leaseDate };
    case 'dismissIntro':
      return { ...state, introSeen: true };
    case 'setScoreOnProfile':
      return { ...state, showScoreOnProfile: action.value };
    case 'moveMoney':
      return {
        ...state,
        chequingBalance: round2(state.chequingBalance + action.txn.amount),
        extraTxns: [action.txn, ...state.extraTxns],
      };
    case 'payRentShare': {
      if (state.rentPaid || state.chequingBalance < rentSplit.share) return state;
      return { ...state, rentPaid: true, chequingBalance: round2(state.chequingBalance - rentSplit.share) };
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

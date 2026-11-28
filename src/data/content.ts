/**
 * Every number, name and mock record shown in the demo lives here.
 * Plan names and prices must match CLAUDE.md (case, November 2026).
 * Personal data is illustrative only.
 */

export const persona = {
  firstName: 'Jordan',
  displayName: 'Jordan K.',
  school: 'Western University',
  schoolEmail: 'jkim42@uwo.ca',
  memberSince: 'Nov 2026',
};

/** Renter Profile share link. Uses the reserved .example domain so it is clearly not real. */
export const renterProfile = {
  link: 'neo.example/r/jk7f3a',
  expiresInDays: 14,
};

/* ---------- Plans (case, November 2026; student pricing is our proposal) ---------- */

export type PlanId = 'Essentials' | 'StudentStart' | 'StudentBuild' | 'Grow';

export const plans: Record<PlanId, { name: string; price: string }> = {
  Essentials: { name: 'Essentials', price: 'Free' },
  StudentStart: { name: 'Student Start', price: '$0 with your school email' },
  StudentBuild: { name: 'Student Build', price: '$0 while enrolled' },
  Grow: { name: 'Grow', price: '$14.99/mo' },
};

/** What Student Start includes (Start plan features from the case, no payroll deposit needed). */
export const studentStartPerks = [
  'Free e-Transfers, no NSF fees',
  'Neo Advance up to $100, 0% interest, reported to the bureaus',
  'TransUnion credit score monitoring',
];

/** Illustrative score band shown from month 4. Never a promised score or increase. */
export const scoreBandDemo = 'Good (660 to 724)';

/* ---------- Secured card (Build plan: from a $50 deposit, limit equals deposit) ---------- */

export const securedCard = {
  name: 'Neo Secured Mastercard',
  depositOptions: [50, 100, 300],
  defaultDeposit: 50,
  buildRegularPrice: '$9.99/mo',
};

/* ---------- Lease goal ---------- */

export type LeaseMonth = 'Jan' | 'Feb' | 'Mar' | 'Apr';

export const leaseMonths: { id: LeaseMonth; label: string; date: Date }[] = [
  { id: 'Jan', label: 'January', date: new Date(2027, 0, 1) },
  { id: 'Feb', label: 'February', date: new Date(2027, 1, 1) },
  { id: 'Mar', label: 'March', date: new Date(2027, 2, 1) },
  { id: 'Apr', label: 'April', date: new Date(2027, 3, 1) },
];

/** Days from today to the lease month, minus 30 per advanced demo month. Never negative. */
export function daysToLease(month: LeaseMonth, monthIndex = 0): number {
  const target = leaseMonths.find((m) => m.id === month)!.date;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((target.getTime() - today.getTime()) / 86_400_000) - 30 * monthIndex;
  return Math.max(0, days);
}

/* ---------- Passport stamps (in order) ---------- */

export type StampDef = { id: number; title: string; detail: string; reward?: string };

export const stampDefs: StampDef[] = [
  { id: 1, title: 'Set your lease goal', detail: 'Pick your lease month', reward: '$300 Neo Advance, 30 days' },
  { id: 2, title: 'First on-time payment', detail: 'Repay a Neo Advance on time' },
  { id: 3, title: 'Open your secured card', detail: 'From a $50 deposit', reward: 'Student Build, $0 while enrolled' },
  { id: 4, title: 'First statement reported', detail: 'Sent to Equifax and TransUnion' },
  { id: 5, title: '3-month on-time streak', detail: 'Autopay keeps it going', reward: 'Priority phone support, 30 days' },
  { id: 6, title: 'First credit score', detail: 'Your score appears' },
  { id: 7, title: 'Lease Ready', detail: 'Unlocks your Renter Profile', reward: 'Foreign transaction fees back, 30 days' },
  { id: 8, title: 'Grad: Home Ready', detail: 'Starts your Home Ready passport', reward: 'Grow, first 3 months free' },
];

/** The path from first account to first mortgage. Each tick unlocks a reward. */
export const timelineTicks: { label: string; when: string; reward: string; stamp: number | null }[] = [
  { label: 'Sign up', when: 'Day 1', reward: '$300 Advance trial', stamp: 1 },
  { label: 'Secured card', when: 'Month 1', reward: 'Student Build $0', stamp: 3 },
  { label: '3-month streak', when: 'Month 3', reward: 'Priority support', stamp: 5 },
  { label: 'Lease Ready', when: 'Month 6', reward: 'FX fees back', stamp: 7 },
  { label: 'Graduation', when: 'Year 4', reward: 'Grow 3 months free', stamp: 8 },
  { label: 'Home Ready', when: '2 to 5 yrs later', reward: 'Home Ready passport', stamp: null },
  { label: 'First mortgage', when: 'The goal', reward: 'Neo Mortgage', stamp: null },
];

/** 10-second tips, shown at the moment they matter. */
export const tips = {
  openCard: 'A secured card is a real credit card. Your deposit sets the limit, and every on-time payment builds your file.',
  statement: 'Balances are reported around your statement date, not your due date. Pay before it closes to report a low balance.',
  streak: 'Payment history is the biggest part of your score. Autopay in full means you never miss one and never pay interest.',
  leaseReady: 'Landlords look for a credit file, on-time payments and low card use. Your Renter Profile shows all three.',
  grad: 'Your history goes with you. Keeping your oldest card open helps the average age of your accounts.',
};

/* ---------- Celebration screen content, one per stamp ---------- */

export type CelebrationDef = {
  title: string;
  body: string;
  unlock?: { name: string; terms: string }; // trial or plan unlocked
  next: string; // preview of the next rung
};

export const celebrationDefs: Record<number, CelebrationDef> = {
  1: {
    title: 'Lease goal set',
    body: 'Your Passport has started. Every step from here builds your credit file.',
    unlock: { name: '$300 Neo Advance limit', terms: 'Free for 30 days. No charge, ends automatically.' },
    next: 'Open your secured card. Student Build is $0 while enrolled.',
  },
  2: {
    title: 'First on-time payment',
    body: 'Your Neo Advance was repaid on time and reported to the credit bureaus.',
    next: 'Get your first card statement reported.',
  },
  3: {
    title: 'Secured card opened',
    body: 'Autopay in full is on, so you never pay interest.',
    unlock: { name: 'Student Build', terms: '$0 while you are enrolled. Reported to Equifax and TransUnion.' },
    next: 'A 3-month on-time streak unlocks priority phone support, free for 30 days.',
  },
  4: {
    title: 'First statement reported',
    body: 'Your card is now on your Equifax and TransUnion files.',
    next: 'Keep paying on time for a 3-month streak.',
  },
  5: {
    title: '3-month on-time streak',
    body: 'Three on-time payments in a row. That is what lenders and landlords look for.',
    unlock: { name: 'Priority phone support', terms: 'Free for 30 days. No charge, ends automatically.' },
    next: 'Your first credit score is on its way.',
  },
  6: {
    title: 'Your first credit score',
    body: 'You now have a score. See it any time in Insights.',
    next: 'Lease Ready unlocks your Renter Profile.',
  },
  7: {
    title: 'You are Lease Ready',
    body: 'Your Renter Profile is unlocked. Share it with a landlord when you apply.',
    unlock: { name: 'Foreign transaction fees reimbursed', terms: 'Free for 30 days, just in time for reading week. Ends automatically.' },
    next: 'Graduation unlocks Grow, free for your first 3 months.',
  },
  8: {
    title: 'Graduated: Home Ready',
    body: 'Your Home Ready passport has started. Next stop, a first home.',
    unlock: { name: 'Grow, first 3 months free', terms: 'No charge for 3 months. Ends automatically, never auto-charges.' },
    next: 'First mortgage with Neo Mortgage.',
  },
};

/* ---------- Milestone trials (higher-plan features, end on their own, never charge) ---------- */

export const trialDefs = {
  advance300: { id: 'advance300', name: '$300 Neo Advance limit', days: 30 },
  priority: { id: 'priority', name: 'Priority phone support', days: 30 },
  fxFees: { id: 'fxFees', name: 'Foreign transaction fees reimbursed', days: 30 },
  growFree: { id: 'growFree', name: 'Grow, first 3 months free', days: 90 },
} as const;

export const chequing = {
  name: 'Neo Chequing',
  last4: '4821',
  balance: 642.18,
};

export type Txn = {
  id: string;
  name: string;
  date: string;
  amount: number; // positive = money in
  kind: 'pay' | 'grocery' | 'transfer' | 'books' | 'phone' | 'food' | 'transit';
};

export const transactions: Txn[] = [
  { id: 't1', name: 'Payroll, campus job', date: 'Nov 27', amount: 412.5, kind: 'pay' },
  { id: 't2', name: 'Grocery store', date: 'Nov 26', amount: -38.64, kind: 'grocery' },
  { id: 't3', name: 'e-Transfer to Alex R.', date: 'Nov 25', amount: -22.0, kind: 'transfer' },
  { id: 't4', name: 'Campus bookstore', date: 'Nov 24', amount: -89.27, kind: 'books' },
  { id: 't5', name: 'Phone bill', date: 'Nov 21', amount: -45.0, kind: 'phone' },
  { id: 't6', name: 'Pizza place', date: 'Nov 20', amount: -18.4, kind: 'food' },
  { id: 't7', name: 'Transit pass', date: 'Nov 18', amount: -60.0, kind: 'transit' },
  { id: 't8', name: 'Payroll, campus job', date: 'Nov 13', amount: 398.75, kind: 'pay' },
];

/**
 * Insights, last six months. November is month to date and matches `transactions`:
 * money in 412.50 + 398.75 = 811.25; money out 273.31 (incl. 22.00 e-Transfer);
 * spending = out minus transfers = 251.31.
 */
export const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'] as const;
export const currentMonth = 'November';
export const spendingByMonth = [340.0, 365.0, 610.0, 1105.0, 590.0, 251.31];
export const moneyInByMonth = [1450.0, 1520.0, 1380.0, 820.0, 790.0, 811.25];
export const moneyOutByMonth = [380.0, 410.0, 690.0, 1240.0, 655.0, 273.31];

export const spendingCategories = [
  { name: 'Books and supplies', amount: 89.27, color: '#f2b551' },
  { name: 'Transportation', amount: 60.0, color: '#f5d04a' },
  { name: 'Phone and internet', amount: 45.0, color: '#b994ff' },
  { name: 'Groceries', amount: 38.64, color: '#b5d334' },
  { name: 'Food and drink', amount: 18.4, color: '#ff8a6b' },
];

/** Case: Essentials charges $1 per e-Transfer sent from Jan 1, 2027. */
export const essentialsFees = {
  startDate: 'Jan 1, 2027',
  eTransfer: 1.0,
};

/** Payments: illustrative contacts and bills. */
export const payees = [
  { id: 'p1', name: 'Alex R.', initials: 'AR', color: '#1d6cff' },
  { id: 'p2', name: 'Sam P.', initials: 'SP', color: '#23a77a' },
  { id: 'p3', name: 'Priya D.', initials: 'PD', color: '#b56cf0' },
  { id: 'p4', name: 'Chris L.', initials: 'CL', color: '#f5a524' },
  { id: 'p5', name: 'Taylor M.', initials: 'TM', color: '#ff6b6b' },
];

export const upcomingBills = [
  { id: 'b1', name: 'Transit pass', due: 'Dec 18', amount: 60.0, kind: 'transit' as const },
  { id: 'b2', name: 'Phone bill', due: 'Dec 21', amount: 45.0, kind: 'phone' as const },
];

/** Rent split: 4 roommates, illustrative house and amounts. */
export const rentSplit = {
  house: 'House on Example St',
  month: 'December',
  due: 'Dec 1',
  total: 2300,
  share: 575,
  houseStreak: 3,
  roommates: [
    { id: 'p1', name: 'Alex R.', initials: 'AR', color: '#1d6cff', status: 'Paid' as const, when: 'Nov 27' },
    { id: 'p2', name: 'Sam P.', initials: 'SP', color: '#23a77a', status: 'Pending' as const, when: 'Sent Nov 28' },
    { id: 'p3', name: 'Priya D.', initials: 'PD', color: '#b56cf0', status: 'Due' as const, when: 'Due Dec 1' },
  ],
  history: [
    { id: 'h1', text: 'Sam P. sent $575, clearing', date: 'Nov 28' },
    { id: 'h2', text: 'Alex R. paid $575', date: 'Nov 27' },
    { id: 'h3', text: 'November rent paid in full', date: 'Nov 1' },
    { id: 'h4', text: 'October rent paid in full', date: 'Oct 1' },
  ],
};

/** Monthly net cash flow added to chequing when the demo advances a month (pay minus spending). */
export const monthlyNetIncome = 420;

export const products = [
  { id: 'mastercard', name: 'Neo Mastercard', blurb: 'Find your card. Start spending instantly.', art: 'cards' },
  { id: 'savings', name: 'Neo Savings', blurb: "Earn one of Canada's strongest savings rates.", art: 'goals' },
] as const;

/** Whole dollars without cents ("$130"), otherwise the full amount ("$12.50"). */
export const cash = (n: number) => (Number.isInteger(n) ? `$${n.toLocaleString('en-CA')}` : money(n));

export const money = (n: number, opts: { sign?: boolean } = {}) => {
  const s = Math.abs(n).toLocaleString('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 2 }).replace('CA', '');
  if (opts.sign) return (n >= 0 ? '+' : '-') + s;
  return n < 0 ? '-' + s : s;
};

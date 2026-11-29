/**
 * Every number, name and mock record shown in the demo lives here.
 * Plan names and prices must match CLAUDE.md (case, November 2026).
 * Personal data is illustrative only.
 */

export const persona = {
  firstName: 'Jordan',
  displayName: 'Jordan K.',
  fullName: 'Jordan Kim',
  initials: 'JK',
  school: 'Western University',
  schoolEmail: 'jkim42@uwo.ca',
  memberSince: 'Nov 2026',
  // Shown on the "Meet Jordan" intro before the demo starts
  facts: [
    '18, first year at Western',
    'Lives in residence',
    'Part-time campus job',
    'No credit score yet',
    'Friends are already lining up second-year houses',
  ],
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

/** Onboarding questions. Answers are prefilled for the demo persona. */
export const schoolYears = ['1st', '2nd', '3rd', '4th+'] as const;
export type SchoolYear = (typeof schoolYears)[number];

export const housingOptions = [
  { id: 'residence', label: 'In residence', question: 'When do you sign your first lease?' },
  { id: 'renting', label: 'Renting', question: 'When do you sign your next lease?' },
  { id: 'home', label: 'At home', question: 'When do you plan to sign a lease?' },
] as const;
export type Housing = (typeof housingOptions)[number]['id'];

/** Quick picks for the lease date (1st of each month). An exact day can be set too. */
export const leaseQuickPicks = [
  { label: 'Jan', iso: '2027-01-01' },
  { label: 'Feb', iso: '2027-02-01' },
  { label: 'Mar', iso: '2027-03-01' },
  { label: 'Apr', iso: '2027-04-01' },
  { label: 'May', iso: '2027-05-01' },
  { label: 'Jun', iso: '2027-06-01' },
];
export const DEMO_LEASE_DATE = '2027-02-01';
export const LEASE_DATE_MAX = '2027-12-31';

/** ISO date (YYYY-MM-DD) as a local date, without time-zone drift. */
export const parseISO = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const formatDate = (iso: string) =>
  parseISO(iso).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });
export const formatMonthYear = (iso: string) => parseISO(iso).toLocaleDateString('en-CA', { month: 'long', year: 'numeric' });

export function todayISO() {
  return toISO(new Date());
}

/** Days from today to the lease date, minus 30 per advanced demo month. Never negative. */
export function daysToLease(iso: string, monthIndex = 0): number {
  const target = parseISO(iso);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((target.getTime() - today.getTime()) / 86_400_000) - 30 * monthIndex;
  return Math.max(0, days);
}

/* ---------- Passport stamps (in order) ---------- */

export type StampDef = { id: number; title: string; detail: string; reward?: string; how: string; why: string };

export const stampDefs: StampDef[] = [
  {
    id: 1,
    title: 'Set your lease goal',
    detail: 'Pick your lease month',
    reward: '$300 Neo Advance, 30 days',
    how: 'Verify your school email, pick your lease month and start your Passport.',
    why: 'A real date makes credit feel urgent. Your countdown shows how much time you have to build.',
  },
  {
    id: 2,
    title: 'First on-time payment',
    detail: 'Repay a Neo Advance on time',
    how: 'Repay a Neo Advance by its due date. It is 0% interest.',
    why: 'Neo Advance is reported to the credit bureaus, so an on-time repayment starts your payment history.',
  },
  {
    id: 3,
    title: 'Open your secured card',
    detail: 'From a $50 deposit',
    reward: 'Student Build, $0 while enrolled',
    how: 'Open a secured card from a $50 deposit. Your deposit sets your limit. Autopay in full is on by default.',
    why: 'A secured card is a real credit card reported to Equifax and TransUnion, with no credit check to get started.',
  },
  {
    id: 4,
    title: 'First statement reported',
    detail: 'Sent to Equifax and TransUnion',
    how: 'Your first statement closes and is reported. Pay before it closes to report low card use.',
    why: 'Balances are reported around the statement date, not the due date. This is where card use is measured.',
  },
  {
    id: 5,
    title: '3-month on-time streak',
    detail: 'Autopay keeps it going',
    reward: 'Priority phone support, 30 days',
    how: 'Make three on-time payments in a row. Autopay in full does this for you.',
    why: 'Payment history is the biggest part of a credit score. Landlords look for it too.',
  },
  {
    id: 6,
    title: 'First credit score',
    detail: 'Your score appears',
    how: 'Keep your accounts in good standing. A score appears once your file has a few months of history.',
    why: 'Many students have no score at all. Seeing yours, and what moves it, is the first step to managing it.',
  },
  {
    id: 7,
    title: 'Lease Ready',
    detail: 'Unlocks your Renter Profile',
    reward: 'Foreign transaction fees back, 30 days',
    how: 'Keep your on-time streak going and your card use under 30% until you reach month 6.',
    why: 'You now have a credit file, on-time payments and low card use: what landlords check before they sign.',
  },
  // Years 1 to 3 (brief: longer streaks, rent split, higher-limit offers). Ids 9 to 11 sit between Lease Ready and Grad.
  {
    id: 9,
    title: '12-month on-time streak',
    detail: 'A full year of on-time payments',
    reward: 'Neo Advance up to $500, 30 days',
    how: 'Keep autopay in full on for 12 months in a row.',
    why: 'A year of on-time payments is one of the strongest signals in a credit file.',
  },
  {
    id: 10,
    title: 'A year of rent on time',
    detail: 'Every rent split share paid on time',
    reward: 'Limit review',
    how: 'Pay your rent split share on time every month for a year.',
    why: 'Rent paid on time, with a record of who paid what, is exactly what your next landlord wants to see.',
  },
  {
    id: 11,
    title: 'Two years of credit history',
    detail: 'Your credit file turns two',
    reward: 'Grow, 1 month free',
    how: 'Keep your accounts open and in good standing.',
    why: 'A longer history helps your score. Keeping your first card open protects it.',
  },
  {
    id: 8,
    title: 'Graduation',
    detail: 'Starts your Home Ready passport',
    reward: 'Grow, first 3 months free',
    how: 'Graduate. Your history moves with you to an unsecured Neo Mastercard.',
    why: 'The habits that got you Lease Ready now point at a bigger goal: your first home.',
  },
  // Home Ready passport: the path continues after graduation to a first home
  {
    id: 12,
    title: 'Home Ready',
    detail: 'Two years after graduation',
    reward: 'Neo Mortgage pre-approval',
    how: 'Keep your streak going, keep card use low and save toward a down payment for two years after graduation.',
    why: 'Lenders look for a long on-time history, low card use and savings. You now have all three.',
  },
  {
    id: 13,
    title: 'First home',
    detail: 'With Neo Mortgage',
    how: 'Get pre-approved and buy your first home with Neo Mortgage.',
    why: 'The end of the path that started with a lease goal: one app from your first card to your first home.',
  },
];

export type TickDef = {
  label: string;
  when: string;
  reward: string;
  stamp: number | null;
  plan: string;
  what: string;
  unlock: { name: string; terms: string };
  how: string;
};

/** The path from first account to first mortgage. Each tick unlocks a reward. */
export const timelineTicks: TickDef[] = [
  {
    label: 'Sign up',
    when: 'Day 1',
    reward: '$300 Advance trial',
    stamp: 1,
    plan: 'Student Start, $0 with your school email',
    what: 'Verify your school email, set your lease goal and get free credit tools from day one.',
    unlock: { name: '$300 Neo Advance limit', terms: 'A Build feature, free for 30 days. No charge, ends automatically.' },
    how: 'Start your Passport.',
  },
  {
    label: 'Secured card',
    when: 'Month 1',
    reward: 'Student Build $0',
    stamp: 3,
    plan: 'Student Build, $0 while enrolled',
    what: 'Open a secured card from a $50 deposit. It is reported to Equifax and TransUnion from your first limit.',
    unlock: { name: 'Student Build', terms: '$0 while enrolled, regularly $9.99/mo. Autopay in full, so you never pay interest.' },
    how: 'Open your secured card from the Passport.',
  },
  {
    label: '3-month streak',
    when: 'Month 3',
    reward: 'Priority support',
    stamp: 5,
    plan: 'Student Build, $0 while enrolled',
    what: 'Three on-time card payments in a row.',
    unlock: { name: 'Priority phone support', terms: 'A Grow perk, free for 30 days. No charge, ends automatically.' },
    how: 'Keep autopay in full on.',
  },
  {
    label: 'Lease Ready',
    when: 'Month 6',
    reward: 'FX fees back',
    stamp: 7,
    plan: 'Student Build, $0 while enrolled',
    what: 'A credit file, an on-time streak and low card use: your Renter Profile is ready to share with landlords.',
    unlock: { name: 'Foreign transaction fees reimbursed', terms: 'A Grow perk, free for 30 days, timed for reading week. Ends automatically.' },
    how: 'Keep your streak going and card use under 30%.',
  },
  {
    label: '1-year streak',
    when: 'Year 1',
    reward: '$500 Advance trial',
    stamp: 9,
    plan: 'Student Build, $0 while enrolled',
    what: 'Twelve on-time payments in a row. Your file now shows a full year of history.',
    unlock: { name: 'Neo Advance up to $500', terms: 'A Grow perk, free for 30 days. 0% interest. Ends automatically.' },
    how: 'Keep autopay in full on.',
  },
  {
    label: 'Rent on time',
    when: 'Year 2',
    reward: 'Limit review',
    stamp: 10,
    plan: 'Student Build, $0 while enrolled',
    what: 'A full year of rent split payments on time, recorded with dates for your next landlord.',
    unlock: { name: 'Limit review', terms: 'Neo reviews your limit. A higher limit with the same spending means lower card use.' },
    how: 'Pay your rent split share on time each month.',
  },
  {
    label: '2-year file',
    when: 'Year 3',
    reward: 'Grow 1 month free',
    stamp: 11,
    plan: 'Student Build, $0 while enrolled',
    what: 'Your credit file is two years old, with a long on-time streak and low card use.',
    unlock: { name: 'Grow, 1 month free', terms: 'Try Neo’s top plan before graduation. Ends automatically, never auto-charges.' },
    how: 'Keep your accounts open and in good standing.',
  },
  {
    label: 'Graduation',
    when: 'Year 4',
    reward: 'Grow 3 months free',
    stamp: 8,
    plan: 'Grow, first 3 months free (or Start, free with payroll)',
    what: 'Your history moves with you to an unsecured Neo Mastercard, and your Home Ready passport starts.',
    unlock: { name: 'Grow, first 3 months free', terms: 'Highest limits and Grow perks. Never auto-charges when the free months end.' },
    how: 'Graduate with your Passport.',
  },
  {
    label: 'Home Ready',
    when: '2 to 5 yrs after grad',
    reward: 'Mortgage ready',
    stamp: 12,
    plan: 'Grow',
    what: 'Your Home Ready passport guides the next steps: a long on-time history, low card use and saving for a down payment.',
    unlock: { name: 'Mortgage ready', terms: 'The credit history to apply for your first mortgage.' },
    how: 'Follow your Home Ready passport after graduation.',
  },
  {
    label: 'First mortgage',
    when: 'The goal',
    reward: 'Neo Mortgage',
    stamp: 13,
    plan: 'Grow',
    what: 'Buy your first home with Neo Mortgage. One app from your first card to your first home.',
    unlock: { name: 'Neo Mortgage', terms: 'The end of the path that started with your lease goal.' },
    how: 'Reach Home Ready, then apply.',
  },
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
    next: 'A 12-month on-time streak unlocks Neo Advance up to $500 for 30 days.',
  },
  9: {
    title: '12-month on-time streak',
    body: 'A full year of on-time payments. That is a strong credit file for a second-year student.',
    unlock: { name: 'Neo Advance up to $500', terms: 'A Grow perk, free for 30 days. 0% interest. Ends automatically.' },
    next: 'A year of rent paid on time unlocks a limit review.',
  },
  10: {
    title: 'A year of rent on time',
    body: 'Every rent split share paid on time, with a dated record for your next landlord.',
    unlock: { name: 'Limit review', terms: 'A higher limit with the same spending keeps your card use low.' },
    next: 'Two years of credit history unlocks Grow, free for 1 month.',
  },
  11: {
    title: 'Two years of credit history',
    body: 'Your credit file is two years old. Keep your first card open to protect its age.',
    unlock: { name: 'Grow, 1 month free', terms: 'Try Neo’s top plan before graduation. Ends automatically, never auto-charges.' },
    next: 'Graduation unlocks Grow, free for your first 3 months.',
  },
  8: {
    title: 'Graduated',
    body: 'Your Home Ready passport has started. Next stop, a first home.',
    unlock: { name: 'Grow, first 3 months free', terms: 'No charge for 3 months. Ends automatically, never auto-charges.' },
    next: 'Two years after graduation, you become Home Ready.',
  },
  12: {
    title: 'You are Home Ready',
    body: 'A long on-time history, low card use and savings for a down payment. You are ready to buy.',
    unlock: { name: 'Neo Mortgage pre-approval', terms: 'Talk to a Neo Mortgage specialist about getting pre-approved for your first home.' },
    next: 'Apply for your first mortgage with Neo Mortgage.',
  },
  13: {
    title: 'Welcome home',
    body: 'Your first mortgage is with Neo. From a first lease to a first home, all in one app.',
    next: 'Your Passport is complete. Keep your streak going.',
  },
};

/* ---------- Milestone trials (higher-plan features, end on their own, never charge) ---------- */

export const trialDefs = {
  advance300: { id: 'advance300', name: '$300 Neo Advance limit', days: 30 },
  priority: { id: 'priority', name: 'Priority phone support', days: 30 },
  fxFees: { id: 'fxFees', name: 'Foreign transaction fees reimbursed', days: 30 },
  growFree: { id: 'growFree', name: 'Grow, first 3 months free', days: 90 },
  advance500: { id: 'advance500', name: 'Neo Advance up to $500', days: 30 },
  growPreview: { id: 'growPreview', name: 'Grow, 1 month free', days: 30 },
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

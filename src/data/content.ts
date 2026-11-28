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
  plan: 'Essentials',
};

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

export const products = [
  { id: 'mastercard', name: 'Neo Mastercard', blurb: 'Find your card. Start spending instantly.', art: 'cards' },
  { id: 'savings', name: 'Neo Savings', blurb: "Earn one of Canada's strongest savings rates.", art: 'goals' },
] as const;

export const money = (n: number, opts: { sign?: boolean } = {}) => {
  const s = Math.abs(n).toLocaleString('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 2 }).replace('CA', '');
  if (opts.sign) return (n >= 0 ? '+' : '-') + s;
  return n < 0 ? '-' + s : s;
};

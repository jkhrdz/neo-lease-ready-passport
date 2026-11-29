import { tips } from '../data/content';
import type { DemoState } from './demo';

export type NowAction = 'openCard' | 'statement' | 'renter' | 'rentSplit' | 'memberships' | 'savings' | 'mortgage' | 'none';

export type NowStep = {
  stamp: number | null; // stamp this step earns, marked "Now" in the list
  title: string;
  body: string;
  cta: string | null;
  action: NowAction;
  tip: string;
};

/** The single next thing the student should do, at every stage from sign-up to first home. */
export function nowStep(s: DemoState): NowStep {
  const has = (n: number) => s.stamps.includes(n);

  if (!has(3))
    return {
      stamp: 3,
      title: 'Open your secured card',
      body: 'Start with a $50 deposit. Student Build is $0 while you are enrolled.',
      cta: 'Open my card',
      action: 'openCard',
      tip: tips.openCard,
    };
  if (!has(4))
    return {
      stamp: 4,
      title: 'Your first statement closes soon',
      body: 'Pay before it closes so a low balance is reported.',
      cta: 'See statement alert',
      action: 'statement',
      tip: tips.statement,
    };
  if (!has(7))
    return {
      stamp: !has(5) ? 5 : !has(6) ? 6 : 7,
      title: 'Keep your streak going',
      body: 'Autopay in full is on. Each on-time month moves you closer to Lease Ready.',
      cta: null,
      action: 'none',
      tip: tips.streak,
    };
  if (!has(9))
    return {
      stamp: 9,
      title: 'You are Lease Ready',
      body: 'Share your Renter Profile with a landlord. Keep your streak going: 12 months unlocks Neo Advance up to $500 for 30 days.',
      cta: 'Open Renter Profile',
      action: 'renter',
      tip: tips.leaseReady,
    };
  if (!has(10))
    return {
      stamp: 10,
      title: 'Keep your rent on time',
      body: 'Pay your rent split share on time each month. A full year unlocks a limit review.',
      cta: 'Open rent split',
      action: 'rentSplit',
      tip: 'A dated record of rent paid on time makes your next lease application easier.',
    };
  if (!has(11))
    return {
      stamp: 11,
      title: 'Grow your credit history',
      body: 'Two years of history unlocks Grow, free for 1 month. Keep your first card open.',
      cta: 'Compare plans',
      action: 'memberships',
      tip: tips.grad,
    };
  if (!has(8))
    return {
      stamp: 8,
      title: 'Graduation is next',
      body: 'At graduation you move to an unsecured Neo Mastercard and get Grow free for 3 months.',
      cta: 'Preview Grow',
      action: 'memberships',
      tip: tips.grad,
    };
  if (!has(12))
    return {
      stamp: 12,
      title: 'Start your Home Ready plan',
      body: 'Save for a down payment and keep your streak going. Two years after graduation, you are Home Ready.',
      cta: 'Set a down payment goal',
      action: 'savings',
      tip: 'Lenders look at your payment history, card use and savings. Keep all three strong.',
    };
  if (!has(13))
    return {
      stamp: 13,
      title: 'Apply for your first mortgage',
      body: 'You are Home Ready. Talk to Neo Mortgage about getting pre-approved for your first home.',
      cta: 'Explore Neo Mortgage',
      action: 'mortgage',
      tip: 'Getting pre-approved tells you how much you can borrow before you start looking.',
    };
  return {
    stamp: null,
    title: 'Your Passport is complete',
    body: 'From a first secured card to a first home, all in one app.',
    cta: null,
    action: 'none',
    tip: tips.grad,
  };
}

export const LEVELS = ['Getting started', 'Building credit', 'Lease Ready', 'Graduated', 'Home Ready', 'Homeowner'] as const;

export function level(s: DemoState): { n: number; name: string } {
  const has = (n: number) => s.stamps.includes(n);
  const n = has(13) ? 6 : has(12) ? 5 : has(8) ? 4 : has(7) ? 3 : has(3) ? 2 : 1;
  return { n, name: LEVELS[n - 1] };
}

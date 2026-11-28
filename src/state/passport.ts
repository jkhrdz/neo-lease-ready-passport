import { tips } from '../data/content';
import type { DemoState } from './demo';

export type NowAction = 'openCard' | 'statement' | 'renter' | 'none';

export type NowStep = {
  stamp: number | null; // stamp this step earns, marked "Now" in the list
  title: string;
  body: string;
  cta: string | null;
  action: NowAction;
  tip: string;
};

/** The single next thing the student should do. */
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
  if (!has(8))
    return {
      stamp: 8,
      title: 'You are Lease Ready',
      body: 'Share your Renter Profile with a landlord. You choose what they see.',
      cta: 'Open Renter Profile',
      action: 'renter',
      tip: tips.leaseReady,
    };
  return {
    stamp: null,
    title: 'Home Ready passport started',
    body: 'Keep building. Your next stop is a first home with Neo Mortgage.',
    cta: null,
    action: 'none',
    tip: tips.grad,
  };
}

export const LEVELS = ['Getting started', 'Building credit', 'Lease Ready', 'Home Ready'] as const;

export function level(s: DemoState): { n: number; name: string } {
  const has = (n: number) => s.stamps.includes(n);
  const n = has(8) ? 4 : has(7) ? 3 : has(3) ? 2 : 1;
  return { n, name: LEVELS[n - 1] };
}

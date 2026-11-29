import type { Txn } from '../data/content';

/** Anything a tap can open in the shared bottom sheet. Keeps every button doing something real-looking. */
export type SheetSpec =
  | {
      kind: 'info';
      title: string;
      body?: string;
      rows?: { label: string; value: string }[];
      cta?: { label: string; done: string; action?: 'firstMortgage' }; // closes the sheet, confirms with a toast, optionally acts
    }
  | {
      kind: 'list';
      title: string;
      body?: string;
      items: { title: string; sub?: string; open?: SheetSpec; screen?: 'profile' | 'memberships' | 'rewardsBalance' | 'refer'; toast?: string }[];
    }
  | { kind: 'money'; mode: MoneyMode; to?: string; billId?: string }
  | { kind: 'txn'; txn: Txn };

export type MoneyMode = 'send' | 'pay' | 'add' | 'withdraw';

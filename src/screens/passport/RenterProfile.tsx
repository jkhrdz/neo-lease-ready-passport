import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BadgeCheck, Check, Clock, Copy, Eye, Link2, ShieldCheck, Stamp } from 'lucide-react';
import { useDemo } from '../../state/DemoContext';
import { persona, renterProfile } from '../../data/content';
import { pct } from '../../state/demo';
import { Toggle } from '../../components/Toggle';

/** Shareable proof for landlords. The student controls what is shown. */
export function RenterProfile() {
  const { state, dispatch, pop } = useDemo();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => void (timer.current && window.clearTimeout(timer.current)), []);

  const card = state.card;
  const use = card ? pct(card.balance, card.limit) : 0;

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`https://${renterProfile.link}`);
    } catch {
      /* clipboard blocked: still show the confirmation for the demo */
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const facts = [
    { label: 'Neo member since', value: persona.memberSince },
    { label: 'Credit file', value: 'Active with Equifax and TransUnion' },
    { label: 'On-time payments', value: `${state.streakMonths} months in a row` },
    { label: 'Card use', value: `${use}% of limit` },
  ];

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 pb-4">
        <div className="px-3 pt-1">
          <button type="button" onClick={pop} aria-label="Back" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-card">
            <ArrowLeft size={22} />
          </button>
        </div>

        <div className="px-5">
          <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight">Renter Profile</h1>
          <p className="mt-1.5 text-[15px] leading-snug text-muted">Share it when you apply. You choose what landlords see.</p>

          {/* What the landlord sees */}
          <p className="mt-6 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-faint">
            <Eye size={14} /> What landlords see
          </p>
          <div className="mt-2 overflow-hidden rounded-3xl bg-card">
            <div className="flex items-center gap-3 bg-[linear-gradient(135deg,#123528,#0d1f18)] px-4 py-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-done text-white">
                <Stamp size={22} strokeWidth={2.2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-semibold">{persona.displayName}</span>
                <span className="block text-[13.5px] text-muted">Student, {persona.school}</span>
              </span>
              <span className="shrink-0 rounded-full bg-done px-2.5 py-1 text-[12px] font-semibold uppercase tracking-wide text-white">
                Lease Ready
              </span>
            </div>

            <ul className="divide-y divide-line/60">
              <li className="flex items-center gap-2 px-4 py-3 text-[13.5px] text-done">
                <BadgeCheck size={16} /> Verified Neo account
              </li>
              {facts.map((f) => (
                <li key={f.label} className="flex items-start justify-between gap-3 px-4 py-3">
                  <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[14.5px] text-muted">
                    <Check size={15} className="text-done" strokeWidth={3} />
                    {f.label}
                  </span>
                  <span className="text-right text-[14.5px] font-medium">{f.value}</span>
                </li>
              ))}
              {state.showScoreOnProfile && state.scoreBand && (
                <li className="animate-fade-in flex items-start justify-between gap-3 px-4 py-3">
                  <span className="flex items-center gap-2 text-[14.5px] text-muted">
                    <Check size={15} className="text-done" strokeWidth={3} />
                    Score band
                  </span>
                  <span className="text-right text-[14.5px] font-medium text-done">{state.scoreBand}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Student controls */}
          <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl bg-card px-4 py-3.5">
            <span>
              <span className="block text-[15.5px] font-medium">Show my score band</span>
              <span className="block text-[13px] text-muted">Off by default. Your exact score is never shown.</span>
            </span>
            <Toggle
              label="Show my score band"
              checked={state.showScoreOnProfile}
              onChange={(v) => dispatch({ type: 'setScoreOnProfile', value: v })}
            />
          </div>

          {/* Link */}
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-card px-4 py-3.5">
            <Link2 size={18} className="shrink-0 text-muted" />
            <span className="min-w-0 flex-1 truncate text-[15px] tabular-nums">{renterProfile.link}</span>
            <span className="flex shrink-0 items-center gap-1 text-[12.5px] text-muted">
              <Clock size={13} /> {renterProfile.expiresInDays} days
            </span>
          </div>

          {/* Consent and expiry */}
          <div className="mt-3 flex gap-3 rounded-2xl border border-line px-4 py-3.5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-muted" />
            <p className="text-[13.5px] leading-snug text-muted">
              Shared only with your consent. The link expires in {renterProfile.expiresInDays} days and you can turn it off any time.
              It adds to a landlord&rsquo;s own credit check. It does not replace it.
            </p>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 bg-gradient-to-t from-bg from-70% to-transparent px-5 pb-3 pt-6">
        <button
          type="button"
          onClick={share}
          className={`flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl text-[16px] font-medium transition-colors ${
            copied ? 'bg-done text-white' : 'bg-white text-black'
          }`}
        >
          {copied ? (
            <>
              <Check size={18} strokeWidth={3} /> Link copied
            </>
          ) : (
            <>
              <Copy size={17} /> Share my Renter Profile
            </>
          )}
        </button>
      </div>
    </div>
  );
}

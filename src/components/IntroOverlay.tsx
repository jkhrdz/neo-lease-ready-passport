import { Briefcase, Building2, CircleOff, GraduationCap, House } from 'lucide-react';
import { useDemo } from '../state/DemoContext';
import { persona } from '../data/content';

const ICONS = [GraduationCap, Building2, Briefcase, CircleOff, House];

/** "Meet Jordan": sets the scenario before the demo, so nobody has to type answers on stage. */
export function IntroOverlay() {
  const { state, dispatch } = useDemo();
  if (state.introSeen) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={`Meet ${persona.firstName}`} className="animate-fade-in absolute inset-0 z-[56] flex flex-col bg-bg">
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-[64px]">
        <div className="my-auto py-4">
          <p className="text-[14px] text-muted">Demo scenario</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-[22px] font-semibold text-black">
              {persona.initials}
            </span>
            <span>
              <span className="block text-[30px] font-semibold leading-tight tracking-tight">Meet {persona.firstName}</span>
              <span className="block text-[14.5px] text-muted">{persona.schoolEmail}</span>
            </span>
          </div>

          <ul className="mt-7 divide-y divide-line/60 rounded-2xl bg-card">
            {persona.facts.map((f, i) => {
              const Icon = ICONS[i] ?? House;
              return (
                <li key={f} className="flex items-center gap-3.5 px-4 py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black">
                    <Icon size={19} />
                  </span>
                  <span className="text-[15.5px]">{f}</span>
                </li>
              );
            })}
          </ul>

          <p className="mt-5 text-[14.5px] leading-snug text-muted">
            {persona.firstName} already banks with Neo on the free Essentials plan. Let&rsquo;s see how the Lease Ready Passport gets them ready for their
            first lease.
          </p>
        </div>
      </div>

      <div className="shrink-0 px-5 pb-[34px] pt-3">
        <button
          type="button"
          onClick={() => dispatch({ type: 'dismissIntro' })}
          className="h-[52px] w-full rounded-2xl bg-white text-[16px] font-medium text-black"
        >
          Start demo
        </button>
      </div>
    </div>
  );
}

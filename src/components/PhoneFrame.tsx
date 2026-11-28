import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useDemo } from '../state/DemoContext';

const W = 390;
const H = 844;
const BEZEL = 12;

type Mode = { device: boolean; scale: number };

function getMode(): Mode {
  const params = new URLSearchParams(window.location.search);
  const forceFrame = params.get('frame') === '1';
  const device = !forceFrame && window.innerWidth < 500;
  const fullH = H + BEZEL * 2;
  const fullW = W + BEZEL * 2;
  const scale = Math.min(1, (window.innerHeight - 32) / fullH, (window.innerWidth - 32) / fullW);
  return { device, scale: Math.max(0.5, scale) };
}

const FrameContext = createContext<{ device: boolean }>({ device: false });
export const useFrame = () => useContext(FrameContext);

export function PhoneFrame({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(getMode);
  const { setDemoOpen } = useDemo();

  useEffect(() => {
    const onResize = () => setMode(getMode());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (mode.device) {
    return (
      <FrameContext.Provider value={{ device: true }}>
        <div className="relative h-dvh w-full overflow-hidden bg-bg">{children}</div>
      </FrameContext.Provider>
    );
  }

  const fullW = W + BEZEL * 2;
  const fullH = H + BEZEL * 2;

  return (
    <FrameContext.Provider value={{ device: false }}>
      <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#060a1c] bg-[radial-gradient(ellipse_at_50%_40%,#16204a_0%,#060a1c_70%)]">
        <div style={{ width: fullW * mode.scale, height: fullH * mode.scale }} className="relative">
          <div
            style={{ width: fullW, height: fullH, transform: `scale(${mode.scale})`, padding: BEZEL }}
            className="absolute left-0 top-0 origin-top-left rounded-[64px] bg-[#e9e9ec] shadow-[0_40px_120px_rgba(0,0,0,0.55),inset_0_0_0_2px_#c9c9ce]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[52px] bg-bg ring-[3px] ring-black">
              {children}
              {/* Dynamic island */}
              <div className="pointer-events-none absolute left-1/2 top-[11px] z-[60] h-[34px] w-[122px] -translate-x-1/2 rounded-full bg-black" />
              {/* Home indicator */}
              <div className="pointer-events-none absolute bottom-[8px] left-1/2 z-[60] h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white" />
            </div>
          </div>
        </div>

        {/* Discreet presenter button, outside the phone */}
        <button
          type="button"
          onClick={() => setDemoOpen(true)}
          aria-label="Open demo controls"
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full text-white/25 transition hover:bg-white/10 hover:text-white/70"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>
    </FrameContext.Provider>
  );
}

import {
  Bike,
  Car,
  ChevronRight,
  Clapperboard,
  Coffee,
  Dumbbell,
  Gamepad2,
  Gem,
  Headphones,
  Info,
  Map as MapIcon,
  Pizza,
  Plane,
  Popcorn,
  Search,
  Shapes,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sofa,
  Sparkles,
  SquarePlus,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { useDemo } from '../state/DemoContext';

/** Partner tiles: neutral icons and colours only, never real brand logos. */
type TileDef = { Icon: LucideIcon; bg: string; fg: string };
const ROWS: { title: string; seeAll?: boolean; tiles: TileDef[] }[] = [
  {
    title: 'Canadian Favourites',
    tiles: [
      { Icon: Smartphone, bg: '#2f3a5c', fg: '#ffffff' },
      { Icon: Store, bg: '#ffffff', fg: '#16a34a' },
      { Icon: Dumbbell, bg: '#ffffff', fg: '#7c2d12' },
      { Icon: Popcorn, bg: '#ffffff', fg: '#3b82f6' },
      { Icon: Shirt, bg: '#ffffff', fg: '#111111' },
      { Icon: Coffee, bg: '#ffffff', fg: '#15803d' },
    ],
  },
  {
    title: 'Deals from top brands',
    seeAll: true,
    tiles: [
      { Icon: Bike, bg: '#ffffff', fg: '#111111' },
      { Icon: Sofa, bg: '#ffffff', fg: '#1e3a8a' },
      { Icon: ShoppingBag, bg: '#efe9e4', fg: '#111111' },
      { Icon: Shirt, bg: '#ffffff', fg: '#111111' },
      { Icon: Gem, bg: '#ffffff', fg: '#111111' },
      { Icon: Headphones, bg: '#3f4a2c', fg: '#ffffff' },
    ],
  },
  {
    title: 'Buzzworthy Offers',
    tiles: [
      { Icon: Store, bg: '#d42a1f', fg: '#ffffff' },
      { Icon: ShoppingBag, bg: '#000000', fg: '#ffffff' },
      { Icon: Gamepad2, bg: '#0f1d3d', fg: '#ff4d4d' },
      { Icon: Sofa, bg: '#c4005a', fg: '#ffffff' },
      { Icon: Shirt, bg: '#ffffff', fg: '#111111' },
      { Icon: Pizza, bg: '#ffffff', fg: '#ea580c' },
    ],
  },
];

const CATEGORIES: { name: string; Icon: LucideIcon; color: string }[] = [
  { name: 'Entertainment', Icon: Clapperboard, color: '#e46cf0' },
  { name: 'Food & Drink', Icon: UtensilsCrossed, color: '#ff9a3d' },
  { name: 'Grocery', Icon: ShoppingCart, color: '#8bd13b' },
  { name: 'Health & Wellness', Icon: SquarePlus, color: '#ff6b6b' },
  { name: 'Services', Icon: Shapes, color: '#7b8cff' },
  { name: 'Shopping', Icon: ShoppingBag, color: '#b18cf0' },
  { name: 'Transportation', Icon: Car, color: '#f5c542' },
  { name: 'Travel', Icon: Plane, color: '#5c9dff' },
];

export function Rewards() {
  const { push, openSheet } = useDemo();
  const info = (title: string, body: string) => () => openSheet({ kind: 'info', title, body });

  return (
    <div className="relative">
      {/* Title row */}
      <div className="flex items-center justify-between px-5 pb-4 pt-4">
        <h1 className="text-[28px] font-semibold tracking-tight">Rewards</h1>
        <button type="button" onClick={info('Previewing rewards', 'You are previewing Neo Mastercard rewards. Partner offers apply to purchases made with a Neo Mastercard.')} className="flex h-[38px] items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 text-black">
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">neo</span>
          <span className="text-[15px]">Preview</span>
        </button>
      </div>

      {/* Info banner */}
      <div className="flex items-center gap-3 bg-[#4b5b61] px-5 py-3.5 text-[15px]">
        <Info size={20} className="shrink-0" />
        You&rsquo;re previewing Neo Mastercard rewards.
      </div>

      <div className="px-5 pt-7">
        <h2 className="text-[22px] font-semibold">Neo Mastercard</h2>

        <button type="button" onClick={() => push('rewardsBalance')} className="mt-3 flex w-full items-center justify-between rounded-2xl bg-card px-4 py-4 text-left active:bg-card2">
          <span>
            <span className="block text-[26px] font-bold leading-none tracking-tight">neo</span>
            <span className="mt-1.5 block text-[13px] text-muted">Rewards Cash</span>
          </span>
          <span className="flex items-center gap-2.5">
            <Sparkles size={19} />
            <span className="text-[20px] font-medium tabular-nums">$0.00</span>
            <ChevronRight size={20} className="text-muted" />
          </span>
        </button>

        <button type="button" onClick={info('Boost Level', 'Your Boost Level grows as you use your Neo Mastercard with partners. Higher levels unlock better partner offers.')} className="mt-2.5 flex h-[58px] w-full items-center justify-between rounded-2xl bg-card px-4 text-left active:bg-card2">
          <span className="text-[16px]">Boost Level</span>
          <span className="flex items-center gap-1.5">
            <span className="h-[11px] w-[11px] rounded-full bg-[#5a5f66]" />
            <span className="h-[11px] w-[11px] rounded-full bg-[#5a5f66]" />
            <ChevronRight size={20} className="ml-1 text-muted" />
          </span>
        </button>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-[22px] font-semibold">Offers</h2>
          <button type="button" onClick={info('Explore offers near you', 'Turn on location services to find partners near you on a map.')} aria-label="Map" className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-card2">
            <MapIcon size={18} />
          </button>
        </div>
      </div>

      {/* Partner rows */}
      {ROWS.map((row) => (
        <section key={row.title} className="mt-5">
          <div className="flex items-baseline justify-between px-5">
            <h3 className="text-[16.5px] font-medium">{row.title}</h3>
            {row.seeAll && (
              <button type="button" onClick={info(row.title, 'More partners in this collection appear here, updated every week.')} className="text-[15px] text-link">
                See all
              </button>
            )}
          </div>
          <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
            {row.tiles.map(({ Icon, bg, fg }, i) => (
              <button
                key={i}
                type="button"
                onClick={info('Partner offer', 'Offer details and terms appear here. Offers apply to eligible purchases with a Neo Mastercard.')}
                aria-label="Partner offer"
                className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/10"
                style={{ background: bg, color: fg }}
              >
                <Icon size={26} strokeWidth={2} />
              </button>
            ))}
          </div>
        </section>
      ))}

      {/* Categories */}
      <section className="mt-8 px-5">
        <h3 className="text-[16.5px] font-medium">Explore Categories</h3>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {CATEGORIES.map(({ name, Icon, color }) => (
            <button
              key={name}
              type="button"
              onClick={info(name, `Partners in  appear here, sorted by what is closest to you.`)}
              className="relative h-[58px] rounded-2xl bg-card px-3 pt-2.5 text-left text-[15px]"
            >
              {name}
              <Icon size={20} className="absolute bottom-2.5 right-3" style={{ color }} />
            </button>
          ))}
        </div>
      </section>

      {/* Floating search pill, sits above the tab bar while scrolling */}
      <div className="pointer-events-none sticky bottom-3 mt-6 flex justify-center pb-1">
        <button
          type="button"
          onClick={info('Search', 'Search thousands of partners by name or category.')}
          className="pointer-events-auto flex h-[50px] items-center gap-2.5 rounded-full bg-white px-9 text-[16px] font-medium text-black shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        >
          <Search size={20} strokeWidth={2.4} /> Search
        </button>
      </div>
    </div>
  );
}

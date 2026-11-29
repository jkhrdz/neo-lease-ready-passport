import { DemoProvider, useDemo, type Screen } from './state/DemoContext';
import type { Tab } from './state/demo';
import { PhoneFrame, useFrame } from './components/PhoneFrame';
import { StatusBar } from './components/StatusBar';
import { TabBar } from './components/TabBar';
import { DemoPanel } from './components/DemoPanel';
import { Toast } from './components/Toast';
import { Celebration } from './components/Celebration';
import { IntroOverlay } from './components/IntroOverlay';
import { GlobalSheet } from './components/GlobalSheet';
import { Passport } from './screens/passport/Passport';
import { OpenCard } from './screens/passport/OpenCard';
import { Statement } from './screens/passport/Statement';
import { RenterProfile } from './screens/passport/RenterProfile';
import { RentSplit } from './screens/RentSplit';
import { Memberships, Profile, Refer, RewardsBalance } from './screens/More';
import { Accounts } from './screens/Accounts';
import { ChequingDetail } from './screens/ChequingDetail';
import { Insights } from './screens/Insights';
import { Rewards } from './screens/Rewards';
import { Payments } from './screens/Payments';

const TABS: Record<Tab, () => React.ReactNode> = {
  accounts: () => <Accounts />,
  insights: () => <Insights />,
  passport: () => <Passport />,
  rewards: () => <Rewards />,
  payments: () => <Payments />,
};

const SCREENS: Record<Screen, () => React.ReactNode> = {
  chequing: () => <ChequingDetail />,
  openCard: () => <OpenCard />,
  statement: () => <Statement />,
  renter: () => <RenterProfile />,
  rentSplit: () => <RentSplit />,
  profile: () => <Profile />,
  memberships: () => <Memberships />,
  rewardsBalance: () => <RewardsBalance />,
  refer: () => <Refer />,
};

function Shell() {
  const { state, screen } = useDemo();
  const { device } = useFrame();
  const panelTop = !screen && state.tab === 'insights';

  return (
    <div
      className={`relative flex h-full flex-col text-fg ${panelTop ? 'bg-panel' : 'bg-bg'}`}
      style={device ? { paddingTop: 'calc(env(safe-area-inset-top) + 10px)' } : undefined}
    >
      {!device && <StatusBar tone={panelTop ? 'panel' : 'bg'} />}
      <main
        key={screen ?? state.tab}
        className={`no-scrollbar flex-1 overflow-y-auto bg-bg overscroll-contain pb-6 ${screen ? 'animate-push-in' : 'animate-screen-in'}`}
      >
        {screen ? SCREENS[screen]() : TABS[state.tab]()}
      </main>
      <TabBar />
      <Toast />
      {/* Sheets portal in here so they cover the whole phone screen */}
      <div id="overlay-root" />
      <GlobalSheet />
      <Celebration />
      <IntroOverlay />
      <DemoPanel />
    </div>
  );
}

export default function App() {
  return (
    <DemoProvider>
      <PhoneFrame>
        <Shell />
      </PhoneFrame>
    </DemoProvider>
  );
}

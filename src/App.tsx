import { DemoProvider, useDemo } from './state/DemoContext';
import type { Tab } from './state/demo';
import { PhoneFrame, useFrame } from './components/PhoneFrame';
import { StatusBar } from './components/StatusBar';
import { TabBar } from './components/TabBar';
import { DemoPanel } from './components/DemoPanel';
import { Placeholder } from './screens/Placeholder';

const SCREENS: Record<Tab, () => React.ReactNode> = {
  accounts: () => <Placeholder title="Accounts" section="A2" />,
  insights: () => <Placeholder title="Insights" section="A3" />,
  passport: () => <Placeholder title="Passport" section="B1" />,
  rewards: () => <Placeholder title="Rewards" section="A4" />,
  payments: () => <Placeholder title="Payments" section="A5" />,
};

function Shell() {
  const { state } = useDemo();
  const { device } = useFrame();

  return (
    <div className="flex h-full flex-col bg-bg text-fg" style={device ? { paddingTop: 'env(safe-area-inset-top)' } : undefined}>
      {!device && <StatusBar />}
      <main key={state.tab} className="no-scrollbar animate-screen-in flex-1 overflow-y-auto overscroll-contain pb-6">
        {SCREENS[state.tab]()}
      </main>
      <TabBar />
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

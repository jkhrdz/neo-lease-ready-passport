import { useDemo } from '../state/DemoContext';

export function Toast() {
  const { toast } = useDemo();
  if (!toast) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[104px] z-40 flex justify-center px-6">
      <div role="status" className="animate-fade-in rounded-full bg-white px-4 py-2.5 text-[14px] font-medium text-black shadow-lg">
        {toast}
      </div>
    </div>
  );
}

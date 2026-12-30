import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, BarChart3, Users } from 'lucide-react';
import { WorkflowPanels } from './components/WorkflowPanels';
import { CrmAnalyticsView } from './components/CrmAnalyticsView';
import { ClipperPoolView } from './components/ClipperPoolView';

type KliporaTab = 'workflow' | 'analytics' | 'clippers';

export default function App() {
  const [tab, setTab] = useState<KliporaTab>('workflow');
  const [repeatOrdersCount, setRepeatOrdersCount] = useState(4);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  return (
    <div className="min-h-screen bg-[#F3F6FB] flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-klipora.png"
              alt="KLIPORA Logo"
              className="w-9 h-9 rounded-xl object-contain bg-[#0B3B70]/5 p-0.5"
            />
            <div>
              <span className="block text-[17px] font-extrabold tracking-tight text-[#0B3B70] leading-none">
                KLIPORA
              </span>
              <span className="text-[10.5px] font-semibold text-slate-400">
                Curated Video Clipping & CRM Platform
              </span>
            </div>
          </div>

          <nav className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-2xl">
            {(
              [
                { id: 'workflow', label: '3-Panel Workflow', icon: LayoutGrid },
                { id: 'analytics', label: 'CLV & Unit Econ', icon: BarChart3 },
                { id: 'clippers', label: 'Clipper Pool', icon: Users },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B3B70] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0B3B70]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4"
          >
            <div className="bg-[#0B3B70] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-xl text-center">
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {tab === 'workflow' && (
              <WorkflowPanels
                repeatOrdersCount={repeatOrdersCount}
                onRepeatOrder={() => {
                  setRepeatOrdersCount((c) => c + 1);
                  showToast('Repeat Order 1-Klik tercatat! Brand Style Memory otomatis diterapkan.');
                }}
                onNotify={showToast}
              />
            )}
            {tab === 'analytics' && <CrmAnalyticsView repeatOrdersCount={repeatOrdersCount} />}
            {tab === 'clippers' && (
              <ClipperPoolView
                onAssign={(name) =>
                  showToast(`Brief NDA berhasil di-assign ke ${name} dengan proteksi Escrow!`)
                }
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

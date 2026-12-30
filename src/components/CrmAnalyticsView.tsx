import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, AlertTriangle, CheckCircle2, Layers } from 'lucide-react';

interface CrmAnalyticsViewProps {
  repeatOrdersCount: number;
}

function formatIDR(n: number) {
  const sign = n < 0 ? '-' : '';
  return sign + 'Rp' + Math.abs(Math.round(n)).toLocaleString('id-ID');
}

export function CrmAnalyticsView({ repeatOrdersCount }: CrmAnalyticsViewProps) {
  const [packagePrice, setPackagePrice] = useState(150000);
  const [takeRateMode, setTakeRateMode] = useState<'managed' | 'marketplace'>('managed');
  const [ordersPerYear, setOrdersPerYear] = useState(Math.max(4, repeatOrdersCount));

  // Real Klipora Unit Economics from Final CRM Report:
  // Pilot Managed (33.3%): Gross Margin Rp50.000, Variable Ops+QC Rp23.200 -> CM1 Rp26.800, CAC Rp10.000 -> CM2 Rp16.800
  // Marketplace 20% too early at Rp150k: Gross Rp30.000 - Rp23.200 = CM1 Rp6.800 - CAC Rp10.000 = CM2 -Rp3.200!
  const takeRate = takeRateMode === 'managed' ? 1 / 3 : 0.2;
  const grossMargin = Math.round(packagePrice * takeRate);
  const clipperFee = packagePrice - grossMargin;
  const variableQcOps = 23200;
  const cac = 10000;
  const cm1 = grossMargin - variableQcOps;
  const cm2 = cm1 - cac;
  const netClvAnnual = cm1 * ordersPerYear - cac;
  const ltvCacRatio = cac > 0 ? (netClvAnnual / cac).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          CRM Unit Economics & Net CLV Simulator
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Simulasi interaktif berbasis data Laporan Akhir CRM Klipora — uji sensitivitas Take Rate
          33,3% (Pilot Terkelola) vs 20% (Marketplace) & dampak Repeat Order terhadap Net CLV.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 bg-white rounded-[24px] p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-5">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#0B3B70]" /> Parameter Simulasi
          </h2>

          <div>
            <span className="block text-xs font-bold text-slate-700 mb-2">Model Take Rate</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTakeRateMode('managed')}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  takeRateMode === 'managed'
                    ? 'bg-[#0B3B70] text-white border-[#0B3B70]'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <span className="block text-xs font-extrabold">Pilot Terkelola</span>
                <span className="text-[10.5px] opacity-80">Take Rate 33,3%</span>
              </button>
              <button
                type="button"
                onClick={() => setTakeRateMode('marketplace')}
                className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                  takeRateMode === 'marketplace'
                    ? 'bg-[#0B3B70] text-white border-[#0B3B70]'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <span className="block text-xs font-extrabold">Marketplace Dini</span>
                <span className="text-[10.5px] opacity-80">Take Rate 20%</span>
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <span className="text-slate-600">Harga Paket (5 Klip)</span>
              <span className="text-[#0B3B70]">{formatIDR(packagePrice)}</span>
            </div>
            <input
              type="range"
              min={150000}
              max={500000}
              step={25000}
              value={packagePrice}
              onChange={(e) => setPackagePrice(Number(e.target.value))}
              className="w-full accent-[#0B3B70] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Rp150rb (Safe-Trial)</span>
              <span>Rp500rb (Growth Retainer)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <span className="text-slate-600">Frekuensi Repeat Order / Tahun</span>
              <span className="text-[#0B3B70]">{ordersPerYear}× / tahun</span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              value={ordersPerYear}
              onChange={(e) => setOrdersPerYear(Number(e.target.value))}
              className="w-full accent-[#0B3B70] cursor-pointer"
            />
          </div>

          <div
            className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2 ${
              cm2 >= 0
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            {cm2 >= 0 ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>
              {cm2 >= 0
                ? `Disiplin ekonomi terpenuhi! CM2 positif (${formatIDR(cm2)}/paket) pada biaya tercatat.`
                : `Peringatan Sensitivitas: Take Rate 20% pada ${formatIDR(
                    packagePrice
                  )} menghasilkan CM2 negatif (${formatIDR(
                    cm2
                  )}). Tunda transisi marketplace sampai volume / harga paket naik!`}
            </span>
          </div>
        </div>

        {/* Live Output Metrics */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <MetricTile label="Fee Clipper" value={formatIDR(clipperFee)} sub="Escrow Supply" />
            <MetricTile label="Gross Margin" value={formatIDR(grossMargin)} sub={`${Math.round(takeRate * 100)}% Take Rate`} />
            <MetricTile
              label="CM1 / Paket"
              value={formatIDR(cm1)}
              sub="Setelah QC & Ops Rp23,2rb"
            />
            <MetricTile
              label="CM2 / Paket"
              value={formatIDR(cm2)}
              sub="Setelah CAC Rp10rb"
              tone={cm2 >= 0 ? 'good' : 'bad'}
            />
            <MetricTile
              label="Net CLV (1 Tahun)"
              value={formatIDR(netClvAnnual)}
              sub={`${ordersPerYear}× order/tahun`}
              tone={netClvAnnual >= 0 ? 'primary' : 'bad'}
            />
            <MetricTile label="LTV : CAC Ratio" value={`${ltvCacRatio}×`} sub="Target ≥ 3×" />
          </div>

          {/* Safe-Trial Pilot Funnel & IDIC Loop */}
          <div className="bg-white rounded-[24px] p-5 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#0B3B70]" /> Safe-Trial Pilot Funnel (4 Minggu) & IDIC Loop
            </h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { stage: 'Prospek Relevan', num: '40', pct: '100%' },
                { stage: 'Paket Lunas (L3)', num: '12', pct: '30%' },
                { stage: 'Selesai & QC Pass (L4)', num: '10', pct: '83% finish' },
              ].map((s) => (
                <motion.div
                  key={s.stage}
                  whileHover={{ y: -2 }}
                  className="p-3.5 rounded-2xl bg-[#F4F8FD] border border-blue-100"
                >
                  <span className="block text-2xl font-extrabold text-[#0B3B70]">{s.num}</span>
                  <span className="block text-[11px] font-bold text-slate-700 mt-0.5">{s.stage}</span>
                  <span className="text-[10px] font-semibold text-[#2563EB]">{s.pct}</span>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {[
                { k: 'Identify', d: 'Profiling bisnis/institusi & kebutuhan privasi' },
                { k: 'Differentiate', d: 'Event-based vs Growth Retainer rutin' },
                { k: 'Interact', d: 'Guided Brief + Preview Gate 2 klip' },
                { k: 'Customize', d: 'Brand Style Memory → Repeat 1-Klik' },
              ].map((i) => (
                <div key={i.k} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-extrabold text-[#0B3B70] flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {i.k}
                  </span>
                  <p className="text-[10.5px] text-slate-500 mt-1 leading-snug">{i.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricTile({
  label,
  value,
  sub,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  sub: string;
  tone?: 'neutral' | 'good' | 'bad' | 'primary';
}) {
  const valueColor = {
    neutral: 'text-slate-900',
    good: 'text-emerald-600',
    bad: 'text-rose-600',
    primary: 'text-[#0B3B70]',
  }[tone];

  return (
    <div className="bg-white rounded-[20px] p-4 border border-slate-200/80 shadow-2xs">
      <span className="block text-[11px] font-semibold text-slate-400">{label}</span>
      <span className={`block text-lg sm:text-xl font-extrabold mt-1 ${valueColor}`}>{value}</span>
      <span className="block text-[10.5px] text-slate-400 mt-0.5">{sub}</span>
    </div>
  );
}

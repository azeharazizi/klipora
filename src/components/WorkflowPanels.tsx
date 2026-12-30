import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Link2,
  Zap,
  CalendarClock,
  Lock,
  Play,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface WorkflowPanelsProps {
  repeatOrdersCount: number;
  onRepeatOrder: () => void;
  onNotify: (msg: string) => void;
}

const QC_ITEMS = [
  { id: 'konteks', label: 'Konteks & Hook 3 Detik' },
  { id: 'emiten', label: 'Akurasi Istilah & Data' },
  { id: 'banner', label: 'Banner & Brand Style' },
  { id: 'privasi', label: 'Privasi & Blur Aman (NDA)' },
  { id: 'subtitle', label: 'Subtitle & Audio Jernih' },
];

export function WorkflowPanels({
  repeatOrdersCount,
  onRepeatOrder,
  onNotify,
}: WorkflowPanelsProps) {
  const [videoUrl, setVideoUrl] = useState('https://youtube.com/watch?v=klipora-finance-live');
  const [priority, setPriority] = useState<'urgent' | 'evergreen'>('urgent');
  const [privacyNda, setPrivacyNda] = useState(true);
  const [visualStyle, setVisualStyle] = useState('Banner Finansial Modern');
  const [duration, setDuration] = useState<'30–60 dtk' | '61–75 dtk' | '76–90 dtk'>('30–60 dtk');
  const [qcChecks, setQcChecks] = useState<Record<string, boolean>>({
    konteks: true,
    emiten: true,
    banner: true,
    privasi: true,
    subtitle: true,
  });
  const [approved, setApproved] = useState(false);

  const passedCount = Object.values(qcChecks).filter(Boolean).length;
  const qcScore = Math.round(52 + (passedCount / QC_ITEMS.length) * 40);
  const isQcPassed = qcScore >= 80;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF3FE] text-[#0B3B70] text-xs font-extrabold">
            <ShieldCheck className="w-3.5 h-3.5" /> Safe-Trial Pilot · Rp150.000 / 5 Klip Siap Tayang
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
            Three-Panel Curation & Human QC Workflow
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Dari Structured Brief ber-NDA → Preview Gate 2 Klip Perdana → Brand Style Memory untuk
            Repeat Order 1-Klik.
          </p>
        </div>
      </div>

      {/* Exact 3-Panel SaaS Layout matching Three-Panel SaaS Dashboard Workflow.png! */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* PANEL 1/3: Structured Brief */}
        <section className="bg-white rounded-[24px] overflow-hidden border border-slate-200/80 shadow-[0_10px_28px_rgba(11,59,112,0.06)] flex flex-col">
          <div className="bg-[#0B3B70] text-white px-5 py-3 flex items-center justify-between">
            <span className="text-xs font-extrabold">1/3 · Structured Brief</span>
            <div className="w-20 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div className="w-1/3 h-full bg-sky-300 rounded-full" />
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Structured Brief</h2>
              <p className="text-xs text-slate-400">Lengkapi detail proyek untuk hasil terbaik</p>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#0B3B70]" /> Link Video Mentah
              </label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-700 outline-none focus:border-[#0B3B70]"
              />
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">
                Pilih Jalur Prioritas
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPriority('urgent')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    priority === 'urgent'
                      ? 'bg-[#EBF3FE] border-[#2563EB] text-[#0B3B70]'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <Zap className="w-4 h-4 text-[#2563EB] mb-1" />
                  <span className="block text-xs font-extrabold">Urgent Live</span>
                  <span className="text-[10.5px] opacity-75">12 Jam</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPriority('evergreen')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    priority === 'evergreen'
                      ? 'bg-[#EBF3FE] border-[#2563EB] text-[#0B3B70]'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <CalendarClock className="w-4 h-4 text-slate-500 mb-1" />
                  <span className="block text-xs font-extrabold">Evergreen</span>
                  <span className="text-[10.5px] opacity-75">48 Jam</span>
                </button>
              </div>
            </div>

            {/* Privacy Pool NDA */}
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 cursor-pointer">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#0B3B70]" />
                <div>
                  <span className="block text-xs font-extrabold text-slate-800">
                    Privacy Pool (NDA)
                  </span>
                  <span className="text-[10.5px] text-slate-400">
                    Akses terbatas hanya clipper terkurasi
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={privacyNda}
                onChange={(e) => setPrivacyNda(e.target.checked)}
                className="w-4 h-4 accent-[#0B3B70]"
              />
            </label>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Preferensi Visual
              </label>
              <select
                value={visualStyle}
                onChange={(e) => setVisualStyle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold bg-white outline-none focus:border-[#0B3B70]"
              >
                <option>Banner Finansial Modern</option>
                <option>Warm Education (PAUD / Institusi)</option>
                <option>Tech & Podcast Minimalist</option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-1.5">Durasi Klip</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['30–60 dtk', '61–75 dtk', '76–90 dtk'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                      duration === d
                        ? 'bg-[#EBF3FE] border-[#2563EB] text-[#0B3B70]'
                        : 'bg-white border-slate-200 text-slate-500'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onNotify(`Brief (${priority === 'urgent' ? '12 Jam' : '48 Jam'}, ${duration}) terkirim ke Preview Gate!`)
              }
              className="mt-auto w-full py-3 rounded-xl bg-[#0B3B70] hover:bg-[#0E4D92] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Lanjut ke Preview <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* PANEL 2/3: Preview Gate & 7-Point Human QC */}
        <section className="bg-white rounded-[24px] overflow-hidden border border-slate-200/80 shadow-[0_10px_28px_rgba(11,59,112,0.06)] flex flex-col">
          <div className="bg-[#0B3B70] text-white px-5 py-3 flex items-center justify-between">
            <span className="text-xs font-extrabold">2/3 · Preview Gate</span>
            <div className="w-20 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div className="w-2/3 h-full bg-sky-300 rounded-full" />
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Preview Gate</h2>
              <p className="text-xs text-slate-400">Tinjau 2 sampel klip perdana & hasil Human QC</p>
            </div>

            {/* Video Preview Mockup */}
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-[#0B3B70] to-slate-800 h-36 flex flex-col items-center justify-center text-white overflow-hidden">
              <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>
              <span className="text-[11px] font-bold text-sky-200 mt-2">
                Clip #1 · {visualStyle} ({duration})
              </span>
              <span className="absolute bottom-2 left-3 text-[10px] font-mono text-white/75">
                0:00 / 0:45
              </span>
              {privacyNda && (
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/50 text-[9.5px] font-bold text-emerald-300">
                  🔒 NDA Protected
                </span>
              )}
            </div>

            {/* Live QC Score Banner */}
            <div
              className={`rounded-2xl px-4 py-3 flex items-center justify-center gap-2.5 border ${
                isQcPassed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-lg font-extrabold">{qcScore} / 100</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold ${
                  isQcPassed ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                }`}
              >
                {isQcPassed ? 'Lulus QC' : 'Perlu Revisi'}
              </span>
            </div>

            {/* Interactive Human QC Checklist */}
            <div className="space-y-2">
              <span className="block text-xs font-extrabold text-slate-700">
                Detail Penilaian Human QC (Klik untuk simulasi)
              </span>
              {QC_ITEMS.map((item) => {
                const checked = qcChecks[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setQcChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="w-full flex items-center justify-between py-1.5 px-2.5 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <CheckCircle2
                      className={`w-4 h-4 ${checked ? 'text-emerald-600' : 'text-slate-300'}`}
                    />
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setApproved(true);
                onNotify('Preview Gate disetujui! Escrow berlanjut ke produksi 4 klip sisa.');
              }}
              className="mt-auto w-full py-3 rounded-xl bg-[#0B3B70] hover:bg-[#0E4D92] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {approved ? 'Disetujui · 4 Klip Diproses ✓' : 'Setujui & Lanjut 4 Klip Lainnya →'}
            </motion.button>
          </div>
        </section>

        {/* PANEL 3/3: Brand Style Memory & Recap */}
        <section className="bg-white rounded-[24px] overflow-hidden border border-slate-200/80 shadow-[0_10px_28px_rgba(11,59,112,0.06)] flex flex-col">
          <div className="bg-[#0B3B70] text-white px-5 py-3 flex items-center justify-between">
            <span className="text-xs font-extrabold">3/3 · Brand Style Memory</span>
            <div className="w-20 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div className="w-full h-full bg-emerald-400 rounded-full" />
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Brand Style Memory & Recap</h2>
              <p className="text-xs text-slate-400">Ringkasan performa & preferensi tersimpan</p>
            </div>

            {/* Saved Brand Profile */}
            <div className="p-3.5 rounded-2xl bg-[#F4F8FD] border border-blue-100 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0B3B70]">Profil Gaya Tersimpan</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">
                  Aktif
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Gaya: <strong>{visualStyle}</strong>
              </p>
              <p className="text-xs text-slate-600">Warna: Navy & Gold · Tone: Profesional</p>
            </div>

            {/* Performance Metrics */}
            <div>
              <span className="text-xs font-extrabold text-slate-700 inline-flex items-center gap-1.5 mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-[#0B3B70]" /> Ringkasan Performa
              </span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="block text-base font-extrabold text-slate-900">248K</span>
                  <span className="block text-[9.5px] text-slate-400">Total Views</span>
                  <span className="text-[10px] font-bold text-emerald-600">↑ +32%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="block text-base font-extrabold text-slate-900">12,8%</span>
                  <span className="block text-[9.5px] text-slate-400">Engagement</span>
                  <span className="text-[10px] font-bold text-emerald-600">↑ +1,1%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="block text-base font-extrabold text-slate-900">4,9/5</span>
                  <span className="block text-[9.5px] text-slate-400">Rating Klip</span>
                  <span className="text-[10px] font-bold text-emerald-600">↑ +0,2</span>
                </div>
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="p-3.5 rounded-2xl bg-[#EBF3FE] border border-blue-200/70 flex items-start gap-2.5 text-xs text-[#0B3B70]">
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#2563EB]" />
              <div>
                <strong className="block">Rekomendasi Retensi IDIC</strong>
                <span className="text-slate-600">
                  Style Memory mengurangi waktu brief hingga 70%. Pesan ulang 1-klik untuk menjaga
                  konsistensi upload! ({repeatOrdersCount}× repeat order tercatat)
                </span>
              </div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onRepeatOrder}
              className="mt-auto w-full py-3 rounded-xl bg-[#0B3B70] hover:bg-[#0E4D92] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Pesan Ulang 1-Klik (Kirim Link Baru)
            </motion.button>
          </div>
        </section>
      </div>
    </div>
  );
}

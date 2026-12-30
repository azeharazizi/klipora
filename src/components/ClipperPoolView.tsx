import { ShieldCheck, Star, Lock, Wallet } from 'lucide-react';

const CLIPPERS = [
  {
    name: 'Muthia R.',
    initials: 'MR',
    specialty: 'Finance, Saham & Edukasi Bisnis',
    qcScore: 95,
    completed: 18,
    ndaVerified: true,
    escrowStatus: 'Escrow Active · Rp100rb/paket',
  },
  {
    name: 'Shafira A.',
    initials: 'SA',
    specialty: 'Institusi Pendidikan, PAUD & Event (Privacy Blur)',
    qcScore: 94,
    completed: 14,
    ndaVerified: true,
    escrowStatus: 'Escrow Active · Rp100rb/paket',
  },
  {
    name: 'Farrel D.',
    initials: 'FD',
    specialty: 'Podcast Panjang & Tech Founder Clips',
    qcScore: 91,
    completed: 22,
    ndaVerified: true,
    escrowStatus: 'Escrow Active · Rp100rb/paket',
  },
  {
    name: 'Dimas K.',
    initials: 'DK',
    specialty: 'Video Commerce, TikTok Reels & Hooks',
    qcScore: 93,
    completed: 16,
    ndaVerified: true,
    escrowStatus: 'Escrow Active · Rp100rb/paket',
  },
];

export function ClipperPoolView({ onAssign }: { onAssign: (name: string) => void }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Curated Clipper Pool & Escrow Protection
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          10 clipper terkurasi ber-NDA dengan standar 7-Point Human QC dan kepastian pembayaran
          Escrow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CLIPPERS.map((c) => (
          <div
            key={c.name}
            className="bg-white rounded-[22px] p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0B3B70] text-white font-extrabold flex items-center justify-center shrink-0">
                  {c.initials}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">{c.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{c.specialty}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                      <ShieldCheck className="w-3 h-3" /> QC Avg {c.qcScore}/100
                    </span>
                    {c.ndaVerified && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EBF3FE] text-[#0B3B70] text-[10px] font-extrabold">
                        <Lock className="w-3 h-3" /> NDA Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-amber-500 shrink-0">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> 4.9
              </span>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1">
                <Wallet className="w-3.5 h-3.5 text-[#0B3B70]" /> {c.escrowStatus}
              </span>
              <button
                type="button"
                onClick={() => onAssign(c.name)}
                className="px-4 py-2 rounded-full bg-[#0B3B70] hover:bg-[#0E4D92] text-white text-xs font-extrabold cursor-pointer"
              >
                Assign Brief
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

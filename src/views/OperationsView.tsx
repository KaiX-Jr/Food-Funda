import React, { useState } from 'react';
import { ScanItem, NGOItem } from '../types';
import { PhotoCaptureModal } from '../components/PhotoCaptureModal';
import { RealtimeMap } from '../components/RealtimeMap';
import { ShimmerButton } from '../components/ui/ShimmerButton';
import { RainbowButton } from '../components/ui/RainbowButton';
import { BentoCard } from '../components/ui/BentoCard';
import { 
  Camera, 
  Trash2, 
  TrendingUp, 
  Sparkles, 
  Download, 
  UtensilsCrossed, 
  CheckCircle2, 
  AlertCircle,
  BarChart2,
  Clock,
  ArrowUpRight
} from 'lucide-react';

interface OperationsViewProps {
  scans: ScanItem[];
  onAddScan: (item: ScanItem) => void;
  onOpenAnalytics: () => void;
}

export const OperationsView: React.FC<OperationsViewProps> = ({
  scans,
  onAddScan,
  onOpenAnalytics,
}) => {
  const [modalType, setModalType] = useState<'prep' | 'waste' | null>(null);
  const [opNgos, setOpNgos] = useState<NGOItem[]>([]);
  const [selectedNgo, setSelectedNgo] = useState<NGOItem | null>(null);

  const handleExportReport = () => {
    window.open("/api/export-report", "_blank");
  };

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 animate-fadeIn text-white">
      
      {/* Top Telemetry Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Kitchen Telemetry Hub
            </span>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Kitchen Operations
          </h1>
          <p className="font-body text-slate-300 mt-1 text-sm md:text-base font-light">
            Real-time optical tray capture, AI inventory detection, and dispatch sync.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportReport}
            className="glass-card px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-slate-200 hover:text-white hover:border-white/20 transition-all flex items-center gap-2 shadow-lg"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export Shift Report</span>
          </button>

          <RainbowButton 
            onClick={() => setModalType('prep')}
            className="h-10 px-5 text-xs font-bold"
          >
            <Camera className="w-4 h-4 mr-1.5" />
            Quick Tray Scan
          </RainbowButton>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Intake Actions & AI Forecast */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Section: Intake Scanning Cards */}
          <div className="glass-card p-6 border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-headline text-xl font-bold text-white">Shift Intake & Plate Scan</h2>
                  <p className="text-xs text-slate-400">AI camera ingestion and leftover weight analysis</p>
                </div>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                CAM 01 & 02 ONLINE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Prep Volume Card */}
              <div 
                onClick={() => setModalType('prep')}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl hover:border-emerald-400/50 hover:bg-slate-900/90 transition-all duration-300 cursor-pointer shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4 text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-transform">
                  <UtensilsCrossed className="w-7 h-7" />
                </div>
                <h3 className="font-headline text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Capture Prep Volume
                </h3>
                <p className="text-xs text-slate-300 mt-1 mb-5 leading-relaxed">
                  Log prepared pots, gastro trays, and batch volumes before service starts.
                </p>
                <ShimmerButton className="w-full py-2.5 text-xs font-semibold" shimmerColor="#34d399">
                  <span>Open Prep Scanner</span>
                </ShimmerButton>
              </div>

              {/* Plate Waste Card */}
              <div 
                onClick={() => setModalType('waste')}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl hover:border-rose-400/50 hover:bg-slate-900/90 transition-all duration-300 cursor-pointer shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mb-4 text-rose-400 group-hover:scale-110 group-hover:bg-rose-500/20 transition-transform">
                  <Trash2 className="w-7 h-7" />
                </div>
                <h3 className="font-headline text-lg font-bold text-white group-hover:text-rose-300 transition-colors">
                  Track Plate Returns
                </h3>
                <p className="text-xs text-slate-300 mt-1 mb-5 leading-relaxed">
                  Scan return stations to compute exact consumer leftovers and recipe waste.
                </p>
                <button className="w-full py-2.5 rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-slate-200 hover:bg-rose-500/10 hover:border-rose-500/40 hover:text-rose-300 transition-all">
                  Capture Return Tray
                </button>
              </div>

            </div>
          </div>

          {/* Section: Live Demand Prediction & Dispatch Radar */}
          <div className="glass-card overflow-hidden border-white/10">
            <div className="grid md:grid-cols-12">
              
              {/* Left Insight */}
              <div className="md:col-span-6 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-emerald-400 animate-spin-around" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                      Neural Batch Planner
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl font-bold text-white mb-2">
                    Tomorrow's Demand Forecast
                  </h3>

                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
                      85%
                    </span>
                    <span className="text-xs text-slate-400 font-medium">of standard capacity</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    Predictive models detect lower footfall due to upcoming holidays. Recommending batch reduction of rice and bread items by 15% to prevent overproduction.
                  </p>
                </div>

                <button
                  onClick={onOpenAnalytics}
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors w-fit pt-2"
                >
                  <span>Open Full Predictive Simulator</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right Radar Map */}
              <div className="md:col-span-6 h-72 md:h-auto min-h-[300px] bg-slate-950/80 relative">
                <RealtimeMap
                  ngos={opNgos}
                  selectedNgo={selectedNgo}
                  onSelectNgo={(ngo) => setSelectedNgo(ngo)}
                  onNearbyNgosFetched={(fetched) => {
                    setOpNgos(fetched);
                    if (fetched.length > 0 && !selectedNgo) {
                      setSelectedNgo(fetched[0]);
                    }
                  }}
                />
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Live Shift Telemetry & Recent Logs */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Quick Impact Counters */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-2">
                <UtensilsCrossed className="w-5 h-5 text-emerald-400" />
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">+12%</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">240</div>
              <div className="text-xs text-slate-400 mt-0.5">Meals Prepared</div>
            </div>

            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-2">
                <Trash2 className="w-5 h-5 text-teal-400" />
                <span className="text-[10px] font-bold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded-full">-5%</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">18.4 <span className="text-sm font-normal text-slate-400">kg</span></div>
              <div className="text-xs text-slate-400 mt-0.5">Waste Diverted</div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="glass-card p-6 flex flex-col flex-grow">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <h3 className="font-headline font-bold text-base text-white">Recent Vision Scans</h3>
              </div>
              <button
                onClick={onOpenAnalytics}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                All Logs
              </button>
            </div>

            <div className="flex flex-col gap-3 overflow-y-auto max-h-[420px] pr-1">
              {scans.map((scan) => (
                <div
                  key={scan.id}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/30 hover:bg-white/[0.06] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-900 overflow-hidden shrink-0 flex items-center justify-center border border-white/10">
                    {scan.imageUrl ? (
                      <img src={scan.imageUrl} alt={scan.title} className="w-full h-full object-cover" />
                    ) : (
                      <BarChart2 className="w-5 h-5 text-emerald-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-xs text-white truncate">{scan.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{scan.timeAgo} • {scan.source}</p>
                    <span
                      className={`inline-block mt-2 px-2.5 py-0.5 text-[10px] rounded-full font-mono font-semibold ${
                        scan.badgeType === 'warning'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : scan.badgeType === 'nominal'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      }`}
                    >
                      {scan.badgeText}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Modal for capturing photo */}
      {modalType && (
        <PhotoCaptureModal
          type={modalType}
          isOpen={!!modalType}
          onClose={() => setModalType(null)}
          onAddScan={onAddScan}
        />
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { AppView, NGOItem } from '../types';
import { RealtimeMap } from '../components/RealtimeMap';
import { ShimmerButton } from '../components/ui/ShimmerButton';
import { RainbowButton } from '../components/ui/RainbowButton';
import { InteractiveHoverButton } from '../components/ui/InteractiveHoverButton';
import { BentoCard } from '../components/ui/BentoCard';
import { NumberTicker } from '../components/ui/NumberTicker';
import { useAnimeInView } from '../lib/useAnimeScroll';
import { 
  Sparkles, 
  Eye, 
  TrendingDown, 
  MapPin, 
  ShieldCheck, 
  Activity, 
  Zap, 
  Leaf, 
  CheckCircle2, 
  ArrowRight,
  Globe2,
  Clock
} from 'lucide-react';

interface SolutionViewProps {
  setActiveView: (view: AppView) => void;
}

export const SolutionView: React.FC<SolutionViewProps> = ({ setActiveView }) => {
  const [solutionNgos, setSolutionNgos] = useState<NGOItem[]>([]);
  const [selectedNgo, setSelectedNgo] = useState<NGOItem | null>(null);
  const [activeTab, setActiveTab] = useState<'cv' | 'ml' | 'geo'>('cv');

  // Anime.js Stagger In-view Refs
  const statsRef = useAnimeInView({ delay: 100, stagger: 120 });
  const bentoRef = useAnimeInView({ delay: 150, stagger: 150 });
  const sdgRef = useAnimeInView({ delay: 100, stagger: 150 });

  return (
    <div className="flex-grow w-full text-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10 text-center">
          
          {/* Animated Hero Badge */}
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)] animate-float">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin-around" />
            <span>Next-Gen EcoLogic Intelligence Platform</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </div>
          
          {/* Headline */}
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 max-w-5xl mx-auto leading-[1.1] tracking-tight">
            Stop Food Waste with <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-200 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(16,185,129,0.3)]">
              Autonomous Intelligence
            </span>
          </h1>

          <p className="font-body text-base md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            FoodFunda bridges the gap between prep overproduction and uncoordinated surplus—combining real-time computer vision, predictive demand forecasting, and sub-minute spatial food rescue.
          </p>

          {/* Action Buttons Suite */}
          <div className="flex flex-wrap justify-center items-center gap-4 mb-16">
            <RainbowButton onClick={() => setActiveView('login')} className="h-12 px-8 text-sm font-bold shadow-2xl">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </RainbowButton>

            <ShimmerButton
              onClick={() => setActiveView('operations')}
              className="h-12 px-7 text-sm font-semibold bg-slate-900/80 border-emerald-500/30"
              shimmerColor="#34d399"
            >
              <span className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Live Kitchen Demo
              </span>
            </ShimmerButton>

            <InteractiveHoverButton
              onClick={() => setActiveView('analytics')}
              text="View Impact Metrics"
              className="h-12 text-sm"
            />
          </div>

          {/* 2. REAL-TIME STATS TICKER (Anime.js Count-Up) */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-6 border-t border-white/10"
          >
            <div className="glass-card p-4 sm:p-6 text-center group hover:border-emerald-500/40 transition-all">
              <div className="text-2xl sm:text-4xl font-extrabold text-emerald-400 mb-1">
                <NumberTicker value={14200} prefix="" suffix="+" />
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">Meals Rescued</div>
            </div>

            <div className="glass-card p-4 sm:p-6 text-center group hover:border-teal-500/40 transition-all">
              <div className="text-2xl sm:text-4xl font-extrabold text-teal-300 mb-1">
                <NumberTicker value={38.4} decimals={1} suffix="%" />
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">Waste Reduction</div>
            </div>

            <div className="glass-card p-4 sm:p-6 text-center group hover:border-cyan-500/40 transition-all">
              <div className="text-2xl sm:text-4xl font-extrabold text-cyan-300 mb-1">
                <NumberTicker value={24} suffix=" mins" />
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">Avg Dispatch Time</div>
            </div>

            <div className="glass-card p-4 sm:p-6 text-center group hover:border-indigo-500/40 transition-all">
              <div className="text-2xl sm:text-4xl font-extrabold text-indigo-300 mb-1">
                <NumberTicker value={8250} prefix="" suffix=" kg" />
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">CO₂ Prevented</div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE LIVE PLATFORM DEMO TAB */}
      <section className="py-16 md:py-24 border-y border-white/10 bg-slate-950/40 backdrop-blur-2xl relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Interactive Telemetry
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
              Real-Time Surplus Dispatch & Geospatial Radar
            </h2>
            <p className="font-body text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
              Explore how FoodFunda automatically pairs kitchen leftovers with verified NGOs within the critical perishable food safety window.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Control Card */}
            <div className="lg:col-span-5 space-y-4">
              <div 
                onClick={() => setActiveTab('cv')}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeTab === 'cv'
                    ? 'bg-emerald-950/40 border-emerald-400/60 shadow-[0_0_25px_rgba(16,185,129,0.25)]'
                    : 'glass-card hover:bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-base text-white flex items-center gap-2">
                      1. Vision-Based Detection
                      {activeTab === 'cv' && <span className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded-full">ACTIVE</span>}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      AI cameras instantly classify food tray volumes, logging surplus weight and shelf-life expiry thresholds.
                    </p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => setActiveTab('ml')}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeTab === 'ml'
                    ? 'bg-teal-950/40 border-teal-400/60 shadow-[0_0_25px_rgba(20,184,166,0.25)]'
                    : 'glass-card hover:bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-400">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-base text-white flex items-center gap-2">
                      2. Predictive Prep Planning
                      {activeTab === 'ml' && <span className="text-[10px] bg-teal-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">ACTIVE</span>}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Historical attendance patterns and weather forecasts tune batch sizing to reduce prep surplus up to 40%.
                    </p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => setActiveTab('geo')}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeTab === 'geo'
                    ? 'bg-indigo-950/40 border-indigo-400/60 shadow-[0_0_25px_rgba(99,102,241,0.25)]'
                    : 'glass-card hover:bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-base text-white flex items-center gap-2">
                      3. Sub-Minute Geospatial Dispatch
                      {activeTab === 'geo' && <span className="text-[10px] bg-indigo-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">ACTIVE</span>}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Spatial radius matching routes hot surplus directly to accredited shelters within a 5-mile radius.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live Map / Radar Component */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl border border-emerald-500/30 bg-slate-950/80 p-1.5 shadow-[0_0_50px_rgba(16,185,129,0.15)] overflow-hidden h-[420px]">
                <RealtimeMap
                  ngos={solutionNgos}
                  selectedNgo={selectedNgo}
                  onSelectNgo={(ngo) => setSelectedNgo(ngo)}
                  onNearbyNgosFetched={(fetched) => {
                    setSolutionNgos(fetched);
                    if (fetched.length > 0 && !selectedNgo) {
                      setSelectedNgo(fetched[0]);
                    }
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. MAGIC UI / KOKONUT UI BENTO GRID */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">
              Core Architecture
            </span>
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
              Engineered for Zero Food Loss
            </h2>
            <p className="font-body text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
              Four unified modules connecting hardware scanning, machine learning, verified shelter networks, and green token incentives.
            </p>
          </div>

          <div ref={bentoRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <BentoCard
              title="Autonomous Computer Vision"
              description="High-speed optical models segment serving trays, classify leftover foods, and compute gram-level estimates in under 400ms."
              badge="Hardware Agnostic"
              badgeColor="emerald"
              icon={<Eye className="w-6 h-6" />}
              spotlightColor="rgba(16, 185, 129, 0.2)"
            >
              <div className="mt-4 p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-emerald-400 flex items-center justify-between">
                <span>Confidence: 99.4%</span>
                <span className="text-slate-400">FPS: 60</span>
              </div>
            </BentoCard>

            <BentoCard
              title="Demand Forecast AI"
              description="Predictive neural networks ingest calendar schedules, weather feeds, and dietary preferences to calibrate kitchen batch sizing."
              badge="Proactive"
              badgeColor="blue"
              icon={<Zap className="w-6 h-6" />}
              spotlightColor="rgba(59, 130, 246, 0.2)"
            >
              <div className="mt-4 p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-blue-400 flex items-center justify-between">
                <span>Accuracy: ±3.2%</span>
                <span className="text-slate-400">Prep Loss: -42%</span>
              </div>
            </BentoCard>

            <BentoCard
              title="Verified Dispatch Protocol"
              description="Instant routing with digital food hygiene verification and tamper-evident QR transfer tokens to accredited food banks."
              badge="Compliance Safe"
              badgeColor="indigo"
              icon={<ShieldCheck className="w-6 h-6" />}
              spotlightColor="rgba(99, 102, 241, 0.2)"
            >
              <div className="mt-4 p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-indigo-400 flex items-center justify-between">
                <span>HACCP Compliant</span>
                <span className="text-slate-400">Verified NGOs</span>
              </div>
            </BentoCard>

            <BentoCard
              title="Eco Credits & Green Tokens"
              description="Institutions, kitchens, and volunteer drivers earn verifiable ESG points and carbon offset credits with every successful rescue."
              badge="ESG Inbuilt"
              badgeColor="amber"
              icon={<Leaf className="w-6 h-6" />}
              spotlightColor="rgba(245, 158, 11, 0.2)"
            >
              <div className="mt-4 p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-amber-400 flex items-center justify-between">
                <span>1kg = 2.5kg CO₂e</span>
                <span className="text-slate-400">Tier 1 ESG</span>
              </div>
            </BentoCard>

            <BentoCard
              title="Real-Time WebSocket Stream"
              description="Live telemetry feeds keep chefs, facility managers, and charity dispatchers in sync across mobile, tablet, and smart screens."
              badge="Instant Sync"
              badgeColor="emerald"
              icon={<Activity className="w-6 h-6" />}
              spotlightColor="rgba(16, 185, 129, 0.2)"
              className="md:col-span-2"
            >
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
                  <div className="text-xs font-bold text-emerald-400">0.05s</div>
                  <div className="text-[10px] text-slate-400">Latency</div>
                </div>
                <div className="p-2.5 rounded-lg bg-teal-500/10 border border-teal-500/20 text-center">
                  <div className="text-xs font-bold text-teal-400">99.99%</div>
                  <div className="text-[10px] text-slate-400">Uptime</div>
                </div>
                <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-center">
                  <div className="text-xs font-bold text-indigo-400">End-to-End</div>
                  <div className="text-[10px] text-slate-400">Encrypted</div>
                </div>
              </div>
            </BentoCard>

          </div>
        </div>
      </section>

      {/* 5. COMPARATIVE MATRIX */}
      <section className="py-16 md:py-20 border-y border-white/10 bg-slate-950/30 backdrop-blur-xl">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mb-3">
              Why Traditional Coordination Fails
            </h2>
            <p className="font-body text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              Compare outdated manual processes with FoodFunda's autonomous infrastructure.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="inline-block min-w-full align-middle">
              <table className="w-full border-collapse rounded-2xl border border-white/10 overflow-hidden bg-slate-900/60 shadow-2xl">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-white">
                    <th className="p-4 sm:p-5 text-left font-semibold text-sm">Capability / Dimension</th>
                    <th className="p-4 sm:p-5 text-left font-semibold text-sm text-slate-400">Manual / Legacy Logbooks</th>
                    <th className="p-4 sm:p-5 text-left font-semibold text-sm text-emerald-400 bg-emerald-500/10">FoodFunda Platform</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-white">Waste Volume Detection</td>
                    <td className="p-4 sm:p-5 text-slate-400">Subjective eyeball guesswork</td>
                    <td className="p-4 sm:p-5 text-emerald-300 font-semibold bg-emerald-500/5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Automated Computer Vision (99.4% acc.)
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-white">Demand Forecasting</td>
                    <td className="p-4 sm:p-5 text-slate-400">Static rule-of-thumb spreadsheets</td>
                    <td className="p-4 sm:p-5 text-emerald-300 font-semibold bg-emerald-500/5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dynamic ML Attendance & Consumption AI
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-white">Surplus Routing Speed</td>
                    <td className="p-4 sm:p-5 text-slate-400">Phone calls (takes 2-4 hours, food spoils)</td>
                    <td className="p-4 sm:p-5 text-emerald-300 font-semibold bg-emerald-500/5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Sub-minute spatial radius matching
                    </td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4 sm:p-5 font-semibold text-white">Safety & HACCP Audit</td>
                    <td className="p-4 sm:p-5 text-slate-400">Unverified, high liability</td>
                    <td className="p-4 sm:p-5 text-emerald-300 font-semibold bg-emerald-500/5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Immutable temperature & timestamp ledger
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUSTAINABLE DEVELOPMENT GOALS */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 text-center">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Global Impact
          </span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white mt-3 mb-12">
            Aligned with UN Sustainable Development Goals
          </h2>

          <div ref={sdgRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            
            <div className="glass-card p-6 text-center group hover:border-[#E5243B]/60 transition-all">
              <div className="w-16 h-16 rounded-2xl bg-[#E5243B]/10 border border-[#E5243B]/30 mx-auto flex items-center justify-center mb-4 text-[#E5243B] group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(229,36,59,0.2)]">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
              </div>
              <h4 className="font-headline font-bold text-lg text-white">SDG 2</h4>
              <p className="text-xs text-slate-400 mt-1">Zero Hunger & Nutrition Access</p>
            </div>

            <div className="glass-card p-6 text-center group hover:border-[#BF8B2E]/60 transition-all">
              <div className="w-16 h-16 rounded-2xl bg-[#BF8B2E]/10 border border-[#BF8B2E]/30 mx-auto flex items-center justify-center mb-4 text-[#BF8B2E] group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(191,139,46,0.2)]">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>recycling</span>
              </div>
              <h4 className="font-headline font-bold text-lg text-white">SDG 12</h4>
              <p className="text-xs text-slate-400 mt-1">Responsible Consumption & Production</p>
            </div>

            <div className="glass-card p-6 text-center group hover:border-[#3F7E44]/60 transition-all">
              <div className="w-16 h-16 rounded-2xl bg-[#3F7E44]/10 border border-[#3F7E44]/30 mx-auto flex items-center justify-center mb-4 text-[#3F7E44] group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(63,126,68,0.2)]">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
              </div>
              <h4 className="font-headline font-bold text-lg text-white">SDG 13</h4>
              <p className="text-xs text-slate-400 mt-1">Climate Action & Methane Prevention</p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA HERO */}
      <section className="py-20 border-t border-white/10 bg-gradient-to-b from-slate-950 to-emerald-950/40 text-center relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 p-2 px-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-6">
            <Globe2 className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Pilot Program Open for Institutional Kitchens</span>
          </div>

          <h2 className="font-headline text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Ready to Cut Waste and Feed Your Community?
          </h2>
          <p className="font-body text-slate-300 max-w-2xl mx-auto mb-10 text-sm sm:text-base font-light">
            Deploy FoodFunda in your canteen, dining hall, or catering enterprise in less than 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <RainbowButton onClick={() => setActiveView('login')} className="h-12 px-8 font-bold">
              Join Pilot Program <ArrowRight className="w-4 h-4" />
            </RainbowButton>

            <ShimmerButton
              onClick={() => setActiveView('partners')}
              className="h-12 px-7 text-sm font-semibold bg-slate-900 border-white/15"
              shimmerColor="#34d399"
            >
              Explore Partner NGOs
            </ShimmerButton>
          </div>
        </div>
      </section>

    </div>
  );
};

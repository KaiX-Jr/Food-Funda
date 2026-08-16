import React, { useState, useEffect } from 'react';
import { ShimmerButton } from '../components/ui/ShimmerButton';
import { BentoCard } from '../components/ui/BentoCard';
import { 
  BarChart3, 
  Leaf, 
  TrendingDown, 
  Zap, 
  Download, 
  Database, 
  RefreshCw, 
  Sparkles, 
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'quarter'>('month');
  const [activeTab, setActiveTab] = useState<'analytics' | 'ml_database'>('analytics');
  
  const [mlDataset, setMlDataset] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    fetchMlData();
  }, []);

  const fetchMlData = async () => {
    try {
      setLoadingData(true);
      const res = await fetch('/api/ml/dataset');
      const data = await res.json();
      if (data.success && Array.isArray(data.dataset)) {
        setMlDataset(data.dataset);
      }
    } catch (err) {
      console.warn("Error fetching ML dataset from Cloud SQL:", err);
    } finally {
      setLoadingData(false);
    }
  };

  const analyticsData = {
    week: {
      kpis: {
        totalRescued: '2.8 Tons',
        totalRescuedSub: '↑ 12.4% from last week',
        co2eAvoided: '7.1 MT',
        co2eSub: 'Equivalent to 15 trees planted',
        budgetSaved: '₹2,84,500',
        budgetSub: 'Weekly prep waste averted',
        aiAccuracy: '95.1%',
        aiAccuracySub: '± 1.8% error margin',
      },
      chartSubtitle: 'Daily breakdown in kg across institutional canteens (Mon-Sun)',
      chartData: [
        { label: 'Mon', prepVolume: 320, waste: 28, rescued: 22 },
        { label: 'Tue', prepVolume: 310, waste: 24, rescued: 20 },
        { label: 'Wed', prepVolume: 340, waste: 35, rescued: 31 },
        { label: 'Thu', prepVolume: 300, waste: 18, rescued: 15 },
        { label: 'Fri', prepVolume: 280, waste: 12, rescued: 10 },
        { label: 'Sat', prepVolume: 190, waste: 8,  rescued: 7  },
        { label: 'Sun', prepVolume: 210, waste: 10, rescued: 9  },
      ],
      categories: [
        { name: 'Rice & Grains', percentage: 45, weight: '1.26 Tons', color: '#10b981' },
        { name: 'Curries & Dal', percentage: 28, weight: '0.78 Tons', color: '#14b8a6' },
        { name: 'Rotis & Breads', percentage: 15, weight: '0.42 Tons', color: '#6366f1' },
        { name: 'Fresh Produce', percentage: 8,  weight: '0.22 Tons', color: '#38bdf8' },
        { name: 'Dairy & Sweets', percentage: 4,  weight: '0.11 Tons', color: '#94a3b8' },
      ],
      insight: 'Peak optimization achieved on Friday service. Average prep efficiency: 95%.',
    },
    month: {
      kpis: {
        totalRescued: '12.4 Tons',
        totalRescuedSub: '↑ 18.5% from last month',
        co2eAvoided: '31.2 MT',
        co2eSub: 'Equivalent to 68 trees planted',
        budgetSaved: '₹11,85,240',
        budgetSub: 'Monthly overprep prevention',
        aiAccuracy: '94.2%',
        aiAccuracySub: '± 2.1% error margin',
      },
      chartSubtitle: 'Weekly breakdown in kg across institutional canteens (W1-W4)',
      chartData: [
        { label: 'Week 1', prepVolume: 2100, waste: 210, rescued: 180 },
        { label: 'Week 2', prepVolume: 2250, waste: 230, rescued: 200 },
        { label: 'Week 3', prepVolume: 2050, waste: 170, rescued: 150 },
        { label: 'Week 4', prepVolume: 1980, waste: 140, rescued: 125 },
      ],
      categories: [
        { name: 'Rice & Grains', percentage: 42, weight: '5.2 Tons', color: '#10b981' },
        { name: 'Curries & Dal', percentage: 28, weight: '3.4 Tons', color: '#14b8a6' },
        { name: 'Rotis & Breads', percentage: 16, weight: '2.0 Tons', color: '#6366f1' },
        { name: 'Fresh Produce', percentage: 10, weight: '1.2 Tons', color: '#38bdf8' },
        { name: 'Dairy & Sweets', percentage: 4,  weight: '0.6 Tons', color: '#94a3b8' },
      ],
      insight: 'Grains and rice represent the highest volume surplus. Automatic recipe batch scaling active.',
    },
    quarter: {
      kpis: {
        totalRescued: '48.6 Tons',
        totalRescuedSub: '↑ 24.1% year-to-date',
        co2eAvoided: '122.5 MT',
        co2eSub: 'Equivalent to 270 trees planted',
        budgetSaved: '₹46,20,800',
        budgetSub: 'YTD overprep prevention',
        aiAccuracy: '96.8%',
        aiAccuracySub: '± 1.2% error margin',
      },
      chartSubtitle: 'Quarterly breakdown in kg across institutional canteens (Q1-Q4)',
      chartData: [
        { label: 'Q1 (Jan-Mar)', prepVolume: 6800, waste: 620, rescued: 520 },
        { label: 'Q2 (Apr-Jun)', prepVolume: 7100, waste: 580, rescued: 490 },
        { label: 'Q3 (Jul-Sep)', prepVolume: 6500, waste: 490, rescued: 420 },
        { label: 'Q4 (Oct-Dec)', prepVolume: 6200, waste: 410, rescued: 380 },
      ],
      categories: [
        { name: 'Rice & Grains', percentage: 40, weight: '19.4 Tons', color: '#10b981' },
        { name: 'Curries & Dal', percentage: 30, weight: '14.5 Tons', color: '#14b8a6' },
        { name: 'Rotis & Breads', percentage: 15, weight: '7.2 Tons', color: '#6366f1' },
        { name: 'Fresh Produce', percentage: 10, weight: '4.8 Tons', color: '#38bdf8' },
        { name: 'Dairy & Sweets', percentage: 5,  weight: '2.4 Tons', color: '#94a3b8' },
      ],
      insight: 'Annual waste trajectory reduced by 32% year-over-year with automatic AI batch forecasting.',
    },
  };

  const activeData = analyticsData[timeframe];
  const maxPrep = Math.max(...activeData.chartData.map((d) => d.prepVolume));
  const maxRescued = Math.max(...activeData.chartData.map((d) => d.rescued));

  const handleExport = () => {
    window.open("/api/export-report", "_blank");
  };

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 space-y-8 animate-fadeIn text-white">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Impact & Carbon Ledger
            </span>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Analytics & Sustainability Hub
          </h1>
          <p className="font-body text-slate-300 mt-1 text-sm md:text-base font-light">
            Real-time ESG telemetry, ML forecast precision, and verified Cloud SQL dataset.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-900 border border-white/10 p-1 rounded-xl flex gap-1 text-xs font-semibold">
            <button
              onClick={() => setTimeframe('week')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeframe === 'week' ? 'bg-emerald-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => setTimeframe('month')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeframe === 'month' ? 'bg-emerald-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              This Month
            </button>
            <button
              onClick={() => setTimeframe('quarter')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeframe === 'quarter' ? 'bg-emerald-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              YTD
            </button>
          </div>

          <ShimmerButton onClick={handleExport} className="h-10 px-4 text-xs font-semibold" shimmerColor="#34d399">
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export ESG Report
          </ShimmerButton>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'analytics'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Sustainability Telemetry</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('ml_database');
            fetchMlData();
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === 'ml_database'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Cloud SQL Image & ML Training DB ({mlDataset.length})</span>
        </button>
      </div>

      {/* TAB 1: Main Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card p-5 border-white/10 hover:border-emerald-500/30 transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs uppercase text-slate-400">Total Rescued</span>
                <Leaf className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="font-headline text-3xl font-extrabold text-white">{activeData.kpis.totalRescued}</p>
              <span className="text-xs text-emerald-400 font-semibold mt-2 inline-block">
                {activeData.kpis.totalRescuedSub}
              </span>
            </div>

            <div className="glass-card p-5 border-white/10 hover:border-teal-500/30 transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs uppercase text-slate-400">CO₂e Averted</span>
                <Sparkles className="w-4 h-4 text-teal-400" />
              </div>
              <p className="font-headline text-3xl font-extrabold text-white">{activeData.kpis.co2eAvoided}</p>
              <span className="text-xs text-teal-300 font-semibold mt-2 inline-block">
                {activeData.kpis.co2eSub}
              </span>
            </div>

            <div className="glass-card p-5 border-white/10 hover:border-cyan-500/30 transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs uppercase text-slate-400">Budget Saved</span>
                <TrendingDown className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="font-headline text-3xl font-extrabold text-white">{activeData.kpis.budgetSaved}</p>
              <span className="text-xs text-cyan-300 font-semibold mt-2 inline-block">
                {activeData.kpis.budgetSub}
              </span>
            </div>

            <div className="glass-card p-5 border-white/10 hover:border-indigo-500/30 transition-all">
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs uppercase text-slate-400">AI Accuracy</span>
                <Zap className="w-4 h-4 text-indigo-400" />
              </div>
              <p className="font-headline text-3xl font-extrabold text-white">{activeData.kpis.aiAccuracy}</p>
              <span className="text-xs text-indigo-300 font-semibold mt-2 inline-block">
                {activeData.kpis.aiAccuracySub}
              </span>
            </div>
          </div>

          {/* Main Visualizer Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Trend Chart */}
            <div className="lg:col-span-8 glass-card p-6 border-white/10 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
                <div>
                  <h3 className="font-headline font-bold text-lg text-white">
                    Prep Volume vs. Surplus Diverted
                  </h3>
                  <p className="text-xs text-slate-400">{activeData.chartSubtitle}</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-md bg-emerald-500" /> Prep Volume
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-md bg-indigo-500" /> Surplus Rescued
                  </span>
                </div>
              </div>

              {/* Bar Visualizer */}
              <div className="h-64 w-full flex items-end justify-between gap-3 pt-6 border-b border-white/10">
                {activeData.chartData.map((item, idx) => {
                  const prepHeight = (item.prepVolume / maxPrep) * 85 + 10;
                  const rescuedHeight = (item.rescued / maxRescued) * 85 + 10;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group relative">
                      {/* Tooltip */}
                      <div className="absolute -top-12 bg-slate-900 border border-white/20 text-white text-[11px] p-2 rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                        <div>{item.label}: {item.prepVolume}kg prepped</div>
                        <div>{item.rescued}kg rescued ({item.waste}kg total surplus)</div>
                      </div>

                      <div className="w-full flex justify-center items-end gap-1.5 h-48">
                        <div
                          style={{ height: `${prepHeight}%` }}
                          className="w-4 sm:w-6 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg transition-all group-hover:brightness-125 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                        />
                        <div
                          style={{ height: `${rescuedHeight}%` }}
                          className="w-4 sm:w-6 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg transition-all group-hover:brightness-125 shadow-[0_0_12px_rgba(99,102,241,0.3)]"
                        />
                      </div>

                      <span className="font-mono text-xs text-slate-400">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-between items-center text-xs text-slate-400">
                <span>Auto batch tuning enabled.</span>
                <span className="font-semibold text-emerald-400">Prep efficiency: 94.8%</span>
              </div>
            </div>

            {/* Food Categories */}
            <div className="lg:col-span-4 glass-card p-6 border-white/10 flex flex-col justify-between">
              <div>
                <h3 className="font-headline font-bold text-lg text-white mb-1">
                  Surplus by Food Category
                </h3>
                <p className="text-xs text-slate-400 mb-6">Distribution by weight rescued</p>

                <div className="space-y-4">
                  {activeData.categories.map((cat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold text-white">
                        <span>{cat.name}</span>
                        <span className="text-slate-300">{cat.weight} ({cat.percentage}%)</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/5">
                        <div
                          style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                          className="h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-slate-300">
                <span className="font-bold text-emerald-400 block mb-1">Neural Pattern Insight:</span>
                {activeData.insight}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: Cloud SQL Image Dataset */}
      {activeTab === 'ml_database' && (
        <div className="glass-card p-6 border-white/10 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-headline text-xl font-bold text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-400" />
                Cloud SQL Vision Dataset & Training Samples
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Persisted image logs, Gemini vision classifications, detected weights, and ML waste prediction samples.
              </p>
            </div>
            <button
              onClick={fetchMlData}
              className="px-3 py-1.5 bg-emerald-500/20 text-emerald-300 text-xs font-semibold rounded-xl border border-emerald-500/30 hover:bg-emerald-500/30 transition-all flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Sync Dataset</span>
            </button>
          </div>

          {mlDataset.length === 0 ? (
            <div className="p-12 text-center text-slate-400 border border-dashed border-white/15 rounded-2xl bg-white/[0.02]">
              <Database className="w-10 h-10 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-white">No images processed in Cloud SQL yet</p>
              <p className="text-xs text-slate-400 mt-1">
                Use the "Quick Tray Scan" in Kitchen Operations to capture and store live samples.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mlDataset.map((item, idx) => (
                <div key={idx} className="glass-card border-white/10 rounded-2xl overflow-hidden shadow-lg flex flex-col">
                  <div className="h-40 w-full relative bg-black/50 overflow-hidden border-b border-white/10">
                    <img 
                      src={item.imageUrl} 
                      alt={item.detectedItem} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).setAttribute('src', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdVVGKK4F1SSdKrGen8hhmeKMSufqbGpkfU4aC_1sAOGP0Gb5i6qgqKNVfy7Owp6AJUx-kiY3r3dAeJ6Pmby5HyvNxJlvb0tHqj9uSBs_YL2BPSznYEzJ57x5H4uATzdOBnPQFknPF7ad2_XcjfLRwH2GsAyFJQJbCizraeqJPdWIWRRJAC2nYXKyRYSgCutlrZ25w8rXDwMR5trJdJgsBSugqJPXUg_4EFqukNfDYtaIzyk-9Z5xj0A');
                      }} 
                    />
                    <div className="absolute top-2 right-2 bg-emerald-500 text-slate-950 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shadow">
                      SQL #{item.id}
                    </div>
                    <div className="absolute bottom-2 left-2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded border border-white/20 font-semibold uppercase">
                      {item.scanType}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3 text-xs">
                    <div>
                      <h4 className="font-bold text-white text-sm mb-0.5">{item.detectedItem}</h4>
                      <p className="text-emerald-400 font-semibold">Detected Weight: {item.detectedWeight}</p>
                    </div>

                    <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 space-y-1 text-[11px]">
                      <div className="flex justify-between text-slate-300">
                        <span>Model:</span>
                        <span className="text-slate-200 font-mono">{item.mlModelUsed}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Surplus Forecast:</span>
                        <span className="text-teal-300 font-bold">{item.predictedSurplusPercent}%</span>
                      </div>
                    </div>

                    <p className="text-slate-400 italic text-[11px] line-clamp-2">
                      "{item.recommendation}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

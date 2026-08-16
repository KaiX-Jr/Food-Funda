import React, { useState } from 'react';
import { NGOItem } from '../types';
import { PartnerApplicationModal } from '../components/PartnerApplicationModal';
import { RealtimeMap } from '../components/RealtimeMap';
import { RainbowButton } from '../components/ui/RainbowButton';
import { ShimmerButton } from '../components/ui/ShimmerButton';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  Users, 
  Search, 
  ExternalLink, 
  ArrowRight,
  Filter,
  CheckCircle,
  Clock
} from 'lucide-react';

interface PartnersViewProps {
  ngos: NGOItem[];
  searchQuery: string;
  onApplyPartnerSuccess: (orgName: string) => void;
}

export const PartnersView: React.FC<PartnersViewProps> = ({
  ngos,
  searchQuery,
  onApplyPartnerSuccess,
}) => {
  const [liveNgos, setLiveNgos] = useState<NGOItem[]>(ngos);
  const [selectedNgo, setSelectedNgo] = useState<NGOItem | null>(liveNgos[0] || null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'verified' | 'high'>('all');

  const displayNgos = liveNgos.length > 0 ? liveNgos : ngos;
  const [mobileTab, setMobileTab] = useState<'map' | 'list'>('map');

  const filteredNgos = displayNgos
    .filter((ngo) => {
      if (filterType === 'verified') return ngo.verified;
      if (filterType === 'high') return ngo.capacity === 'High';
      return true;
    })
    .filter(
      (ngo) =>
        ngo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ngo.distance.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (ngo.address && ngo.address.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  const handleNearbyNgosFetched = (fetchedNgos: NGOItem[]) => {
    if (fetchedNgos && fetchedNgos.length > 0) {
      setLiveNgos(fetchedNgos);
      if (!selectedNgo) {
        setSelectedNgo(fetchedNgos[0]);
      }
    }
  };

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 animate-fadeIn text-white">
      
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Verified Relief Network
            </span>
          </div>
          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Partner Network & Food Banks
          </h1>
          <p className="font-body text-slate-300 mt-1 text-sm md:text-base font-light max-w-2xl">
            Live geographic index of accredited shelters, soup kitchens, and non-profit redistribution hubs.
          </p>
        </div>

        <RainbowButton
          onClick={() => setIsApplyModalOpen(true)}
          className="h-11 px-6 text-xs font-bold shrink-0"
        >
          <Building2 className="w-4 h-4 mr-1.5" />
          Apply as Partner NGO
        </RainbowButton>
      </div>

      {/* Filter Chips & Search Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
              filterType === 'all'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            All Shelters ({displayNgos.length})
          </button>
          <button
            onClick={() => setFilterType('verified')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
              filterType === 'verified'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            Verified Only
          </button>
          <button
            onClick={() => setFilterType('high')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
              filterType === 'high'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            High Capacity
          </button>
        </div>

        {/* Mobile View Toggle */}
        <div className="flex lg:hidden bg-slate-900 border border-white/10 p-1 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setMobileTab('map')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              mobileTab === 'map' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Map View
          </button>
          <button
            onClick={() => setMobileTab('list')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              mobileTab === 'list' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400'
            }`}
          >
            Directory ({filteredNgos.length})
          </button>
        </div>
      </div>

      {/* Main Grid: Map & NGO Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px] lg:min-h-[620px]">
        
        {/* Realtime Map Area */}
        <div className={`lg:col-span-8 glass-card overflow-hidden shadow-2xl flex flex-col h-[420px] sm:h-[500px] lg:h-[620px] relative border-white/10 ${
          mobileTab === 'map' ? 'block' : 'hidden lg:flex'
        }`}>
          <RealtimeMap
            ngos={filteredNgos}
            selectedNgo={selectedNgo}
            onSelectNgo={(ngo) => setSelectedNgo(ngo)}
            onNearbyNgosFetched={handleNearbyNgosFetched}
          />
        </div>

        {/* Sidebar: Nearby NGOs Directory */}
        <div className={`lg:col-span-4 flex flex-col h-[420px] sm:h-[500px] lg:h-[620px] ${
          mobileTab === 'list' ? 'block' : 'hidden lg:flex'
        }`}>
          <div className="glass-card shadow-2xl h-full flex flex-col overflow-hidden border-white/10">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-950/60 backdrop-blur-md z-10 sticky top-0">
              <div>
                <h2 className="font-headline font-bold text-lg text-white">Hub Directory</h2>
                <p className="text-[11px] text-emerald-400 font-mono mt-0.5">
                  {filteredNgos.length} active destinations
                </p>
              </div>
            </div>

            <div className="overflow-y-auto p-3.5 flex flex-col gap-3.5 flex-grow pb-16">
              {filteredNgos.map((ngo) => {
                const isSelected = selectedNgo?.id === ngo.id;
                return (
                  <div
                    key={ngo.id}
                    onClick={() => setSelectedNgo(ngo)}
                    className={`rounded-2xl p-4 transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? 'border-emerald-400/80 bg-emerald-950/40 shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                        : 'border-white/10 bg-slate-900/80 hover:border-emerald-500/40 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-headline font-bold text-white text-sm sm:text-base leading-snug truncate">
                          {ngo.name}
                        </h3>
                        <p className="text-slate-400 text-xs flex items-center gap-1.5 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="font-mono text-emerald-400 font-semibold">{ngo.distance}</span>
                        </p>
                        {ngo.address && (
                          <p className="text-slate-400 text-[11px] truncate mt-1">
                            {ngo.address}
                          </p>
                        )}
                      </div>

                      {ngo.verified && (
                        <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                          <ShieldCheck className="w-3 h-3 text-emerald-400" /> Verified
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white/[0.04] border border-white/10 p-2.5 rounded-xl">
                        <p className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Meals Saved</p>
                        <p className="font-headline text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">{ngo.mealsRescued}</p>
                      </div>
                      <div className="bg-white/[0.04] border border-white/10 p-2.5 rounded-xl">
                        <p className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Capacity Tier</p>
                        <p className="text-xs font-semibold text-white mt-0.5">{ngo.capacity}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Become a Partner Callout Banner */}
      <div className="mt-8">
        <div className="glass-card p-8 relative overflow-hidden border-white/10 bg-gradient-to-r from-emerald-950/40 via-slate-900/60 to-slate-950/80">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Community Onboarding
            </span>
            <h2 className="font-headline text-3xl font-extrabold text-white">Join Our Surplus Relief Network</h2>
            <p className="font-body text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              Are you an NGO, shelter, or community pantry? Partner with FoodFunda to receive real-time surplus notifications from canteens, corporate dining, and institutions near you.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <RainbowButton
                onClick={() => setIsApplyModalOpen(true)}
                className="h-11 px-6 text-xs font-bold"
              >
                Start Fast-Track Application <ArrowRight className="w-4 h-4 ml-1.5" />
              </RainbowButton>
              
              <ShimmerButton
                onClick={() => alert("Partner Requirements:\n1. Valid food handling safety credentials\n2. Rapid transport / insulated storage\n3. Registered 501(c)(3) or verified local charity status")}
                className="h-11 px-5 text-xs font-semibold bg-slate-900 border-white/15"
                shimmerColor="#34d399"
              >
                View Requirements
              </ShimmerButton>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Application Modal */}
      <PartnerApplicationModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        onSuccess={onApplyPartnerSuccess}
      />
    </div>
  );
};

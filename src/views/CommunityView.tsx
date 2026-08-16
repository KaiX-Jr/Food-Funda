import React, { useState } from 'react';
import { RescueListing, LiveFeedItem } from '../types';
import { LocationPickerMap } from '../components/LocationPickerMap';
import { RainbowButton } from '../components/ui/RainbowButton';
import { NumberTicker } from '../components/ui/NumberTicker';
import confetti from 'canvas-confetti';
import { 
  HeartHandshake, 
  UploadCloud, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Send, 
  X, 
  Truck, 
  Soup, 
  Sparkles,
  History
} from 'lucide-react';

interface CommunityViewProps {
  onListingCreated: (listing: RescueListing) => void;
  liveFeed: LiveFeedItem[];
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  onListingCreated,
  liveFeed,
}) => {
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('18:00');
  const [address, setAddress] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [livesFed, setLivesFed] = useState(3420);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !quantity || !address) return;

    setSubmitting(true);
    setTimeout(() => {
      const newListing: RescueListing = {
        id: "res-" + Date.now(),
        title: description.slice(0, 30) + (description.length > 30 ? '...' : ''),
        description,
        quantity,
        pickupBy: expiry,
        address,
        listedBy: "Community Hero",
        timeAgo: "Just now",
        imageUrl: photoPreview || undefined,
      };

      onListingCreated(newListing);
      setLivesFed((prev) => prev + parseInt(quantity || '10', 10));
      setSubmitting(false);
      setSuccessMsg(true);
      setDescription('');
      setQuantity('');
      setAddress('');
      setPhotoPreview(null);

      // Trigger Confetti Celebration (React Bits style)
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#14b8a6', '#06b6d4', '#34d399', '#6366f1'],
        });
      } catch (err) {
        // Confetti fallback
      }

      setTimeout(() => setSuccessMsg(false), 5000);
    }, 600);
  };

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 space-y-8 animate-fadeIn text-white">
      
      {/* Hero Counter Header */}
      <section className="glass-card p-8 md:p-12 text-center relative overflow-hidden border-white/10 bg-gradient-to-b from-slate-900/80 to-slate-950/90 shadow-2xl">
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <HeartHandshake className="w-4 h-4 text-emerald-400" />
            <span>Open Surplus Community Network</span>
          </div>

          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            Community Food Rescue Portal
          </h1>
          <p className="font-body text-slate-300 text-sm sm:text-base font-light mb-8">
            List extra prepared food in seconds. We instantly dispatch alerts to volunteer drivers and local shelter coordinators.
          </p>

          <div className="inline-flex flex-col items-center justify-center p-6 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[0_0_30px_rgba(16,185,129,0.15)] min-w-[280px]">
            <div className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300">
              <NumberTicker value={livesFed} />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mt-2 font-semibold">
              Meals Rescued Through Community Hubs
            </span>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Rescue Listing Form */}
        <div className="lg:col-span-8 glass-card p-6 md:p-8 border-white/10 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-headline text-2xl font-bold text-white">Post Surplus Listing</h2>
                <p className="text-xs text-slate-400">All nearby verified partners receive instant push alerts</p>
              </div>
            </div>

            {successMsg && (
              <div className="mb-6 p-4 bg-emerald-950/60 border border-emerald-400/50 text-emerald-300 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-3 animate-fadeIn shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Listing published successfully! Nearby accredited NGOs and shelters have been notified.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Photo Upload Box */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Food Tray / Box Photo (Optional)
                </label>
                <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-white/15 rounded-2xl hover:border-emerald-400/50 transition-all bg-white/[0.02]">
                  {photoPreview ? (
                    <div className="relative h-44 w-full max-w-md rounded-xl overflow-hidden border border-white/20 shadow-lg">
                      <img src={photoPreview} alt="Food Upload" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setPhotoPreview(null)}
                        className="absolute top-2 right-2 bg-black/70 text-white p-1.5 rounded-full hover:bg-black transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 text-center">
                      <UploadCloud className="w-8 h-8 text-emerald-400 mx-auto" />
                      <div className="flex text-xs text-slate-300 justify-center">
                        <label htmlFor="file-upload-community" className="cursor-pointer font-bold text-emerald-400 hover:text-emerald-300 transition-colors">
                          <span>Upload photo</span>
                          <input
                            id="file-upload-community"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>
                        <span className="pl-1">or drag and drop</span>
                      </div>
                      <p className="text-[11px] text-slate-500">JPG, PNG up to 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                <div className="md:col-span-2">
                  <label htmlFor="description" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Food Description & Dietary Details
                  </label>
                  <textarea
                    id="description"
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    placeholder="e.g. 15 trays of hot vegetarian pasta and 20 boxed wraps. Packed in sanitized containers."
                    className="w-full rounded-xl border border-white/10 focus:border-emerald-400 text-xs sm:text-sm text-white placeholder-slate-500 bg-white/[0.03] p-3.5 outline-none transition-all focus:bg-white/[0.06]"
                  />
                </div>

                <div>
                  <label htmlFor="quantity" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Estimated Servings / Meals
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full rounded-xl border border-white/10 focus:border-emerald-400 text-xs sm:text-sm text-white placeholder-slate-500 bg-white/[0.03] p-3 outline-none transition-all focus:bg-white/[0.06]"
                  />
                </div>

                <div>
                  <label htmlFor="expiry" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Pickup Deadline Time
                  </label>
                  <input
                    id="expiry"
                    type="time"
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full rounded-xl border border-white/10 focus:border-emerald-400 text-xs sm:text-sm text-white bg-white/[0.03] p-3 outline-none transition-all focus:bg-white/[0.06]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="location" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Pickup Address (Interactive Pin or Search)
                  </label>
                  <LocationPickerMap
                    id="location"
                    addressValue={address}
                    onAddressChange={(newAddress) => setAddress(newAddress)}
                  />
                </div>

              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <RainbowButton
                  type="submit"
                  disabled={submitting}
                  className="h-11 px-8 text-xs font-bold"
                >
                  <Send className="w-4 h-4 mr-1.5" />
                  {submitting ? 'Broadcasting...' : 'Broadcast to Local Network'}
                </RainbowButton>
              </div>

            </form>
          </div>
        </div>

        {/* Sidebar Dispatch Telemetry */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          
          {/* Active Dispatchers Widget */}
          <div className="glass-card p-6 border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400" />
                <h3 className="font-headline font-bold text-base text-white">Active Volunteer Fleet</h3>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Metro Relief Van #02</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Capacity: 100 meals • 0.8 mi away</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Soup className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Hope Community Kitchen</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Accepting prepared food • 1.6 mi away</p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Community Feed */}
          <div className="glass-card p-6 border-white/10 flex flex-col flex-1 max-h-[380px]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-emerald-400" />
                <h3 className="font-headline font-bold text-base text-white">Live Rescue Activity</h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                STREAMING
              </span>
            </div>

            <div className="overflow-y-auto space-y-4 pr-1 flex-1">
              {liveFeed.map((item) => (
                <div key={item.id} className="pl-4 border-l-2 border-emerald-400/80 relative">
                  <div className="absolute w-2 h-2 bg-emerald-400 rounded-full -left-[5px] top-1 shadow-[0_0_8px_#34d399]" />
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {item.message}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 mt-0.5">{item.timeAgo}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { LocationPickerMap } from './LocationPickerMap';

interface PartnerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orgName: string) => void;
}

export const PartnerApplicationModal: React.FC<PartnerApplicationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState('NGO / Non-Profit');
  const [capacity, setCapacity] = useState('Medium (100 - 500 meals/day)');
  const [contactEmail, setContactEmail] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName || !contactEmail) return;

    setSubmitted(true);
    setTimeout(() => {
      onSuccess(orgName);
      setSubmitted(false);
      setOrgName('');
      setContactEmail('');
      setAddress('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fadeIn">
      <div className="bg-slate-950/90 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl shadow-emerald-500/10 w-full max-w-lg overflow-hidden flex flex-col text-white">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-400">verified</span>
            <h3 className="font-headline font-bold text-white text-lg">Apply to Join Partner Network</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h4 className="font-headline font-bold text-white text-xl">Application Received!</h4>
            <p className="text-sm text-slate-300">
              Thank you, <span className="font-semibold text-white">{orgName}</span>. Our verification team will review your credentials and activate real-time surplus dispatch alerts within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-1">Organization / NGO Name</label>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="e.g. City Hope Kitchen"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:bg-white/10 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-1">Type</label>
                <select
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:border-emerald-500 outline-none transition-all"
                >
                  <option className="bg-slate-900 text-white">NGO / Non-Profit</option>
                  <option className="bg-slate-900 text-white">Community Shelter</option>
                  <option className="bg-slate-900 text-white">Food Bank</option>
                  <option className="bg-slate-900 text-white">Student Canteen Partner</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-1">Distribution Capacity</label>
                <select
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:border-emerald-500 outline-none transition-all"
                >
                  <option className="bg-slate-900 text-white">High (&gt; 500 meals/day)</option>
                  <option className="bg-slate-900 text-white">Medium (100 - 500 meals/day)</option>
                  <option className="bg-slate-900 text-white">Low (&lt; 100 meals/day)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-1">Contact Email</label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="admin@partnerorg.org"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:bg-white/10 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-1">Dispatch / Pickup Location (Pin on Map)</label>
              <LocationPickerMap
                id="partner-location"
                addressValue={address}
                onAddressChange={(newAddr) => setAddress(newAddr)}
              />
            </div>

            <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-xs text-slate-300 flex items-start gap-2 backdrop-blur-md">
              <span className="material-symbols-outlined text-emerald-400 text-base shrink-0 mt-0.5">info</span>
              <span>
                Verified partners get access to automatic PostGIS radius matching for nearby surplus notifications.
              </span>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-white/15 text-slate-300 rounded-xl text-sm hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-emerald-500/20"
              >
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

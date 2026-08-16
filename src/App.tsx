import React, { useState, useEffect } from 'react';
import { AppView, UserRole, ScanItem, NGOItem, LiveFeedItem, ToastAlert, RescueListing } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { Chatbot } from './components/Chatbot';
import { SolutionView } from './views/SolutionView';
import { OperationsView } from './views/OperationsView';
import { LoginView } from './views/LoginView';
import { PartnersView } from './views/PartnersView';
import { CommunityView } from './views/CommunityView';
import { AnalyticsView } from './views/AnalyticsView';
import { CustomCursor } from './components/ui/CustomCursor';
import { InteractiveBackground } from './components/ui/InteractiveBackground';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { fetchRealtimeNearbyNgos } from './lib/nearbyNgos';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('solution');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<ToastAlert | null>(null);

  // Initial Scan items matching Kitchen Operations dashboard
  const [scans, setScans] = useState<ScanItem[]>([
    {
      id: 'scan-1',
      title: 'Lunch Prep: Rice Tray A',
      timeAgo: '10 mins ago',
      source: 'Camera 2',
      badgeText: '5kg Excess Rice Detected',
      badgeType: 'warning',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdVVGKK4F1SSdKrGen8hhmeKMSufqbGpkfU4aC_1sAOGP0Gb5i6qgqKNVfy7Owp6AJUx-kiY3r3dAeJ6Pmby5HyvNxJlvb0tHqj9uSBs_YL2BPSznYEzJ57x5H4uATzdOBnPQFknPF7ad2_XcjfLRwH2GsAyFJQJbCizraeqJPdWIWRRJAC2nYXKyRYSgCutlrZ25w8rXDwMR5trJdJgsBSugqJPXUg_4EFqukNfDYtaIzyk-9Z5xj0A',
      timestamp: Date.now() - 600000,
    },
    {
      id: 'scan-2',
      title: 'Plate Return Station',
      timeAgo: '45 mins ago',
      source: 'Manual Upload',
      badgeText: 'Waste Vol: Nominal',
      badgeType: 'nominal',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_C-cf5K1hxIjRRV6YuIN4PsnJXIgaSpEd9kehz0RtDB2NpPo8CFrqIJuc9SkZTD58OR6M-lp-qkoGmsPq6Yo6h9XKc-phwuLizOwOJ9cNcCqLHIhHWpfJiPMvnpTE_ksOCsCiGJvgmcWwAP8FLi_bRNeegjf61lPFCh1PnVyLzc0z21r86vEFvC-Xct00rjOO3wUFd59Y0Kn_OQnxaoVNBvw4pvw2sbTqVIqcwqULhHS9vTyqw_jI3Q',
      timestamp: Date.now() - 2700000,
    },
    {
      id: 'scan-3',
      title: 'System Insight Logged',
      timeAgo: '2 hrs ago',
      source: 'Auto',
      badgeText: 'Prediction: Low Attendance (Fri)',
      badgeType: 'info',
      timestamp: Date.now() - 7200000,
    },
  ]);

  // Initial NGOs matching Partners view
  const [ngos, setNgos] = useState<NGOItem[]>([
    {
      id: 'ngo-1',
      name: 'City Harvest NY',
      distance: '0.8 miles',
      verified: true,
      mealsRescued: '1.2M',
      capacity: 'High',
    },
    {
      id: 'ngo-2',
      name: 'Food Bank Hub',
      distance: '2.4 miles',
      verified: true,
      mealsRescued: '850K',
      capacity: 'Medium',
    },
    {
      id: 'ngo-3',
      name: 'Community Pantry',
      distance: '3.1 miles',
      verified: false,
      mealsRescued: '120K',
      capacity: 'Low',
    },
  ]);

  // Initial Live Rescue Feed
  const [liveFeed, setLiveFeed] = useState<LiveFeedItem[]>([
    {
      id: 'feed-1',
      message: 'Central Cafe just listed 10 boxes of pastries.',
      timeAgo: '2 mins ago',
    },
    {
      id: 'feed-2',
      message: 'Bistro 99 listing claimed by City Harvest.',
      timeAgo: '15 mins ago',
    },
    {
      id: 'feed-3',
      message: 'Fresh Mart listed 3 crates of produce.',
      timeAgo: '1 hour ago',
    },
    {
      id: 'feed-4',
      message: 'Community Center received 50 hot meals.',
      timeAgo: '2 hours ago',
    },
  ]);

  // Automatically sync real nearby NGOs based on live device location
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchRealtimeNearbyNgos(pos.coords.latitude, pos.coords.longitude).then((realtimeNgos) => {
            if (realtimeNgos && realtimeNgos.length > 0) {
              setNgos(realtimeNgos);
            }
          });
        },
        () => {
          // Fallback to IP location
          fetch('https://ipapi.co/json/')
            .then((r) => r.json())
            .then((d) => {
              if (d && d.latitude && d.longitude) {
                fetchRealtimeNearbyNgos(d.latitude, d.longitude, d.city).then((realtimeNgos) => {
                  if (realtimeNgos && realtimeNgos.length > 0) {
                    setNgos(realtimeNgos);
                  }
                });
              }
            })
            .catch(() => {});
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    }
  }, []);

  const handleAddScan = (newItem: ScanItem) => {
    setScans((prev) => [newItem, ...prev]);
    setToast({
      id: 'toast-' + Date.now(),
      title: 'Scan Logged to Kitchen Operations',
      message: `${newItem.title} registered (${newItem.badgeText}).`,
    });
  };

  const handleListingCreated = (newListing: RescueListing) => {
    const feedEntry: LiveFeedItem = {
      id: 'feed-' + Date.now(),
      message: `${newListing.listedBy} just listed ${newListing.quantity} servings (${newListing.title}).`,
      timeAgo: 'Just now',
    };
    setLiveFeed((prev) => [feedEntry, ...prev]);
    setToast({
      id: 'toast-' + Date.now(),
      title: 'Community Rescue Listing Live',
      message: `${newListing.quantity} servings listed at ${newListing.address}.`,
    });
  };

  const handleApplyPartnerSuccess = (orgName: string) => {
    const newNgo: NGOItem = {
      id: 'ngo-' + Date.now(),
      name: orgName,
      distance: '1.5 miles',
      verified: true,
      mealsRescued: '0',
      capacity: 'Medium',
    };
    setNgos((prev) => [newNgo, ...prev]);
    setToast({
      id: 'toast-' + Date.now(),
      title: 'Partner Application Received',
      message: `${orgName} added to verification queue.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030712] text-slate-100 font-body antialiased relative overflow-x-hidden selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Anime.js Reading Progress Bar */}
      <ScrollProgress />

      {/* Fluid Animated Custom Cursor (React Bits & Kokonut UI style) */}
      <CustomCursor />

      {/* Dynamic Multi-Layered Interactive Background (Particles + Aurora + Spotlight) */}
      <InteractiveBackground />

      {/* Toast Alert Notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Top Floating Glass Navigation Island */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Main View Area */}
      <main className="flex-grow flex flex-col w-full relative z-10 pb-16 lg:pb-0">
        {activeView === 'solution' && (
          <SolutionView setActiveView={setActiveView} />
        )}

        {activeView === 'operations' && (
          <OperationsView
            scans={scans}
            onAddScan={handleAddScan}
            onOpenAnalytics={() => setActiveView('analytics')}
          />
        )}

        {activeView === 'login' && (
          <LoginView
            onLoginSuccess={(role) => setUserRole(role)}
            setActiveView={setActiveView}
          />
        )}

        {activeView === 'partners' && (
          <PartnersView
            ngos={ngos}
            searchQuery={searchQuery}
            onApplyPartnerSuccess={handleApplyPartnerSuccess}
          />
        )}

        {activeView === 'community' && (
          <CommunityView
            onListingCreated={handleListingCreated}
            liveFeed={liveFeed}
          />
        )}

        {activeView === 'analytics' && (
          <AnalyticsView />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveView={setActiveView} />

      {/* Floating AI Assistant Chatbot */}
      <Chatbot activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
}

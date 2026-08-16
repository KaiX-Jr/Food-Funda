import React, { useState, useRef, useEffect } from 'react';
import { AppView, UserRole } from '../types';
import { ShimmerButton } from './ui/ShimmerButton';
import { 
  Sparkles, 
  Utensils, 
  BarChart3, 
  Users, 
  HeartHandshake, 
  ShieldCheck, 
  Search, 
  Menu, 
  X, 
  User, 
  LogOut, 
  ArrowRight,
  RefreshCw,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  userRole?: UserRole | string | null;
  setUserRole?: (role: UserRole | null) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  searchQuery = '',
  setSearchQuery,
  userRole,
  setUserRole,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'solution', label: 'Solution', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'operations', label: 'Kitchen Operations', icon: <Utensils className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'partners', label: 'Partners', icon: <HeartHandshake className="w-4 h-4" /> },
    { id: 'community', label: 'Community Rescue', icon: <Users className="w-4 h-4" /> },
  ];

  const roleTitles: Record<string, string> = {
    mess: 'Mess / Canteen Portal',
    student: 'Resident & Community Hub',
    restaurant: 'Food Business Portal',
    ngo: 'Shelter & NGO Dispatch',
  };

  const handleSignOut = () => {
    if (setUserRole) setUserRole(null);
    setProfileDropdownOpen(false);
    setActiveView('solution');
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 px-3 sm:px-6 pt-3 pb-2">
      <div className="mx-auto max-w-[1280px] rounded-2xl bg-slate-950/70 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-4 sm:px-6 h-16 flex items-center justify-between relative">
        
        {/* Brand Logo & Live Pulse */}
        <div 
          onClick={() => setActiveView('solution')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
          data-cursor-hover
          data-cursor-text="Home"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-[1px] shadow-[0_0_15px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px] text-emerald-400 group-hover:rotate-12 transition-transform duration-300">eco</span>
            </div>
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-headline font-extrabold text-lg text-white tracking-tight">FoodFunda</span>
            </div>
          </div>
        </div>

        {/* Navigation Island (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 p-1 bg-white/[0.03] border border-white/10 rounded-full backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                data-cursor-hover
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-emerald-600/80 to-teal-600/80 shadow-[0_0_16px_rgba(16,185,129,0.35)] border border-emerald-400/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className={isActive ? 'text-emerald-200' : 'text-slate-400'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Trailing Actions & User Session */}
        <div className="flex items-center gap-2 sm:gap-3" ref={dropdownRef}>
          {/* Search Bar for Partners */}
          {activeView === 'partners' && setSearchQuery && (
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search NGOs & hubs..."
                className="pl-8 pr-3 py-1.5 border border-white/10 rounded-xl bg-white/5 backdrop-blur-md focus:border-emerald-400 focus:bg-white/10 text-white placeholder-slate-400 outline-none transition-all w-40 xl:w-56 text-xs"
              />
            </div>
          )}

          {/* Auth Button or Role Pill */}
          {userRole ? (
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="capitalize font-mono font-bold">{userRole}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          ) : (
            <ShimmerButton
              onClick={() => setActiveView('login')}
              className="hidden sm:inline-flex text-xs font-semibold py-2 px-4 h-9"
              shimmerColor="#34d399"
              shimmerDuration="3s"
            >
              <span>Sign In</span>
            </ShimmerButton>
          )}

          {/* Account Icon */}
          <button
            onClick={() => {
              if (userRole) {
                setProfileDropdownOpen(!profileDropdownOpen);
              } else {
                setActiveView('login');
              }
            }}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all"
            title={userRole ? `Signed in as ${userRole}` : 'Sign In'}
            data-cursor-hover
          >
            <User className="w-4 h-4" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 border border-white/10"
            aria-label="Toggle menu"
            data-cursor-hover
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Authenticated User Account Dropdown Modal */}
          {profileDropdownOpen && userRole && (
            <div className="absolute top-16 right-0 w-72 bg-slate-950/95 backdrop-blur-3xl border border-white/15 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-4 text-white z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div>
                  <p className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                    Active Session
                  </p>
                  <h4 className="font-headline font-bold text-sm text-white mt-0.5">
                    {roleTitles[userRole as string] || `${userRole} User`}
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono">
                  Online
                </span>
              </div>

              <div className="space-y-1.5">
                <button
                  onClick={() => {
                    setActiveView('operations');
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-emerald-500/15 hover:text-emerald-300 text-xs font-semibold text-slate-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-emerald-400" /> Kitchen Dashboard
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <button
                  onClick={() => {
                    setActiveView('analytics');
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-xs font-semibold text-slate-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" /> Impact & Analytics
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <button
                  onClick={() => {
                    setActiveView('login');
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-xs font-semibold text-slate-200 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 text-indigo-400" /> Switch Role / Portal
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <div className="pt-2 border-t border-white/10 mt-2">
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-bold transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out of Session
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 mx-auto max-w-[1280px] bg-slate-950/95 backdrop-blur-3xl border border-white/10 rounded-2xl p-4 flex flex-col gap-1.5 animate-fadeIn shadow-2xl">
          {activeView === 'partners' && setSearchQuery && (
            <div className="relative mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search NGOs & hubs..."
                className="pl-9 pr-4 py-2 border border-white/10 rounded-xl bg-white/5 text-white placeholder-slate-400 outline-none w-full text-xs"
              />
            </div>
          )}

          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {isActive && <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />}
              </button>
            );
          })}

          <button
            onClick={() => {
              if (userRole) {
                handleSignOut();
              } else {
                setActiveView('login');
              }
              setMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 mt-2 py-3 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold shadow-lg"
          >
            {userRole ? `Sign Out (${userRole})` : 'Sign In to FoodFunda'}
          </button>
        </div>
      )}
    </header>
  );
};

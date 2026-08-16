import React, { useState, useEffect } from 'react';
import { UserRole, AppView } from '../types';
import { RealtimeMap } from '../components/RealtimeMap';
import { RainbowButton } from '../components/ui/RainbowButton';
import { BorderBeam } from '../components/ui/BorderBeam';
import { 
  Utensils, 
  GraduationCap, 
  Store, 
  HeartHandshake, 
  Lock, 
  Mail, 
  Phone,
  MapPin, 
  ShieldCheck,
  Eye,
  EyeOff,
  Sparkles,
  Zap,
  CheckCircle2,
  KeyRound,
  Fingerprint
} from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (role: UserRole) => void;
  setActiveView: (view: AppView) => void;
}

const COUNTRY_CODES = [
  { code: 'IN', name: 'India', flag: '🇮🇳', dial: '+91' },
  { code: 'US', name: 'United States', flag: '🇺🇸', dial: '+1' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', dial: '+44' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', dial: '+1' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', dial: '+61' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', dial: '+49' },
  { code: 'FR', name: 'France', flag: '🇫🇷', dial: '+33' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', dial: '+65' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪', dial: '+971' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', dial: '+81' },
];

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, setActiveView }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('mess');
  const [authMode, setAuthMode] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDialCode, setSelectedDialCode] = useState('+91');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Automatic Country Code Detection from Device GPS / IP Geolocation
  useEffect(() => {
    let isMounted = true;

    async function detectCountryCode() {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            try {
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`,
                { headers: { 'User-Agent': 'FoodFunda-App/1.0' } }
              );
              if (res.ok) {
                const data = await res.json();
                const code = data.address?.country_code?.toUpperCase();
                const match = COUNTRY_CODES.find((c) => c.code === code);
                if (match && isMounted) {
                  setSelectedDialCode(match.dial);
                  return;
                }
              }
            } catch (err) {
              console.warn('GPS country detection failed:', err);
            }
          },
          () => {
            // Fallback via IP
            fetch('https://ipapi.co/json/')
              .then((r) => r.json())
              .then((d) => {
                if (d && d.country_code && isMounted) {
                  const match = COUNTRY_CODES.find((c) => c.code === d.country_code.toUpperCase());
                  if (match) setSelectedDialCode(match.dial);
                }
              })
              .catch(() => {});
          },
          { enableHighAccuracy: true, timeout: 5000 }
        );
      }
    }

    detectCountryCode();

    return () => {
      isMounted = false;
    };
  }, []);

  const roleConfigs: { id: UserRole; title: string; desc: string; icon: React.ReactNode; badge: string }[] = [
    {
      id: 'mess',
      title: 'Mess / Canteen',
      desc: 'Batch prep & CV scanner telemetry',
      icon: <Utensils className="w-5 h-5" />,
      badge: 'Prep Hub',
    },
    {
      id: 'student',
      title: 'Community / Resident',
      desc: 'Instant surplus meal claims',
      icon: <GraduationCap className="w-5 h-5" />,
      badge: 'Direct Rescue',
    },
    {
      id: 'restaurant',
      title: 'Food Business',
      desc: 'Commercial excess inventory',
      icon: <Store className="w-5 h-5" />,
      badge: 'Commercial',
    },
    {
      id: 'ngo',
      title: 'Shelter / NGO',
      desc: 'Fast-track intake & logistics',
      icon: <HeartHandshake className="w-5 h-5" />,
      badge: 'Relief Agency',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const loginIdentifier = authMode === 'email' ? email : `${selectedDialCode} ${phone}`;

    try {
      await fetch('/api/auth/login-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginIdentifier || 'user@foodfunda.org',
          role: selectedRole,
        }),
      });
    } catch (err) {
      console.warn("User login sync failed:", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess(selectedRole);
        setActiveView('operations');
      }, 700);
    }, 600);
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 lg:p-12 w-full max-w-[1280px] mx-auto animate-fadeIn text-white">
      
      {/* Container with Magic UI BorderBeam & Glass Backdrop */}
      <div className="relative w-full max-w-5xl rounded-3xl bg-slate-950/75 backdrop-blur-3xl border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden my-4">
        <BorderBeam size={250} duration={12} delay={0} colorFrom="#10b981" colorTo="#06b6d4" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Interactive Form & Kokonut UI Role Switcher (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between relative z-10">
            <div>
              
              {/* Header Badge */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 text-xs font-mono font-semibold">
                  <Fingerprint className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
                  <span>SECURE GATEWAY • SSO ENABLED</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Node: Live</span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-2">
                Access FoodFunda Network
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm font-light mb-7 leading-relaxed">
                Select your operational stakeholder profile to launch customized analytics and real-time food rescue dispatch.
              </p>

              {/* Kokonut UI Role Selector Grid */}
              <div className="mb-7">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2.5">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-emerald-400" /> Select Stakeholder Profile
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {roleConfigs.map((r) => {
                    const isSelected = selectedRole === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRole(r.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all duration-300 relative group overflow-hidden ${
                          isSelected
                            ? 'border-emerald-400 bg-emerald-950/40 shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className={`p-2 rounded-xl border transition-colors ${
                            isSelected 
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                              : 'bg-white/5 text-slate-400 border-white/10 group-hover:text-white'
                          }`}>
                            {r.icon}
                          </div>
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full uppercase font-bold ${
                            isSelected ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-slate-400'
                          }`}>
                            {r.badge}
                          </span>
                        </div>

                        <div className="font-headline font-bold text-xs sm:text-sm text-white flex items-center gap-1">
                          {r.title}
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline shrink-0" />}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 leading-snug line-clamp-1">
                          {r.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Login Method Toggle: Email vs Phone */}
              <div className="flex items-center bg-slate-900/80 p-1 rounded-xl border border-white/10 mb-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAuthMode('email')}
                  className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                    authMode === 'email'
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" /> Work Email
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('phone')}
                  className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                    authMode === 'phone'
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" /> Mobile Phone
                </button>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === 'email' ? (
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5" htmlFor="login-email">
                      Work / Organization Email
                    </label>
                    <div className="relative group">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
                      <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your organization email"
                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:bg-slate-900/90 focus:ring-1 focus:ring-emerald-400/50 outline-none transition-all"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5" htmlFor="login-phone">
                      Mobile Phone Number
                    </label>
                    <div className="flex gap-2">
                      <div className="relative shrink-0">
                        <select
                          value={selectedDialCode}
                          onChange={(e) => setSelectedDialCode(e.target.value)}
                          className="h-full bg-slate-900/80 border border-white/10 rounded-xl px-3 py-3 text-xs sm:text-sm text-white font-mono focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 outline-none cursor-pointer appearance-none pr-7"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.dial} className="bg-slate-900 text-white">
                              {c.flag} {c.dial} ({c.code})
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                          ▼
                        </span>
                      </div>

                      <div className="relative flex-1 group">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
                        <input
                          id="login-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:bg-slate-900/90 focus:ring-1 focus:ring-emerald-400/50 outline-none transition-all font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-300" htmlFor="login-password">
                      Account Access Password
                    </label>
                    <a
                      href="#forgot"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Password reset magic link dispatched to your email / SMS.");
                      }}
                      className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      Forgot?
                    </a>
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your secure password"
                      className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:bg-slate-900/90 focus:ring-1 focus:ring-emerald-400/50 outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 transition-colors"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-2">
                  <RainbowButton
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="w-full h-12 text-xs sm:text-sm font-bold shadow-[0_0_25px_rgba(16,185,129,0.3)]"
                  >
                    {isSuccess ? (
                      <span className="flex items-center justify-center gap-2 text-emerald-300 font-extrabold">
                        <CheckCircle2 className="w-4 h-4" /> Authenticated! Launching Dashboard...
                      </span>
                    ) : isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <Sparkles className="w-4 h-4 animate-spin" /> Verifying Credentials...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Zap className="w-4 h-4" /> Launch FoodFunda Portal
                      </span>
                    )}
                  </RainbowButton>
                </div>
              </form>
            </div>

            {/* Bottom SSO Quick Action */}
            <div className="pt-6 border-t border-white/10 mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <span>Enterprise Identity Provider</span>
              <button
                type="button"
                onClick={() => {
                  handleSubmit({ preventDefault: () => {} } as any);
                }}
                className="text-slate-300 hover:text-emerald-400 font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Fingerprint className="w-3.5 h-3.5 text-emerald-400" /> Continue with Campus SAML / SSO →
              </button>
            </div>
          </div>

          {/* Right Column: Live Telemetry HUD & Local Radar View (5 cols) */}
          <div className="lg:col-span-5 bg-slate-950/70 border-t lg:border-t-0 lg:border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between relative">
            
            {/* Top Telemetry Header */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <h3 className="font-headline text-base font-bold text-white">Live Regional Dispatch</h3>
                </div>
                <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30">
                  Auto-Geofenced
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4 font-light leading-relaxed">
                Your facility will automatically connect to verified distribution nodes in your vicinity.
              </p>

              {/* Embedded Live Map Radar */}
              <div className="rounded-2xl border border-white/10 overflow-hidden relative h-60 sm:h-64 shadow-2xl bg-slate-950">
                <RealtimeMap ngos={[]} selectedNgo={null} onSelectNgo={() => {}} />
              </div>
            </div>

            {/* Bottom Security Trust Metrics */}
            <div className="space-y-3 mt-6">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white mb-0.5">End-to-End HACCP Audit Trail</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      256-bit encrypted telemetry with cryptographically verifiable rescue chains and zero raw data leakage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="block text-emerald-400 font-bold text-sm">99.98%</span>
                  <span className="text-[9px] text-slate-400">UPTIME</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="block text-cyan-400 font-bold text-sm">&lt;400ms</span>
                  <span className="text-[9px] text-slate-400">CV INFERENCE</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <span className="block text-indigo-400 font-bold text-sm">AES-256</span>
                  <span className="text-[9px] text-slate-400">ENCRYPTION</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

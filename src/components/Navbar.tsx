import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Heart, 
  Menu, 
  X, 
  Volume2, 
  VolumeX, 
  Calendar,
  Search,
  Home,
  Building2,
  CheckCircle2,
  Users,
  MessageSquareText,
  Camera,
  MapPin,
  Phone,
  Calculator
} from 'lucide-react';
import { MOSQUE_INFO } from '../data/mosqueData';
import mosqueLogoImg from '../assets/images/ayesha_siddiqa_logo_1787296321742.jpg';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenDonateModal: (causeId?: string) => void;
  onOpenPrayerSchedule: () => void;
  onOpenSearch: (initialQuery?: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  targetId: string;
  isDonate?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenDonateModal,
  onOpenPrayerSchedule,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [nextPrayerInfo, setNextPrayerInfo] = useState<{ name: string; time: string; remaining: string }>({
    name: 'Asr',
    time: '05:40 PM',
    remaining: 'in 42m',
  });
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const sidebarNavItems: NavItem[] = [
    { id: 'home', label: 'Home', targetId: 'home' },
    { id: 'prayer-times', label: 'Prayer Times', targetId: 'prayer-times' },
    { id: 'events', label: 'Events', targetId: 'events' },
    { id: 'ask-imam', label: 'Ask Imam', targetId: 'ask-imam' },
    { id: 'gallery', label: 'Gallery', targetId: 'gallery' },
    { id: 'location', label: 'Location', targetId: 'location' },
    { id: 'contact-us', label: 'Contact Us', targetId: 'contact' },
    { id: 'zakat-calculator', label: 'Zakat Calculator', targetId: 'zakat-calculator' },
    { id: 'donate-sadaqah', label: 'Donate & Sadaqah', targetId: 'donate-sadaqah', isDonate: true },
  ];

  const handleNavClick = (item: NavItem) => {
    setActiveTab(item.id);
    setMobileMenuOpen(false);

    if (item.targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(item.targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getNavIcon = (id: string) => {
    switch (id) {
      case 'home':
        return <Home className="w-4 h-4 text-emerald-400" />;
      case 'prayer-times':
        return <Clock className="w-4 h-4 text-emerald-400" />;
      case 'events':
        return <Calendar className="w-4 h-4 text-emerald-400" />;
      case 'about-us':
        return <Building2 className="w-4 h-4 text-emerald-400" />;
      case 'facilities':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'ask-imam':
        return <MessageSquareText className="w-4 h-4 text-emerald-400" />;
      case 'gallery':
        return <Camera className="w-4 h-4 text-emerald-400" />;
      case 'location':
        return <MapPin className="w-4 h-4 text-emerald-400" />;
      case 'contact-us':
        return <Phone className="w-4 h-4 text-emerald-400" />;
      case 'zakat-calculator':
        return <Calculator className="w-4 h-4 text-emerald-400" />;
      case 'donate-sadaqah':
        return <Heart className="w-4 h-4 fill-amber-400 text-amber-400" />;
      default:
        return null;
    }
  };

  const playAdhanAudioSample = () => {
    setAudioEnabled(!audioEnabled);
    if (!audioEnabled) {
      try {
        const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 1.2);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 1.2);
      } catch (e) {
        console.log(e);
      }
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-[#0c1a14] border-b border-emerald-900/60 text-stone-100 shadow-md">
      {/* Top Bar with Bismillah & Live Islamic Info - Slim & Compact */}
      <div className="bg-[#08140f] text-emerald-100 text-[11px] px-3 sm:px-4 py-1 border-b border-emerald-950/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-1.5">
          {/* Bismillah Calligraphy */}
          <div className="flex items-center gap-2">
            <span className="font-arabic text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </span>
            <span className="hidden sm:inline text-emerald-300/40">•</span>
            <span className="hidden sm:inline text-emerald-200/90 text-[11px]">
              3 Rabi' al-Awwal 1448 AH
            </span>
          </div>

          {/* Live Clock & Next Prayer Info */}
          <div className="flex items-center gap-3 text-stone-300">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-400" />
              <span className="font-mono text-emerald-300 text-[11px]">{currentTime || '00:00:00'}</span>
            </div>

            <div className="hidden md:flex items-center gap-1.5 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/60 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
              <span className="text-stone-300">Next:</span>
              <strong className="text-amber-300 font-semibold">{nextPrayerInfo.name} ({nextPrayerInfo.time})</strong>
              <span className="text-emerald-300 text-[10px]">{nextPrayerInfo.remaining}</span>
            </div>

            {/* Adhan Chime Notification button */}
            <button
              id="adhan-audio-btn"
              onClick={playAdhanAudioSample}
              title={audioEnabled ? 'Adhan alert active' : 'Click to test Adhan chime'}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-200 transition-colors cursor-pointer text-[10px] border border-emerald-800/40"
            >
              {audioEnabled ? (
                <>
                  <Volume2 className="w-3 h-3 text-amber-400 animate-pulse" />
                  <span className="text-amber-300">Adhan Alert On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3 h-3 text-stone-400" />
                  <span>Adhan Alert</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar - Compact Height & Foreground Clarity */}
      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between">
        {/* Brand & Logo */}
        <div 
          onClick={() => handleNavClick(sidebarNavItems[0])} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="mosque-logo-brand"
        >
          {/* Islamic Emblem Logo */}
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden border border-amber-400/80 shadow-xs group-hover:border-amber-300 transition-all bg-emerald-950 shrink-0">
            <img
              src={mosqueLogoImg}
              alt="Ayesha Siddiqa Mosque Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-display font-bold text-sm sm:text-base md:text-lg text-stone-100 tracking-normal group-hover:text-amber-300 transition-colors leading-tight">
                Ayesha Sadiqqa Mosque
              </h1>
              <span className="hidden lg:inline-block px-1.5 py-0.5 rounded text-[9px] bg-emerald-950 text-amber-300 border border-emerald-800 font-medium">
                Gaggoo Mandi
              </span>
            </div>
            <p className="font-arabic text-[11px] text-amber-200/90 font-normal leading-none mt-0.5">
              {MOSQUE_INFO.arabicName}
            </p>
          </div>
        </div>

        {/* Desktop Quick Nav Links */}
        <div className="hidden xl:flex items-center gap-0.5 max-w-[55vw] overflow-x-auto no-scrollbar">
          {sidebarNavItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNavClick(item)}
              className={`px-1.5 xl:px-2 py-1 rounded-md text-[11px] xl:text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeTab === item.id
                  ? 'bg-emerald-900/90 text-amber-300 border border-emerald-700/60 shadow-xs'
                  : 'text-stone-300 hover:text-stone-100 hover:bg-stone-800/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Global Search Bar Button */}
          <button
            id="nav-search-btn"
            onClick={() => onOpenSearch()}
            className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-stone-900/90 hover:bg-stone-800 text-stone-200 text-xs font-medium border border-emerald-800/60 hover:border-amber-400/50 flex items-center gap-1.5 transition-all cursor-pointer group shadow-xs"
            title="Search prayer times, courses, services, events, zakat (⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline text-stone-300 group-hover:text-stone-100">Search</span>
            <kbd className="hidden lg:inline-flex items-center text-[9px] font-mono px-1.5 py-0.2 rounded bg-stone-950 text-stone-400 border border-stone-800">
              ⌘K
            </kbd>
          </button>

          <button
            id="quick-timetable-btn"
            onClick={onOpenPrayerSchedule}
            className="hidden sm:flex px-2.5 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-medium border border-stone-800 items-center gap-1 transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden xl:inline">Timetable</span>
          </button>

          <button
            id="nav-donate-cta"
            onClick={() => onOpenDonateModal()}
            className="hidden sm:flex relative px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow-sm items-center gap-1.5 transition-all cursor-pointer transform active:scale-95 whitespace-nowrap"
          >
            <Heart className="w-3.5 h-3.5 fill-stone-950" />
            <span>Donate</span>
          </button>

          {/* Hamburger / Sidebar Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 hover:text-white border border-stone-800 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            aria-label="Toggle navigation menu"
            title="Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span className="hidden sm:inline text-xs font-semibold text-stone-200">Menu</span>
          </button>
        </div>
      </nav>

      {/* Responsive Hamburger / Sidebar Navigation Drawer & Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop Overlay */}
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Sidebar Panel */}
          <aside 
            id="sidebar-navigation"
            className="fixed top-0 right-0 h-full w-full max-w-xs sm:max-w-sm bg-stone-950 text-stone-100 shadow-2xl z-50 flex flex-col border-l border-emerald-900/60 overflow-y-auto"
          >
            {/* Sidebar Header */}
            <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-900/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg overflow-hidden border border-amber-400/60 bg-emerald-950 shrink-0">
                  <img
                    src={mosqueLogoImg}
                    alt="Ayesha Siddiqa Mosque"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-display font-bold text-sm sm:text-base text-white">
                    Ayesha Siddiqa Mosque
                  </h2>
                  <p className="font-arabic text-[11px] text-amber-300/90">
                    {MOSQUE_INFO.arabicName}
                  </p>
                </div>
              </div>

              <button
                id="close-sidebar-btn"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-700 transition-colors cursor-pointer"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sidebar Navigation Items: Exactly 1 to 10 */}
            <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                Navigation
              </div>

              {sidebarNavItems.slice(0, 10).map((item, index) => (
                <button
                  key={item.id}
                  id={`sidebar-${item.id}`}
                  onClick={() => handleNavClick(item)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-medium flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-emerald-900/60 text-amber-300 border border-emerald-700/60 shadow-sm'
                      : 'text-stone-300 hover:text-white hover:bg-stone-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      {getNavIcon(item.id)}
                    </span>
                    <span>{item.label}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Option: Donate & Sadaqah */}
            <div className="p-4 border-t border-stone-800 bg-stone-900/50 space-y-2">
              <button
                id="sidebar-donate-sadaqah"
                onClick={() => handleNavClick(sidebarNavItems[10])}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 transition-all cursor-pointer transform active:scale-98"
              >
                <Heart className="w-4 h-4 fill-stone-950" />
                <span>Donate & Sadaqah</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};


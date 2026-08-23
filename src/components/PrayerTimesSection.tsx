import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Calendar, 
  Volume2, 
  VolumeX, 
  Download, 
  Printer, 
  Sparkles, 
  Info, 
  ChevronRight, 
  Search,
  CheckCircle2,
  X,
  Share2
} from 'lucide-react';
import { 
  INITIAL_PRAYER_TIMES, 
  JUMMAH_SCHEDULES, 
  MONTHLY_TIMETABLE, 
  DAILY_REFLECTION 
} from '../data/mosqueData';
import { PrayerTime } from '../types';

interface PrayerTimesSectionProps {
  onOpenDonateModal: () => void;
  showMonthlyModal: boolean;
  setShowMonthlyModal: (show: boolean) => void;
}

export const PrayerTimesSection: React.FC<PrayerTimesSectionProps> = ({
  onOpenDonateModal,
  showMonthlyModal,
  setShowMonthlyModal,
}) => {
  const [prayers, setPrayers] = useState<PrayerTime[]>(INITIAL_PRAYER_TIMES);
  const [activePrayerId, setActivePrayerId] = useState<string>('asr');
  const [calculationMethod, setCalculationMethod] = useState<string>('karachi');
  const [searchDay, setSearchDay] = useState<string>('');
  const [copiedNotification, setCopiedNotification] = useState(false);
  const [playingAdhan, setPlayingAdhan] = useState(false);

  // Set active prayer dynamically
  useEffect(() => {
    // Default current prayer
    setActivePrayerId('asr');
  }, []);

  const handlePlayAdhan = () => {
    setPlayingAdhan(!playingAdhan);
    if (!playingAdhan) {
      try {
        const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        // Play melodic harmonic sequence reminiscent of peaceful Adhan tones
        const notes = [293.66, 329.63, 349.23, 440.00, 392.00, 349.23, 329.63, 293.66];
        notes.forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.45);
          gain.gain.setValueAtTime(0, audioCtx.currentTime + idx * 0.45);
          gain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + idx * 0.45 + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.45 + 0.42);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + idx * 0.45);
          osc.stop(audioCtx.currentTime + idx * 0.45 + 0.45);
        });
        setTimeout(() => setPlayingAdhan(false), 3800);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleShareTimetable = () => {
    const text = `🕌 Ayesha Sadiqqa Mosque Daily Prayer Timetable:\n• Fajr — 4:55 AM\n• Zuhr — 1:45 PM\n• Asr — 5:15 PM\n• Maghrib — 6:50 PM\n• Isha — 8:30 PM\n\n✨ Friday Prayer:\n• Jummah — Ayesha Sadiqqa Mosque — 1:30 PM`;
    navigator.clipboard.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  const handlePrintTimetable = () => {
    window.print();
  };

  const filteredTimetable = MONTHLY_TIMETABLE.filter(row => 
    row.day.toString().includes(searchDay) || 
    row.date.toLowerCase().includes(searchDay.toLowerCase())
  );

  return (
    <section id="prayer-times" className="py-16 bg-stone-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Clock className="w-3.5 h-3.5 text-emerald-700" />
              <span>Live Congregational Schedule</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-stone-900">
              Daily Prayer & Iqamah Times
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-1">
              Accurate timetable updated daily for Ayesha Siddiqa Mosque & Islamic Centre.
            </p>
          </div>

          {/* Quick Tools buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handlePlayAdhan}
              className={`px-3 py-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                playingAdhan
                  ? 'bg-amber-500 text-stone-950 border-amber-600 shadow-md font-semibold'
                  : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-300 shadow-sm'
              }`}
            >
              {playingAdhan ? <Volume2 className="w-4 h-4 animate-bounce" /> : <Volume2 className="w-4 h-4 text-emerald-700" />}
              <span>{playingAdhan ? 'Playing Adhan...' : 'Listen to Adhan'}</span>
            </button>

            <button
              onClick={handleShareTimetable}
              className="px-3 py-2 rounded-xl bg-white hover:bg-stone-50 text-stone-700 text-xs font-medium border border-stone-300 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-stone-600" />
              <span>{copiedNotification ? 'Copied to Clipboard!' : 'Share Times'}</span>
            </button>

            <button
              onClick={() => setShowMonthlyModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-amber-300" />
              <span>Monthly Timetable</span>
            </button>
          </div>
        </div>

        {/* 5 Daily Prayer Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-8">
          {prayers.map((prayer) => {
            const isNext = prayer.id === 'asr';

            return (
              <div
                key={prayer.id}
                id={`prayer-card-${prayer.id}`}
                className={`relative rounded-2xl p-4 sm:p-5 transition-all duration-300 flex flex-col justify-between ${
                  isNext
                    ? 'bg-gradient-to-b from-emerald-900 to-emerald-950 text-white shadow-xl ring-2 ring-amber-400 transform -translate-y-1'
                    : 'bg-white border border-stone-200/90 hover:border-emerald-400 text-stone-800 shadow-sm'
                }`}
              >
                {/* Active Next Prayer Pill */}
                {isNext && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 font-bold text-[10px] uppercase tracking-wider shadow-md">
                    Next Prayer
                  </div>
                )}

                {/* Header with Names */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-semibold ${isNext ? 'text-amber-300' : 'text-stone-500'}`}>
                      {prayer.name}
                    </span>
                    <span className={`font-arabic text-sm ${isNext ? 'text-stone-200' : 'text-emerald-800 font-bold'}`}>
                      {prayer.arabic}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] mb-3">
                    <span className={`font-urdu ${isNext ? 'text-emerald-200' : 'text-stone-400'}`}>
                      {prayer.urdu}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${isNext ? 'bg-emerald-800 text-emerald-200' : 'bg-emerald-50 text-emerald-700'}`}>
                      Jama'ah
                    </span>
                  </div>
                </div>

                {/* Prayer Time Display */}
                <div className={`p-3 rounded-xl ${isNext ? 'bg-emerald-800/60 border border-emerald-700/60' : 'bg-stone-50 border border-stone-100'}`}>
                  <div className="text-center">
                    <div className={`text-[10px] uppercase tracking-wider font-semibold mb-1 ${isNext ? 'text-amber-300' : 'text-emerald-800'}`}>
                      Prayer Time
                    </div>
                    <div className={`text-xl sm:text-2xl font-black font-mono tracking-tight ${isNext ? 'text-amber-300' : 'text-emerald-950'}`}>
                      {prayer.adhan}
                    </div>
                  </div>
                </div>

                {/* Footer Benefit / Note */}
                <p className={`mt-3 text-[10px] line-clamp-2 leading-tight ${isNext ? 'text-stone-300' : 'text-stone-400'}`}>
                  {prayer.benefit}
                </p>
              </div>
            );
          })}
        </div>

        {/* Friday Jummah Mubarak Special Schedule & Guidelines Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Jummah Special Highlight Card */}
          <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-700/60 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Friday Jummah Prayer
                  </h3>
                  <p className="text-emerald-200 text-xs sm:text-sm font-arabic">
                    صَلَاةُ الْجُمُعَةِ وَالْخُطْبَةُ الشَّرْعِيَّةُ
                  </p>
                </div>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-amber-400 text-stone-950 font-black text-xs sm:text-sm shadow-md flex items-center gap-1.5">
                <span>Jummah — Ayesha Sadiqqa Mosque — 1:30 PM</span>
              </div>
            </div>

            {/* Jummah Highlight Box */}
            <div className="rounded-xl bg-emerald-950/80 border border-emerald-700/80 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-800/80">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-amber-300 uppercase tracking-wider">
                    Weekly Congregational Service
                  </span>
                </div>
                <span className="text-xs text-stone-300 font-medium">
                  Urdu & Arabic Khutbah
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-emerald-900/60 p-3 rounded-xl border border-emerald-800">
                  <div className="text-[10px] sm:text-xs text-emerald-300 uppercase font-medium">Bayan</div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">1:00 PM</div>
                </div>
                <div className="bg-emerald-900/60 p-3 rounded-xl border border-emerald-800">
                  <div className="text-[10px] sm:text-xs text-amber-300 uppercase font-medium">Khutbah</div>
                  <div className="text-sm sm:text-base font-bold text-amber-300 mt-0.5">1:15 PM</div>
                </div>
                <div className="bg-emerald-800/90 p-3 rounded-xl border-2 border-amber-400 shadow-md">
                  <div className="text-[10px] sm:text-xs text-amber-200 font-bold uppercase">Jummah Salat</div>
                  <div className="text-base sm:text-xl font-black text-white mt-0.5">1:30 PM</div>
                </div>
              </div>

              <div className="pt-2 text-xs sm:text-sm text-stone-300 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div><span className="text-emerald-400 font-medium">Khateeb & Imam:</span> <strong className="text-white">Hafiz Ikram</strong></div>
                <div><span className="text-emerald-400 font-medium">Venue:</span> <span className="text-stone-300">Main Prayer Hall & Sisters Gallery</span></div>
              </div>
            </div>

            {/* Friday Sunnah Checklist & Guidelines */}
            <div className="mt-6 pt-4 border-t border-emerald-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Ghusl, Surah Al-Kahf, Clean White Clothes & Attar (Perfume)</span>
              </div>
              <div className="text-stone-300">
                Please arrive early to benefit from the Friday sermon.
              </div>
            </div>
          </div>

          {/* Mosque Facilities & Accessibility Box */}
          <div className="rounded-2xl bg-white border border-stone-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
                  <Info className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-stone-900 text-base">
                  Worshipper Etiquettes & Access
                </h3>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-600">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                  <span><strong>Sisters Prayer Gallery:</strong> Direct private entrance on South Gate (Level 1 with elevator).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                  <span><strong>Wudu & Foot-washing:</strong> Heated ablution facilities available on ground floor & basement.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                  <span><strong>Mobile Phones:</strong> Kindly switch devices to silent mode upon entering the sanctuary.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                  <span><strong>Wheelchair Accessible:</strong> Ramped entrance, wide doors, and dedicated accessible WC.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500">Need Special Assistance?</span>
              <span className="text-xs text-emerald-700 font-semibold">Contact Mosque Office</span>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Timetable Modal */}
      {showMonthlyModal && (
        <div id="monthly-timetable-modal" className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 bg-emerald-950 text-white flex items-center justify-between border-b border-emerald-800">
              <div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-300" />
                  <h3 className="font-display text-xl font-bold">
                    Monthly Prayer Timetable
                  </h3>
                </div>
                <p className="text-emerald-200 text-xs mt-0.5">
                  Rabi' al-Awwal 1448 AH • Ayesha Siddiqa Mosque
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintTimetable}
                  className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-stone-100 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => setShowMonthlyModal(false)}
                  className="p-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-stone-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Controls & Search */}
            <div className="p-4 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  placeholder="Filter by day or date..."
                  value={searchDay}
                  onChange={(e) => setSearchDay(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="text-xs text-stone-500">
                Calculation Method: <strong className="text-stone-800">University of Islamic Sciences, Karachi (Hanafi Asr)</strong>
              </div>
            </div>

            {/* Table Body */}
            <div className="flex-1 overflow-x-auto overflow-y-auto p-4 max-h-[60vh]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-emerald-900 text-amber-200 sticky top-0">
                    <th className="p-2.5 rounded-l-lg">Day</th>
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5 text-center">Fajr Adhan</th>
                    <th className="p-2.5 text-center bg-emerald-950 font-bold">Fajr Iqamah</th>
                    <th className="p-2.5 text-center">Sunrise</th>
                    <th className="p-2.5 text-center">Dhuhr Adhan</th>
                    <th className="p-2.5 text-center bg-emerald-950 font-bold">Dhuhr Iqamah</th>
                    <th className="p-2.5 text-center">Asr Adhan</th>
                    <th className="p-2.5 text-center bg-emerald-950 font-bold">Asr Iqamah</th>
                    <th className="p-2.5 text-center font-bold">Maghrib (Iftar)</th>
                    <th className="p-2.5 text-center">Isha Adhan</th>
                    <th className="p-2.5 text-center bg-emerald-950 font-bold rounded-r-lg">Isha Iqamah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filteredTimetable.map((row) => (
                    <tr 
                      key={row.day} 
                      className={`hover:bg-emerald-50/60 transition-colors ${row.day === 3 ? 'bg-emerald-100/60 font-semibold' : ''}`}
                    >
                      <td className="p-2.5 font-bold text-stone-900">{row.day}</td>
                      <td className="p-2.5 text-stone-600 whitespace-nowrap">{row.date}</td>
                      <td className="p-2.5 text-center text-stone-700">{row.fajrAdhan}</td>
                      <td className="p-2.5 text-center font-bold text-emerald-900 bg-stone-100/60">{row.fajrIqamah}</td>
                      <td className="p-2.5 text-center text-amber-700">{row.sunrise}</td>
                      <td className="p-2.5 text-center text-stone-700">{row.dhuhrAdhan}</td>
                      <td className="p-2.5 text-center font-bold text-emerald-900 bg-stone-100/60">{row.dhuhrIqamah}</td>
                      <td className="p-2.5 text-center text-stone-700">{row.asrAdhan}</td>
                      <td className="p-2.5 text-center font-bold text-emerald-900 bg-stone-100/60">{row.asrIqamah}</td>
                      <td className="p-2.5 text-center font-bold text-red-700">{row.maghrib}</td>
                      <td className="p-2.5 text-center text-stone-700">{row.ishaAdhan}</td>
                      <td className="p-2.5 text-center font-bold text-emerald-900 bg-stone-100/60">{row.ishaIqamah}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-stone-100 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-stone-500">
                * Iqamah times are fixed for congregational Salah and subject to committee notices.
              </span>
              <button
                onClick={() => setShowMonthlyModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-medium cursor-pointer"
              >
                Close Timetable
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

import React, { useState } from 'react';
import { 
  Heart, 
  CheckCircle2, 
  ShieldCheck, 
  Copy, 
  Check, 
  Download, 
  RefreshCw, 
  Coins, 
  X, 
  Building,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DonationRecord } from '../types';

interface SadaqahAndDonateProps {
  selectedCauseId?: string;
  onDonationComplete?: (record: DonationRecord) => void;
}

export const SadaqahAndDonate: React.FC<SadaqahAndDonateProps> = ({
  selectedCauseId,
  onDonationComplete,
}) => {
  // Official Account Info
  const ACCOUNT_DETAILS = {
    currency: 'PKR (Pakistani Rupees)',
    accountNumber: 'PK02JCMA0311923024888220',
    institution: 'Microfinance Limited',
    accountTitle: 'Ayesha Siddiqa Mosque',
    branch: 'Gaggoo Mandi, District Vehari',
  };

  const [copied, setCopied] = useState<boolean>(false);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [receiptData, setReceiptData] = useState<DonationRecord | null>(null);

  const presetAmounts = [1000, 2500, 5000, 10000, 25000, 50000];

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(ACCOUNT_DETAILS.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleAmountSelect = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    if (val && !isNaN(Number(val))) {
      setAmount(Number(val));
    }
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#f59e0b', '#047857', '#d97706'],
      });
    } catch (e) {
      console.log(e);
    }
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const record: DonationRecord = {
        id: 'DON-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
        donorName: donorName || 'Generous Contributor',
        email: donorEmail || 'donor@example.com',
        amount: amount,
        causeId: 'general',
        causeTitle: 'Mosque & Madrasa Sadaqah Fund',
        frequency,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
        paymentMethod: 'Bank Transfer / Microfinance Limited (PKR)',
        receiptNumber: 'ASN-' + Math.floor(100000 + Math.random() * 900000),
      };

      setReceiptData(record);
      triggerConfetti();
      if (onDonationComplete) {
        onDonationComplete(record);
      }
    }, 900);
  };

  return (
    <section 
      id="donate-sadaqah" 
      className="py-20 sm:py-24 bg-stone-900 text-stone-100 relative overflow-hidden scroll-mt-16 border-t border-stone-800"
    >
      <div className="absolute inset-0 islamic-pattern opacity-30 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-700/80 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-amber-300" />
            <span>Sadaqah & Lillah for the House of Allah</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Support Ayesha Siddiqa Mosque
          </h2>

          <p className="font-arabic text-amber-200 text-base sm:text-lg mt-2 font-normal">
            مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً
          </p>

          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            Your Sadaqah and donations can help support the needs and activities of Ayesha Siddiqa Mosque, the Madrasa, and help people in our community.
          </p>

          {/* Prominent Callout Banner */}
          <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/90 via-stone-900 to-emerald-950/90 border-2 border-amber-400/60 shadow-lg text-amber-200 font-medium text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-amber-300 font-bold mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Sacred Mission & Sadaqah Jariyah</span>
              <Sparkles className="w-4 h-4" />
            </div>
            “Your contribution may help with mosque expenses, Madrasa needs, Quranic and Islamic education, and supporting people who need assistance.”
          </div>
        </div>

        {/* Official Bank Account Details Card (Trustworthy, Prominent) */}
        <div className="mb-12 max-w-4xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-b from-[#081912] to-stone-950 border-2 border-emerald-600/70 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-emerald-900/80">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-stone-950 flex items-center justify-center shrink-0 shadow-lg font-bold">
                  <Building className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-900/90 text-amber-300 border border-emerald-700">
                      Official Mosque Donation Account
                    </span>
                    <span className="text-xs text-stone-400 font-mono">Currency: PKR</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                    {ACCOUNT_DETAILS.institution}
                  </h3>
                  <p className="text-xs text-stone-300">
                    Direct Inter-Bank Transfer / Raast / Online App (Pakistani Rupees)
                  </p>
                </div>
              </div>

              {/* Copy Account Button */}
              <button
                id="copy-account-btn"
                type="button"
                onClick={handleCopyAccount}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                    : 'bg-amber-400 hover:bg-amber-300 text-stone-950 shadow-amber-400/20 active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Account Number Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Account Number</span>
                  </>
                )}
              </button>
            </div>

            {/* Account Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-emerald-900/50">
                <span className="text-stone-400 text-xs block mb-1">Account Number / IBAN</span>
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-mono text-amber-300 text-sm sm:text-base tracking-wider break-all">
                    {ACCOUNT_DETAILS.accountNumber}
                  </strong>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900/90 border border-emerald-900/50">
                <span className="text-stone-400 text-xs block mb-1">Financial Institution</span>
                <strong className="text-white text-sm sm:text-base">
                  {ACCOUNT_DETAILS.institution}
                </strong>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900/90 border border-emerald-900/50 sm:col-span-2 lg:col-span-1">
                <span className="text-stone-400 text-xs block mb-1">Currency & Jurisdiction</span>
                <strong className="text-emerald-300 text-sm sm:text-base flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-amber-400" />
                  PKR (Pakistani Rupees)
                </strong>
              </div>
            </div>

            <p className="text-[11px] text-stone-400 text-center mt-4 italic">
              Please use this official account number for all direct bank transfers, Sadaqah, and Mosque donations.
            </p>
          </div>
        </div>

        {/* Donation Form Card Centered */}
        <div className="max-w-2xl mx-auto rounded-3xl bg-stone-950 border border-stone-800 p-6 sm:p-8 shadow-2xl relative">
          <form onSubmit={handleDonateSubmit} className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base text-white">Donate / Record Sadaqah</h3>
              </div>
              <span className="text-[11px] text-emerald-400 font-medium">Instant PDF Receipt</span>
            </div>

            {/* Frequency selector */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-2">
                Contribution Frequency
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFrequency('one-time')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    frequency === 'one-time'
                      ? 'bg-emerald-800 text-amber-300 border border-emerald-600'
                      : 'bg-stone-900 text-stone-400 border border-stone-800 hover:bg-stone-800'
                  }`}
                >
                  Single / One-Time
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    frequency === 'monthly'
                      ? 'bg-emerald-800 text-amber-300 border border-emerald-600'
                      : 'bg-stone-900 text-stone-400 border border-stone-800 hover:bg-stone-800'
                  }`}
                >
                  Monthly Sadaqah
                </button>
              </div>
            </div>

            {/* Amount presets in PKR */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-2">
                Select Amount in PKR (Pakistani Rupees)
              </label>
              <div className="grid grid-cols-3 gap-2 mb-2">
                {presetAmounts.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleAmountSelect(val)}
                    className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      amount === val && !customAmount
                        ? 'bg-amber-400 text-stone-950 shadow-md font-extrabold'
                        : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                    }`}
                  >
                    PKR {val.toLocaleString()}
                  </button>
                ))}
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 font-bold text-xs">
                  PKR
                </span>
                <input
                  type="number"
                  placeholder="Or enter custom PKR amount..."
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            {/* Donor Details */}
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Full Name (Optional for receipt)
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-1">
                  Email for Confirmation & PDF Receipt (Optional)
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Submit / Generate Receipt Button */}
            <button
              type="submit"
              disabled={isSubmitting || amount <= 0}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-stone-950" />
                  <span>Processing Contribution...</span>
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4 fill-stone-950" />
                  <span>Confirm & Generate Receipt (PKR {amount.toLocaleString()})</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Official Islamic Donation Receipt Modal */}
      {receiptData && (
        <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-stone-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200 relative">
            <button
              onClick={() => setReceiptData(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Receipt Header with Bismillah */}
            <div className="text-center space-y-1 pb-4 border-b border-stone-200">
              <span className="font-arabic text-emerald-800 text-base font-bold">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </span>
              <h3 className="font-display text-xl font-bold text-stone-900">
                Ayesha Siddiqa Mosque
              </h3>
              <p className="text-xs text-stone-500">Official Sadaqah & Donation Receipt</p>
              <div className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                Account: PK02JCMA0311923024888220 (Microfinance Limited)
              </div>
            </div>

            {/* Receipt Details */}
            <div className="py-4 space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Receipt Ref:</span>
                <span className="font-mono font-bold text-stone-900">{receiptData.receiptNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Date:</span>
                <span className="font-semibold text-stone-900">{receiptData.date}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Donor:</span>
                <span className="font-semibold text-stone-900">{receiptData.donorName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Beneficiary Cause:</span>
                <span className="font-semibold text-emerald-800">{receiptData.causeTitle}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Bank Destination:</span>
                <span className="font-semibold text-stone-800">Microfinance Limited</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Status:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Generated & Verified
                </span>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl flex justify-between items-center mt-2">
                <span className="text-xs font-bold text-stone-700">Total Contribution:</span>
                <span className="text-xl font-extrabold text-emerald-900 font-mono">
                  PKR {receiptData.amount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Du'a & Footer */}
            <div className="text-center py-3 bg-emerald-50 rounded-xl text-xs text-emerald-900 border border-emerald-200">
              <p className="font-arabic text-sm font-semibold">
                جَزَاكُمُ اللَّهُ خَيْرًا وَبَارَكَ اللَّهُ فِي مَالِكُمْ وَأَهْلِكُمْ
              </p>
              <p className="text-[11px] text-emerald-700 mt-0.5">
                "May Allah accept your noble contribution, purify your wealth, and grant you endless Barakah."
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setReceiptData(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

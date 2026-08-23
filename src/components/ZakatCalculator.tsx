import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Coins, 
  HelpCircle, 
  RotateCcw, 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  TrendingUp,
  Landmark,
  Wallet,
  Scale
} from 'lucide-react';

export const ZakatCalculator: React.FC = () => {
  // Asset Fields (All in PKR)
  const [cashInHand, setCashInHand] = useState<string>('');
  const [bankBalance, setBankBalance] = useState<string>('');
  const [goldValue, setGoldValue] = useState<string>('');
  const [silverValue, setSilverValue] = useState<string>('');
  const [businessStock, setBusinessStock] = useState<string>('');
  const [sharesInvestments, setSharesInvestments] = useState<string>('');
  const [moneyOwedToYou, setMoneyOwedToYou] = useState<string>('');

  // Liabilities Fields (All in PKR)
  const [debtsDue, setDebtsDue] = useState<string>('');
  const [billsDue, setBillsDue] = useState<string>('');

  // Active Nisab reference (Informational standard)
  const [nisabStandard, setNisabStandard] = useState<'silver' | 'gold'>('silver');

  // Approximate reference values in PKR (informative)
  const NISAB_SILVER_PKR = 155000; // ~52.5 tolas / 612.36g silver approx
  const NISAB_GOLD_PKR = 1950000;  // ~7.5 tolas / 87.48g gold approx

  const totalAssets = useMemo(() => {
    const cash = Number(cashInHand) || 0;
    const bank = Number(bankBalance) || 0;
    const gold = Number(goldValue) || 0;
    const silver = Number(silverValue) || 0;
    const stock = Number(businessStock) || 0;
    const shares = Number(sharesInvestments) || 0;
    const owed = Number(moneyOwedToYou) || 0;
    return cash + bank + gold + silver + stock + shares + owed;
  }, [cashInHand, bankBalance, goldValue, silverValue, businessStock, sharesInvestments, moneyOwedToYou]);

  const totalLiabilities = useMemo(() => {
    const debts = Number(debtsDue) || 0;
    const bills = Number(billsDue) || 0;
    return debts + bills;
  }, [debtsDue, billsDue]);

  const netZakatableWealth = useMemo(() => {
    const net = totalAssets - totalLiabilities;
    return net > 0 ? net : 0;
  }, [totalAssets, totalLiabilities]);

  // Estimated Zakat is exactly 2.5% of eligible net wealth
  const estimatedZakat = useMemo(() => {
    return netZakatableWealth * 0.025;
  }, [netZakatableWealth]);

  const activeNisabThreshold = nisabStandard === 'silver' ? NISAB_SILVER_PKR : NISAB_GOLD_PKR;
  const isAboveNisab = netZakatableWealth >= activeNisabThreshold;

  const handleReset = () => {
    setCashInHand('');
    setBankBalance('');
    setGoldValue('');
    setSilverValue('');
    setBusinessStock('');
    setSharesInvestments('');
    setMoneyOwedToYou('');
    setDebtsDue('');
    setBillsDue('');
  };

  const scrollToDonate = () => {
    const element = document.getElementById('donate-sadaqah');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="zakat-calculator" 
      className="py-20 sm:py-24 bg-[#faf8f5] text-stone-900 relative overflow-hidden scroll-mt-16 border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-emerald-700" />
            <span>Islamic Financial Obligation</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 tracking-tight leading-tight">
            Live Zakat Calculator
          </h2>

          <p className="font-arabic text-emerald-800 text-base sm:text-lg mt-2 font-semibold">
            وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَأَقْرِضُوا اللَّهَ قَرْضًا حَسَنًا
          </p>

          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Calculate your annual Zakat with precision. All asset and liability calculations are computed automatically in Pakistani Rupees (PKR).
          </p>

          {/* Prominent Scholar Advice Banner */}
          <div className="mt-5 p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs sm:text-sm font-medium leading-relaxed max-w-2xl mx-auto flex items-start gap-3 text-left shadow-xs">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-amber-900 block mb-0.5">Important Islamic Guidance:</strong>
              “This calculator provides an estimate. For personal Zakat rulings and Nisab determination, please consult a qualified Islamic scholar.”
            </div>
          </div>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Columns: Inputs for Assets & Liabilities */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Liquid Cash & Savings */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-stone-900">
                    1. Cash & Bank Savings (PKR)
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Available cash in hand, digital wallets, bank deposits & savings
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Cash at Home & Hand (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={cashInHand}
                      onChange={(e) => setCashInHand(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Bank Accounts Balance (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={bankBalance}
                      onChange={(e) => setBankBalance(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Gold, Silver & Precious Metals */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Coins className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-stone-900">
                    2. Gold, Silver & Precious Assets (PKR)
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Market valuation of gold jewellery, coins, bullion & silver
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Value of Gold Owned (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={goldValue}
                      onChange={(e) => setGoldValue(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Value of Silver Owned (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={silverValue}
                      onChange={(e) => setSilverValue(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Business Inventory & Investments */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-stone-900">
                    3. Business Assets, Shares & Monies Owed (PKR)
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Trade merchandise, stocks, and strong debts owed to you
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Stock for Sale (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={businessStock}
                      onChange={(e) => setBusinessStock(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Shares / Mutual Funds
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={sharesInvestments}
                      onChange={(e) => setSharesInvestments(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Debts Owed to You (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={moneyOwedToYou}
                      onChange={(e) => setMoneyOwedToYou(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Deductible Liabilities & Debts */}
            <div className="bg-stone-50 rounded-3xl p-5 sm:p-6 border border-red-200/70 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-red-100">
                <div className="w-8 h-8 rounded-lg bg-red-100 text-red-800 flex items-center justify-center font-bold">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-stone-900">
                    4. Deductions & Immediate Liabilities (PKR)
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Immediate debts, loans and overdue bills to be deducted
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Debts & Immediate Loans Due (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={debtsDue}
                      onChange={(e) => setDebtsDue(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-white border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Due Utility / Rent Bills (PKR)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold">
                      Rs.
                    </span>
                    <input
                      type="number"
                      placeholder="0"
                      value={billsDue}
                      onChange={(e) => setBillsDue(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 rounded-xl bg-white border border-stone-200 text-stone-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Zakat Summary Card */}
          <div className="lg:col-span-5 sticky top-24 space-y-4">
            <div className="rounded-3xl bg-gradient-to-b from-[#091e15] to-stone-950 text-white border-2 border-emerald-700/80 p-6 sm:p-7 shadow-2xl space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-emerald-900/80">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-base text-white">
                    Zakat Computation (2.5%)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1 text-[11px] text-stone-400 hover:text-amber-300 transition-colors cursor-pointer"
                  title="Clear all fields"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Nisab Threshold Guide */}
              <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-800/60 text-xs space-y-2">
                <div className="flex items-center justify-between text-stone-300">
                  <span className="font-semibold text-emerald-200">Nisab Benchmark:</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setNisabStandard('silver')}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                        nisabStandard === 'silver'
                          ? 'bg-amber-400 text-stone-950'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      Silver (~612g)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNisabStandard('gold')}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                        nisabStandard === 'gold'
                          ? 'bg-amber-400 text-stone-950'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      Gold (~87g)
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-stone-300 leading-normal">
                  Reference Nisab: <strong className="text-amber-300">PKR {activeNisabThreshold.toLocaleString()}</strong>. If your net wealth has remained at or above this threshold for one lunar year (Hawl), Zakat is obligatory at 2.5%.
                </p>
              </div>

              {/* Breakdown Rows */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between text-stone-300 py-1 border-b border-stone-800/80">
                  <span>Gross Zakatable Assets:</span>
                  <strong className="text-white font-mono">
                    PKR {totalAssets.toLocaleString()}
                  </strong>
                </div>

                <div className="flex justify-between text-stone-300 py-1 border-b border-stone-800/80">
                  <span>Deductible Liabilities:</span>
                  <strong className="text-red-400 font-mono">
                    - PKR {totalLiabilities.toLocaleString()}
                  </strong>
                </div>

                <div className="flex justify-between text-stone-200 py-2 border-b border-emerald-800/60 font-semibold">
                  <span>Net Zakatable Wealth:</span>
                  <strong className="text-amber-300 font-mono text-base">
                    PKR {netZakatableWealth.toLocaleString()}
                  </strong>
                </div>
              </div>

              {/* Final Estimated Zakat Big Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-900/90 to-emerald-950 border-2 border-amber-400/80 shadow-lg text-center space-y-1">
                <span className="text-xs uppercase tracking-wider text-amber-200 font-bold">
                  Estimated Zakat (2.5% of Net Wealth)
                </span>
                <div className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight font-mono">
                  PKR {estimatedZakat.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                </div>
                <span className="text-[11px] text-emerald-200 block pt-1">
                  {isAboveNisab
                    ? '✓ Net wealth meets or exceeds the Nisab reference threshold.'
                    : '• Below reference Nisab threshold. Please verify with a scholar.'}
                </span>
              </div>

              {/* Pay Zakat / Donate CTA */}
              <button
                type="button"
                onClick={scrollToDonate}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer transform active:scale-98"
              >
                <Heart className="w-4 h-4 fill-stone-950" />
                <span>Donate & Support Mosque / Madrasa</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { 
  MessageSquareText, 
  HelpCircle, 
  Lock, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Clock,
  Sparkles,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOSQUE_INFO } from '../data/mosqueData';

export const AskImamSection: React.FC = () => {
  const [inquirerName, setInquirerName] = useState('');
  const [inquirerEmail, setInquirerEmail] = useState('');
  const [category, setCategory] = useState('Fiqh of Prayer & Taharah');
  const [questionText, setQuestionText] = useState('');
  const [isConfidential, setIsConfidential] = useState(true);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Are there dedicated prayer facilities and activities for sisters at Ayesha Sadiqqa Mosque?',
      a: 'Yes, absolutely! The mosque has a dedicated, spacious 600-capacity upper mezzanine floor for sisters with private wudu and baby changing areas, elevator access, live audio-visual feed of the Khutbah, plus weekly sisters halaqahs and mother-toddler playgroups.',
    },
    {
      q: 'What should I do if a family member passes away and we need Janazah arrangements?',
      a: `Immediately call our 24/7 Janazah coordinator at ${MOSQUE_INFO.emergencyFuneralPhone}. We dispatch our funeral team to assist with hospital/GP death certification, ritual washing (Ghusl), burial shroud (Kafan), mortuary storage, and cemetery booking.`,
    },
    {
      q: 'How is Zakat-ul-Maal distributed by the mosque?',
      a: 'Ayesha Sadiqqa Mosque operates a strict 100% Zakat distribution policy with zero administrative deduction. Every rupee goes directly to verified eligible local families, single parents, and those facing severe hardship in our community.',
    },
    {
      q: 'How do I enroll my child in the Quran Nazra or Hifz classes?',
      a: 'You can contact the Mosque Office Monday to Thursday between 4:30 PM and 6:30 PM. Our teachers will conduct a short friendly assessment to place your child in the suitable class.',
    },
    {
      q: 'Can I book the Mosque for a Nikah ceremony?',
      a: 'Yes! We host beautiful Islamic marriage solemnizations. Our Imams provide official Nikah certificates, premarital Islamic guidance, and hall facilities for up to 120 guests.',
    },
  ];

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSuccess(true);
    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 },
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section id="ask-imam" className="py-16 bg-stone-100/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquareText className="w-3.5 h-3.5 text-emerald-700" />
            <span>Fatawa & Religious Inquiries • استفسار دینی</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Ask Imam {MOSQUE_INFO.imamName}
          </h2>

          <div className="flex items-center justify-center gap-2 mt-2 font-arabic text-emerald-800 text-lg font-bold">
            <span>امام مسجد: حافظ اکرام</span>
          </div>

          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Submit your private religious questions, Fiqh inquiries, or personal counseling requests directly to Imam <strong>{MOSQUE_INFO.imamName}</strong> (امام حافظ اکرام).
          </p>
        </div>

        {/* 2 Columns: Ask the Imam Form (Left) & FAQs + Guidance Info (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Ask Imam Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <MessageSquareText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-stone-900">
                    Confidential Question Submission
                  </h3>
                  <p className="text-xs text-stone-500">
                    Answered by qualified scholars following authentic Quran & Sunnah
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                <Lock className="w-3 h-3" />
                <span>100% Confidential</span>
              </span>
            </div>

            {!submittedSuccess ? (
              <form onSubmit={handleAskSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Muhammad Ali"
                      value={inquirerName}
                      onChange={(e) => setInquirerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Email Address (for private reply)
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="name@example.com"
                      value={inquirerEmail}
                      onChange={(e) => setInquirerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Question Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-xs font-medium text-stone-800 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  >
                    <option value="Fiqh of Prayer & Taharah">Fiqh of Prayer, Wudu & Purification</option>
                    <option value="Zakat & Business Transactions">Zakat, Sadaqah, Inheritance & Business Fiqh</option>
                    <option value="Marriage & Family Counseling">Marriage, Nikah & Family Mediation</option>
                    <option value="Fasting & Ramadan Rulings">Fasting, Ramadan & Kaffarah Rulings</option>
                    <option value="Youth Identity & Modern Challenges">Youth Identity & Moral Guidance</option>
                    <option value="Spiritual Heart & Tazkiyah">Spiritual Heart & Tazkiyah</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Your Question / Matter in Detail
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Please write your question clearly. If asking about a personal matter, you can omit specific names to protect privacy..."
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none resize-none leading-relaxed"
                  ></textarea>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs text-stone-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isConfidential}
                      onChange={(e) => setIsConfidential(e.target.checked)}
                      className="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                    />
                    <span>Keep reply strictly confidential to my email</span>
                  </label>

                  <span className="text-[11px] text-stone-400">Response within 24-48 hours</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Submit Question to {MOSQUE_INFO.imamName}</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  Question Dispatched to Imam
                </h3>
                <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                  JazakAllah Khair. Your inquiry has been securely sent to <strong>{MOSQUE_INFO.imamName}</strong>. A detailed Islamic guidance response will be sent to <strong>{inquirerEmail}</strong>.
                </p>
                <button
                  onClick={() => {
                    setSubmittedSuccess(false);
                    setQuestionText('');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-emerald-800 text-white font-semibold text-xs cursor-pointer"
                >
                  Ask Another Question
                </button>
              </div>
            )}
          </div>

          {/* Right: FAQs Accordion & Consultation Schedule */}
          <div className="lg:col-span-5 space-y-6">
            {/* FAQ Accordion */}
            <div className="rounded-3xl bg-white border border-stone-200 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-5 h-5 text-emerald-700" />
                <h3 className="font-bold text-base text-stone-900">
                  Frequently Asked Questions
                </h3>
              </div>

              <div className="space-y-2.5">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-stone-200 overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full p-3.5 text-left text-xs font-bold text-stone-800 bg-stone-50 hover:bg-stone-100 flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-emerald-700 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="p-3.5 bg-white text-xs text-stone-600 leading-relaxed border-t border-stone-200">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* In-Person Consultation Box */}
            <div className="rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-6 shadow-md border border-emerald-700/60 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-sm text-stone-100">In-Person Consultation Times</h4>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed">
                Imam Hafiz Ikram is available for direct in-person religious guidance and counseling at the mosque office:
              </p>

              <div className="p-3 bg-emerald-950/80 rounded-xl border border-emerald-800 space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-200">
                  <span className="text-emerald-300 font-semibold">Daily After Fajr:</span>
                  <span>5:20 AM – 6:00 AM</span>
                </div>
                <div className="flex justify-between text-stone-200">
                  <span className="text-emerald-300 font-semibold">Daily After Asr:</span>
                  <span>5:45 PM – Maghrib</span>
                </div>
                <div className="flex justify-between text-stone-200">
                  <span className="text-amber-300 font-semibold">Friday Before Jummah:</span>
                  <span>12:30 PM – 1:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

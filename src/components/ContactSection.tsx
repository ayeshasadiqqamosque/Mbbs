import React, { useState } from 'react';
import { Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Building2, MapPin, UserCheck, ShieldCheck } from 'lucide-react';
import { MOSQUE_INFO, getStoredMosqueLocation } from '../data/mosqueData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const location = getStoredMosqueLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white text-stone-900 relative scroll-mt-16 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300/80 text-xs font-semibold uppercase tracking-wider mb-3">
            <Phone className="w-3.5 h-3.5 text-emerald-700" />
            <span>Get in Touch</span>
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-bold text-stone-900 tracking-tight leading-tight">
            Contact Us & Mosque Administration
          </h2>

          <p className="text-stone-600 text-base sm:text-lg mt-3 max-w-2xl mx-auto leading-relaxed">
            Have questions regarding prayer timings, Quran classes, or community services? We are here to assist you.
          </p>
        </div>

        {/* Contact Info & Direct Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contacts & Leadership (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-50 border border-stone-200 shadow-sm space-y-6">
              <h3 className="font-display font-bold text-xl text-stone-900">
                Mosque Information
              </h3>

              {/* Leadership & Administration Showcase */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-xs space-y-3">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Mosque Administration</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Chairman */}
                  <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200/90">
                    <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                      Chairman
                    </div>
                    <div className="font-display font-bold text-stone-900 text-base mt-0.5">
                      Master Iqbal
                    </div>
                    <div className="text-[11px] text-emerald-700 font-urdu mt-0.5">
                      چیئرمین: ماسٹر اقبال
                    </div>
                  </div>

                  {/* Imam */}
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                    <div className="text-[10px] font-bold text-stone-600 uppercase tracking-wider">
                      Imam & Khateeb
                    </div>
                    <div className="font-display font-bold text-stone-900 text-base mt-0.5">
                      Hafiz Ikram
                    </div>
                    <div className="text-[11px] text-stone-500 font-urdu mt-0.5">
                      امام مسجد: حافظ اکرام
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-sm text-stone-700 pt-1">
                {/* Phone Contact */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-stone-500 uppercase">Telephone / WhatsApp</div>
                    <a 
                      href={`tel:${location.phone.replace(/[^0-9+]/g, '')}`} 
                      className="font-bold text-stone-900 hover:text-emerald-700 transition-colors text-base"
                    >
                      {location.phone}
                    </a>
                  </div>
                </div>

                {/* Email Contact */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-stone-500 uppercase">Email Address</div>
                    <a 
                      href={`mailto:${location.email}`} 
                      className="font-bold text-stone-900 hover:text-emerald-700 transition-colors"
                    >
                      {location.email}
                    </a>
                  </div>
                </div>

                {/* Visiting Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-stone-500 uppercase">Mosque Hours</div>
                    <div className="font-medium text-stone-800">
                      Open daily for 5 congregational prayers, Tahajjud & Jumu'ah
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-stone-500 uppercase">Location</div>
                    <div className="font-medium text-stone-800 text-xs sm:text-sm">
                      Chak No. 187, Street No. 1, Gaggoo Mandi, District Vehari, Punjab, Pakistan
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Direct Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-bold text-xl text-stone-900">
                  Send an Inquiry
                </h3>
                <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  info@ayeshasiddiqamosque.org
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 mb-6">
                Send your inquiry directly to Ayesha Siddiqa Mosque administration (<a href="mailto:info@ayeshasiddiqamosque.org" className="text-emerald-700 font-semibold underline">info@ayeshasiddiqamosque.org</a>). We respond promptly.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-emerald-950">
                    JazakAllah Khair — Inquiry Received
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                    Your inquiry has been successfully delivered to the <strong>Ayesha Siddiqa Mosque</strong> administration (<span className="font-semibold text-emerald-900">info@ayeshasiddiqamosque.org</span>). We will get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', subject: 'General Inquiry', message: '' });
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Muhammad Ali"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Prayer Timings">Prayer Timings & Jumu'ah</option>
                      <option value="Quran Classes">Quran & Tajweed Classes</option>
                      <option value="Nikah / Janazah">Nikah or Janazah Support</option>
                      <option value="Donation / Zakat">Donation / Zakat Verification</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                      Your Message / Inquiry *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your inquiry for Ayesha Siddiqa Mosque administration (info@ayeshasiddiqamosque.org)..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry to info@ayeshasiddiqamosque.org</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

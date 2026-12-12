import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Home,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { CLUB_CONTACT_INFO, IMAGES } from '../data/clubData';
import { ContactSubmission, Language, PageId } from '../types';
import { ErthLogo } from '../components/ErthLogo';
import { SafeImage } from '../components/SafeImage';

interface ContactPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  onSubmitContact: (submission: Omit<ContactSubmission, 'id' | 'submittedAt'>) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  language,
  onNavigate,
  onSubmitContact,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isAr = language === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        isAr
          ? 'يرجى تعبئة الاسم والبريد الإلكتروني ونص الرسالة.'
          : 'Please complete your name, email address, and message.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    setError('');
    onSubmitContact({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || (isAr ? 'استفسار عام' : 'General Inquiry'),
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="pb-10">
      {/* Subpage Banner */}
      <section className="relative h-56 sm:h-64 flex items-center overflow-hidden bg-[#021428] border-b border-cyan-400/25">
        <SafeImage
          src={IMAGES.clubBuilding}
          alt={isAr ? 'تواصل مع نادي إرث' : 'Contact Erth Club'}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#021428]/95 via-[#041d38]/75 to-[#041d38]/45'
              : 'bg-gradient-to-r from-[#021428]/95 via-[#041d38]/75 to-[#041d38]/45'
          }`}
        />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#f97316] inline-flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">{isAr ? 'تواصل معنا' : 'Contact Us'}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#223042]/90 border border-sky-300/25 text-[#f97316] flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </h1>
              <p className="text-sm text-slate-200 mt-0.5">
                {isAr
                  ? 'يسعد فريق نادي إرث باستقبال استفساراتكم ومقترحاتكم وشراكاتكم'
                  : 'Erth Club welcomes your questions, ideas, and community partnerships'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Club Identity Card + Erth Crest + Contact Info */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-200 dark:border-cyan-400/20">
              <ErthLogo size="xl" />
              <div className="text-center sm:text-start">
                <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
                  {isAr ? 'نادي إرث' : 'Erth Club'}
                </h2>
                <p className="text-sm font-semibold text-[#f97316] mt-1">
                  {isAr ? 'نصنع الحاضر... ونترك إرث المستقبل' : 'Shaping the Present... Leaving Future Legacy'}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {isAr
                    ? 'نسعد بزيارتكم في مقر النادي بالمدينة المنورة أو تواصلكم المباشر عبر قنوات الاتصال الرسمية.'
                    : 'Visit our headquarters in Al-Madinah or reach out directly through our official channels.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-slate-900 dark:text-white">
                    {isAr ? 'الموقع' : 'Location'}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {isAr ? CLUB_CONTACT_INFO.location.ar : CLUB_CONTACT_INFO.location.en}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-slate-900 dark:text-white">
                    {isAr ? 'ساعات العمل' : 'Working Hours'}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1 tabular-nums">
                    {isAr ? CLUB_CONTACT_INFO.hours.ar : CLUB_CONTACT_INFO.hours.en}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-slate-900 dark:text-white">
                    {isAr ? 'الهاتف' : 'Phone'}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-mono tabular-nums" dir="ltr">
                    {CLUB_CONTACT_INFO.phone}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-slate-900 dark:text-white">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-mono">
                    {CLUB_CONTACT_INFO.email}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-cyan-400/25 h-44 relative">
              <SafeImage
                src={IMAGES.clubBuilding}
                alt={isAr ? 'مقر نادي إرث' : 'Erth Club Headquarters'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  {isAr ? 'مقر نادي إرث — المدينة المنورة' : 'Erth Club HQ — Al-Madinah'}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-1">
              {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              {isAr
                ? 'سيقوم فريق العلاقات العامة بالرد عليك خلال 24 ساعة عمل.'
                : 'Our communications team will respond within 24 business hours.'}
            </p>

            {submitted && (
              <div className="mb-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex items-center gap-3 text-emerald-700 dark:text-emerald-300 text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  {isAr
                    ? 'تم استلام رسالتك بنجاح! شكراً لتواصلك مع نادي إرث.'
                    : 'Your message has been received! Thank you for contacting Erth Club.'}
                </span>
              </div>
            )}

            {error && (
              <div className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-600 dark:text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                    className="w-full h-11 px-4 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/50 focus:outline-none focus:border-[#f97316]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-4 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/50 focus:outline-none focus:border-[#f97316]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  {isAr ? 'الموضوع' : 'Subject'}
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={isAr ? 'استفسار عن العضوية / شراكة / اقتراح' : 'Membership inquiry / Partnership / Suggestion'}
                  className="w-full h-11 px-4 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/50 focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  {isAr ? 'نص الرسالة' : 'Message'}
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                  className="w-full p-4 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/50 focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3 rounded-xl bg-[#f97316] hover:bg-[#ff7f24] text-white font-bold text-sm inline-flex items-center gap-2 shadow-[0_6px_24px_rgba(249,115,22,0.48)] hover:shadow-[0_8px_28px_rgba(249,115,22,0.6)] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isAr ? 'إرسال الرسالة' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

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
  const [shakeValidation, setShakeValidation] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isAr = language === 'ar';

  const triggerShake = () => {
    setShakeValidation(false);
    window.requestAnimationFrame(() => {
      setShakeValidation(true);
      window.setTimeout(() => setShakeValidation(false), 320);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        isAr
          ? 'يرجى تعبئة الاسم والبريد الإلكتروني ونص الرسالة.'
          : 'Please complete your name, email address, and message.'
      );
      triggerShake();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      triggerShake();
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
      <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
        <SafeImage
          src={IMAGES.clubBuilding}
          alt={isAr ? 'تواصل مع نادي إرث' : 'Contact Erth Club'}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#012041]/96 via-[#012B54]/82 to-[#012B54]/40'
              : 'bg-gradient-to-r from-[#012041]/96 via-[#012B54]/82 to-[#012B54]/40'
          }`}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 32%, rgba(255, 138, 0, 0.2), transparent 52%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#AFC4D8] mb-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#FF8A00] font-semibold">{isAr ? 'تواصل معنا' : 'Contact Us'}</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] erth-3d-icon flex items-center justify-center shrink-0 mt-1">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4F7FB]">
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </h1>
              <div className="mt-2 w-14 h-1 rounded-full bg-[#FF8A00]" />
              <p className="text-sm text-[#AFC4D8] mt-1.5">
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
          <div className="lg:col-span-5 rounded-2xl erth-glass erth-generative-surface p-6 flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-[#0877C9]/25">
              <ErthLogo size="xl" />
              <div className="text-center sm:text-start">
                <h2 className="font-display font-extrabold text-2xl text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'نادي إرث' : 'Erth Club'}
                </h2>
                <p className="text-sm font-semibold text-[#D97400] dark:text-[#FF8A00] mt-1">
                  {isAr ? 'نصنع الحاضر... ونترك إرث المستقبل' : 'Shaping the Present... Leaving Future Legacy'}
                </p>
                <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-2 leading-relaxed">
                  {isAr
                    ? 'نسعد بزيارتكم في مقر النادي بدار الشباب مراكب قدور أو تواصلكم المباشر عبر قنوات الاتصال الرسمية.'
                    : 'Visit our headquarters at Dar El Chebab Marakeb Kaddour or reach out directly through our official channels.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div
                style={{ '--stagger-index': 0 } as React.CSSProperties}
                className="t-stagger-item rounded-xl erth-glass-subtle erth-3d-card p-4 flex items-start gap-3"
              >
                <MapPin className="w-5 h-5 text-[#FF8A00] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'الموقع' : 'Location'}
                  </div>
                  <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1">
                    {isAr ? CLUB_CONTACT_INFO.location.ar : CLUB_CONTACT_INFO.location.en}
                  </div>
                </div>
              </div>

              <div
                style={{ '--stagger-index': 1 } as React.CSSProperties}
                className="t-stagger-item rounded-xl erth-glass-subtle erth-3d-card p-4 flex items-start gap-3"
              >
                <Clock className="w-5 h-5 text-[#FF8A00] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'ساعات العمل' : 'Working Hours'}
                  </div>
                  <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1 tabular-nums">
                    {isAr ? CLUB_CONTACT_INFO.hours.ar : CLUB_CONTACT_INFO.hours.en}
                  </div>
                </div>
              </div>

              <div
                style={{ '--stagger-index': 2 } as React.CSSProperties}
                className="t-stagger-item rounded-xl erth-glass-subtle erth-3d-card p-4 flex items-start gap-3"
              >
                <Phone className="w-5 h-5 text-[#FF8A00] shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'الهاتف' : 'Phone'}
                  </div>
                  <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1 font-mono tabular-nums" dir="ltr">
                    {CLUB_CONTACT_INFO.phone}
                  </div>
                </div>
              </div>

              <div
                style={{ '--stagger-index': 3 } as React.CSSProperties}
                className="t-stagger-item rounded-xl erth-glass-subtle erth-3d-card p-4 flex items-start gap-3 min-w-0"
              >
                <Mail className="w-5 h-5 text-[#FF8A00] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-display font-bold text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                  </div>
                  <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1 font-mono [overflow-wrap:anywhere]">
                    {CLUB_CONTACT_INFO.email}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl erth-3d-frame overflow-hidden border border-[#0877C9]/35 h-44 relative">
              <SafeImage
                src={IMAGES.clubBuilding}
                alt={isAr ? 'مقر نادي إرث' : 'Erth Club Headquarters'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#012041]/90 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-[#F4F7FB]">
                  {isAr ? 'دار الشباب مراكب قدور — سوق أهراس' : 'Dar El Chebab Marakeb Kaddour — Souk Ahras'}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 rounded-2xl erth-glass p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl text-[#012041] dark:text-[#F4F7FB] mb-1">
              {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
            </h2>
            <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mb-6">
              {isAr
                ? 'سيقوم فريق العلاقات العامة بالرد عليك خلال 24 ساعة عمل.'
                : 'Our communications team will respond within 24 business hours.'}
            </p>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="t-toast-enter mb-6 rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md p-4 flex items-center gap-3 text-emerald-800 dark:text-emerald-200 text-sm"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  {isAr
                    ? 'تم استلام رسالتك بنجاح! شكراً لتواصلك مع نادي إرث.'
                    : 'Your message has been received! Thank you for contacting Erth Club.'}
                </span>
              </div>
            )}

            {error && (
              <div
                id="contact-form-error"
                role="alert"
                aria-live="polite"
                className="t-toast-enter mb-5 rounded-xl border border-red-500/40 bg-red-500/15 backdrop-blur-md p-3.5 text-sm text-red-700 dark:text-red-200"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                    {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(error) && !name.trim()}
                    aria-describedby={error ? 'contact-form-error' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={isAr ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                    className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                      shakeValidation && !name.trim()
                        ? 'is-shaking border-red-500/70'
                        : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                    }`}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                    {isAr ? 'البريد الإلكتروني *' : 'Email Address *'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(error) && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))}
                    aria-describedby={error ? 'contact-form-error' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="name@example.com"
                    className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                      shakeValidation && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
                        ? 'is-shaking border-red-500/70'
                        : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                  {isAr ? 'الموضوع' : 'Subject'}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={isAr ? 'استفسار عن العضوية / شراكة / اقتراح' : 'Membership inquiry / Partnership / Suggestion'}
                  className="t-input w-full h-11 px-4 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                  {isAr ? 'نص الرسالة *' : 'Message *'}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  aria-invalid={Boolean(error) && !message.trim()}
                  aria-describedby={error ? 'contact-form-error' : undefined}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                  className={`t-input w-full p-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                    shakeValidation && !message.trim()
                      ? 'is-shaking border-red-500/70'
                      : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="t-press px-7 py-3 rounded-xl erth-btn-vibrant font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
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

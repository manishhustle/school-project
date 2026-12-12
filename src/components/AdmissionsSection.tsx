import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { ADMISSIONS_FAQS, ADMISSIONS_STEPS, SCHOOL_INFO } from '../data/schoolData';
import { WhatsAppIcon } from './WhatsAppButton';

interface AdmissionsSectionProps {
  preselectedDivision: string;
}

interface InquiryRecord {
  parentName: string;
  phone: string;
  email: string;
  division: string;
  pupilAge: string;
  message: string;
  submittedAt: string;
  referenceCode: string;
}

const STORAGE_KEY = 'csgd_admissions_inquiry_v1';

export function AdmissionsSection({ preselectedDivision }: AdmissionsSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('Maternelle (Nursery N1–N3)');
  const [pupilAge, setPupilAge] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as InquiryRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (preselectedDivision) {
      if (preselectedDivision.toLowerCase().includes('maternelle')) {
        setDivision('Maternelle (Nursery N1–N3)');
      } else if (preselectedDivision.toLowerCase().includes('primary')) {
        setDivision('Primary School (P1–P6)');
      }
    }
  }, [preselectedDivision]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = parentName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setErrorMsg('Please enter a valid phone number (e.g. +250 783 345 544).');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address or leave the email field blank.');
      return;
    }

    const record: InquiryRecord = {
      parentName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      division,
      pupilAge: pupilAge.trim() || 'Not specified',
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-RW', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      referenceCode: `CSGD-${Math.floor(1000 + Math.random() * 9000)}`,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setSubmittedRecord(record);
    setParentName('');
    setPhone('');
    setEmail('');
    setPupilAge('');
    setMessage('');
  };

  const handleNewInquiry = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSubmittedRecord(null);
    setErrorMsg('');
  };

  return (
    <section
      id="admissions"
      className="bg-[#FBF9EB] py-16 lg:py-20 border-b border-amber-900/10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#F36F20] mb-2">
            Admissions · Nursery &amp; Primary Enrollment
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.18] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Admissions &amp; Campus Tour
          </h2>
          <p className="text-base text-[#2E2D7E]/90 leading-relaxed">
            Our walking campus tour is for families who wish to explore our classrooms and meet
            our team. Children are warmly welcome.
          </p>
        </div>

        {/* 3-Step Admissions Pathway */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {ADMISSIONS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between shadow-[0_6px_18px_rgba(34,33,119,0.04)]"
            >
              <div>
                <p className="text-sm font-bold text-[#F36F20] tabular-nums mb-2">
                  {item.step}
                </p>
                <h3 className="font-display text-lg font-bold text-[#222177] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#2E2D7E]/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Two-Column FAQs + Campus Tour / Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Admissions FAQs */}
          <div id="admissions-faqs" className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-[#222177] mb-5">
              Admission FAQs
            </h3>
            <div className="divide-y divide-slate-200 border border-slate-200 bg-white rounded-lg px-5">
              {ADMISSIONS_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-bold text-[#222177] hover:text-[#F36F20] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#F36F20] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-[#2E2D7E]/85 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-5 bg-white border border-slate-200 rounded-lg">
              <p className="text-sm font-bold text-[#222177]">Need Immediate Assistance?</p>
              <p className="text-sm text-[#2E2D7E]/85 mt-1 mb-4">
                Call our school secretariat directly at{' '}
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="font-bold text-[#222177] underline decoration-[#F36F20] underline-offset-4 tabular-nums"
                >
                  {SCHOOL_INFO.phoneDisplay}
                </a>{' '}
                or chat with us on WhatsApp.
              </p>
              <a
                href={SCHOOL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222177]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* KICS-Style Campus Tour & Admissions Form */}
          <div
            id="admissions-form"
            className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-[0_10px_25px_rgba(0,0,0,0.05)]"
          >
            <h3 className="font-display text-2xl font-bold text-[#222177] mb-2">
              Schedule a Campus Tour &amp; Inquire
            </h3>
            <p className="text-sm text-[#2E2D7E]/80 mb-6">
              Submit your family&apos;s details below or message our office on WhatsApp.
            </p>

            {submittedRecord ? (
              <div className="bg-[#FBF9EB] border border-amber-900/15 rounded-lg p-6">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-lg font-bold text-[#222177]">
                      Inquiry Recorded · Reference {submittedRecord.referenceCode}
                    </p>
                    <p className="text-sm text-[#2E2D7E]/90 mt-1">
                      Thank you, {submittedRecord.parentName}. Your request for{' '}
                      <strong className="font-bold text-[#222177]">
                        {submittedRecord.division}
                      </strong>{' '}
                      was saved on {submittedRecord.submittedAt}.
                    </p>
                  </div>
                </div>

                <div className="border-t border-amber-900/10 pt-4 text-sm text-[#2E2D7E]/90 space-y-2">
                  <p>
                    Phone Contact:{' '}
                    <span className="font-semibold tabular-nums">{submittedRecord.phone}</span>
                  </p>
                  <p>
                    For immediate confirmation, call{' '}
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="font-bold text-[#222177] underline tabular-nums"
                    >
                      {SCHOOL_INFO.phoneDisplay}
                    </a>{' '}
                    or message us directly on WhatsApp.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={SCHOOL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-full transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleNewInquiry}
                    className="px-5 py-2.5 text-sm font-bold text-[#273171] border border-[#273171] hover:bg-[#273171] hover:text-white rounded-full transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-md"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="parent-name"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="parent-name"
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. Jean Claude Habimana"
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177] focus:ring-1 focus:ring-[#222177]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="parent-phone"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="parent-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+250 78X XXX XXX"
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177] focus:ring-1 focus:ring-[#222177]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="division-select"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      Your Interest *
                    </label>
                    <select
                      id="division-select"
                      value={division}
                      onChange={(e) => setDivision(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177] focus:ring-1 focus:ring-[#222177]"
                    >
                      <option value="Maternelle (Nursery N1–N3)">
                        Maternelle (Nursery N1–N3)
                      </option>
                      <option value="Primary School (P1–P6)">Primary School (P1–P6)</option>
                      <option value="Campus Walking Tour">Campus Walking Tour</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pupil-age"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      Pupil Age / Grade
                    </label>
                    <input
                      id="pupil-age"
                      type="text"
                      value={pupilAge}
                      onChange={(e) => setPupilAge(e.target.value)}
                      placeholder="e.g. 4 yrs / P2"
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177] focus:ring-1 focus:ring-[#222177]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="parent-email"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="parent-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177] focus:ring-1 focus:ring-[#222177]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-bold text-[#222177] mb-1.5"
                  >
                    Message or Preferred Visit Date
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your child's current level or when you would like to visit our Nyamirambo campus..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177] focus:ring-1 focus:ring-[#222177]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                  >
                    Send Message
                  </button>
                  <p className="text-xs text-slate-500">
                    Office line: <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

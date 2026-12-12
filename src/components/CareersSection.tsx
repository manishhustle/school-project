import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './WhatsAppButton';

interface CareerApplicationRecord {
  applicantName: string;
  phone: string;
  email: string;
  roleTitle: string;
  qualificationsSummary: string;
  submittedAt: string;
  referenceCode: string;
}

const CAREER_STORAGE_KEY = 'csgd_career_application_v1';

export function CareersSection() {
  const { t, language } = useLanguage();
  const [expandedJobId, setExpandedJobId] = useState<string>(t.careers.openings[0].id);
  const [selectedJobId, setSelectedJobId] = useState<string>(t.careers.openings[0].id);
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [qualificationsSummary, setQualificationsSummary] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedApplication, setSubmittedApplication] =
    useState<CareerApplicationRecord | null>(() => {
      try {
        const saved = localStorage.getItem(CAREER_STORAGE_KEY);
        return saved ? (JSON.parse(saved) as CareerApplicationRecord) : null;
      } catch {
        return null;
      }
    });

  const handleApplyClick = (jobId: string) => {
    setSelectedJobId(jobId);
    setSubmittedApplication(null);
    setErrorMsg('');
    const formEl = document.getElementById('careers-apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = applicantName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(t.careers.errName);
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setErrorMsg(t.careers.errPhone);
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(t.careers.errEmail);
      return;
    }

    const matchedJob = t.careers.openings.find((j) => j.id === selectedJobId);
    const locale = language === 'fr' ? 'fr-RW' : 'en-RW';

    const record: CareerApplicationRecord = {
      applicantName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      roleTitle: matchedJob ? matchedJob.title : t.careers.generalOption,
      qualificationsSummary: qualificationsSummary.trim(),
      submittedAt: new Date().toLocaleDateString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      referenceCode: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
    };

    try {
      localStorage.setItem(CAREER_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setSubmittedApplication(record);
    setApplicantName('');
    setPhone('');
    setEmail('');
    setQualificationsSummary('');
  };

  const handleResetApplication = () => {
    try {
      localStorage.removeItem(CAREER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSubmittedApplication(null);
    setErrorMsg('');
  };

  return (
    <section id="careers" className="bg-white py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        {/* KICS-Style Careers Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F36F20] mb-2">{t.careers.kicker}</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.18] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {t.careers.heading}
            </h2>
            <p className="text-base text-[#2E2D7E]/90 leading-relaxed">{t.careers.intro}</p>
          </div>

          <a
            href="#who-we-are"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#273171] border border-[#273171] hover:bg-[#273171] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            {t.careers.differenceBtn}
          </a>
        </div>

        {/* Hiring Process Outline */}
        <div className="mb-12">
          <h3 className="font-display text-xl font-bold text-[#222177] mb-5">
            {t.careers.hiringTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.careers.hiringSteps.map((item) => (
              <div
                key={item.step}
                className="bg-[#FBF9EB] border border-amber-900/10 rounded-lg p-6"
              >
                <p className="text-sm font-bold text-[#F36F20] tabular-nums mb-2">
                  {item.step}
                </p>
                <h4 className="font-display text-lg font-bold text-[#222177] mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-[#2E2D7E]/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Current Job Opportunities + Application Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[#222177] mb-5">
              {t.careers.openingsTitle}
            </h3>

            <div className="space-y-4">
              {t.careers.openings.map((job) => {
                const isExpanded = expandedJobId === job.id;
                return (
                  <div
                    key={job.id}
                    className="border border-slate-200 rounded-lg bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedJobId(isExpanded ? '' : job.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FBF9EB]/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                    >
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">
                          {job.department} · {job.employmentType}
                        </p>
                        <h4 className="font-display text-lg sm:text-xl font-bold text-[#222177]">
                          {job.title}
                        </h4>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#F36F20] shrink-0 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-4 text-sm text-[#2E2D7E]/90">
                        <p>
                          <strong className="font-bold text-[#222177]">
                            {t.careers.reportsToLabel}
                          </strong>{' '}
                          {job.reportsTo}
                        </p>

                        <div>
                          <p className="font-bold text-[#222177] mb-1.5">
                            {t.careers.qualificationsLabel}
                          </p>
                          <ul className="list-disc pl-5 space-y-1">
                            {job.qualifications.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-bold text-[#222177] mb-1.5">
                            {t.careers.characteristicsLabel}
                          </p>
                          <ul className="list-disc pl-5 space-y-1">
                            {job.characteristics.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-bold text-[#222177] mb-1.5">
                            {t.careers.responsibilitiesLabel}
                          </p>
                          <ul className="list-disc pl-5 space-y-1">
                            {job.responsibilities.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => handleApplyClick(job.id)}
                            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                          >
                            {t.careers.applyBtn}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Careers Application Box */}
          <div
            id="careers-apply-form"
            className="lg:col-span-5 bg-[#FBF9EB] border border-amber-900/15 rounded-lg p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-bold text-[#222177] mb-2">
              {t.careers.formTitle}
            </h3>
            <p className="text-sm text-[#2E2D7E]/85 mb-6">{t.careers.formSubtitle}</p>

            {submittedApplication ? (
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-base font-bold text-[#222177]">
                      {t.careers.recordedTitle} {submittedApplication.referenceCode}
                    </p>
                    <p className="text-sm text-[#2E2D7E]/90 mt-1">
                      {t.careers.recordedBodyBefore} {submittedApplication.applicantName}.{' '}
                      {t.careers.recordedBodyMiddle}{' '}
                      <strong className="font-bold text-[#222177]">
                        {submittedApplication.roleTitle}
                      </strong>{' '}
                      ({submittedApplication.submittedAt}).
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mb-4">{t.careers.recordedNote}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={t.whatsappGreetingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-full transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{t.careers.sendCvWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetApplication}
                    className="px-4 py-2 text-xs font-bold text-[#273171] border border-[#273171] hover:bg-[#273171] hover:text-white rounded-full transition-colors cursor-pointer"
                  >
                    {t.careers.applyAnotherBtn}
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

                <div>
                  <label
                    htmlFor="career-role"
                    className="block text-sm font-bold text-[#222177] mb-1.5"
                  >
                    {t.careers.labelPosition}
                  </label>
                  <select
                    id="career-role"
                    value={selectedJobId}
                    onChange={(e) => setSelectedJobId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                  >
                    {t.careers.openings.map((job) => (
                      <option key={job.id} value={job.id}>
                        {job.title}
                      </option>
                    ))}
                    <option value="general">{t.careers.generalOption}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="applicant-name"
                    className="block text-sm font-bold text-[#222177] mb-1.5"
                  >
                    {t.careers.labelFullName}
                  </label>
                  <input
                    id="applicant-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Marie Claire Uwimana"
                    className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="applicant-phone"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      {t.careers.labelPhone}
                    </label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+250 78X XXX XXX"
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="applicant-email"
                      className="block text-sm font-bold text-[#222177] mb-1.5"
                    >
                      {t.careers.labelEmail}
                    </label>
                    <input
                      id="applicant-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="applicant-qualifications"
                    className="block text-sm font-bold text-[#222177] mb-1.5"
                  >
                    {t.careers.labelQualifications}
                  </label>
                  <textarea
                    id="applicant-qualifications"
                    rows={3}
                    value={qualificationsSummary}
                    onChange={(e) => setQualificationsSummary(e.target.value)}
                    placeholder={t.careers.placeholderQualifications}
                    className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                  >
                    {t.careers.submitBtn}
                  </button>
                  <a
                    href={t.whatsappGreetingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#15803D] border border-[#15803D] hover:bg-[#15803D] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{t.careers.whatsappHrBtn}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

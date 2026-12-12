import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import {
  CAREER_OPENINGS,
  HIRING_PROCESS_STEPS,
  SCHOOL_INFO,
  type CareerOpening,
} from '../data/schoolData';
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
  const [expandedJobId, setExpandedJobId] = useState<string>(CAREER_OPENINGS[0].id);
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);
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

  const handleApplyClick = (job: CareerOpening) => {
    setSelectedJob(job);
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
      setErrorMsg('Please enter your full name.');
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    const record: CareerApplicationRecord = {
      applicantName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      roleTitle: selectedJob ? selectedJob.title : 'General Educator / Staff Inquiry',
      qualificationsSummary: qualificationsSummary.trim(),
      submittedAt: new Date().toLocaleDateString('en-RW', {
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
        {/* KICS-Style Careers Header ("Come Join Us") */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F36F20] mb-2">
              Careers at CSGD · {SCHOOL_INFO.owner}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.18] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Come Join Us
            </h2>
            <p className="text-base text-[#2E2D7E]/90 leading-relaxed">
              Interested and qualified Catholic educators and staff are invited to apply for
              service at Centre Scolaire Georges Defour in Nyamirambo, Kigali.
            </p>
          </div>

          <a
            href="#who-we-are"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#273171] border border-[#273171] hover:bg-[#273171] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            Learn About The CSGD Difference
          </a>
        </div>

        {/* Hiring Process Outline */}
        <div className="mb-12">
          <h3 className="font-display text-xl font-bold text-[#222177] mb-5">
            Hiring Process Outline
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HIRING_PROCESS_STEPS.map((item) => (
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
              Current Job Opportunities
            </h3>

            <div className="space-y-4">
              {CAREER_OPENINGS.map((job) => {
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
                          <strong className="font-bold text-[#222177]">Reports to:</strong>{' '}
                          {job.reportsTo}
                        </p>

                        <div>
                          <p className="font-bold text-[#222177] mb-1.5">
                            Required Qualifications:
                          </p>
                          <ul className="list-disc pl-5 space-y-1">
                            {job.qualifications.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-bold text-[#222177] mb-1.5">
                            Professional Characteristics:
                          </p>
                          <ul className="list-disc pl-5 space-y-1">
                            {job.characteristics.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="font-bold text-[#222177] mb-1.5">
                            Role Responsibilities:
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
                            onClick={() => handleApplyClick(job)}
                            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                          >
                            Click to Apply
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
              Submit Your Application
            </h3>
            <p className="text-sm text-[#2E2D7E]/85 mb-6">
              Apply for an open role or share your teaching credentials with CSGD School
              Direction.
            </p>

            {submittedApplication ? (
              <div className="bg-white border border-slate-200 rounded-lg p-5">
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-base font-bold text-[#222177]">
                      Application Recorded · {submittedApplication.referenceCode}
                    </p>
                    <p className="text-sm text-[#2E2D7E]/90 mt-1">
                      Thank you, {submittedApplication.applicantName}. Your application for{' '}
                      <strong className="font-bold text-[#222177]">
                        {submittedApplication.roleTitle}
                      </strong>{' '}
                      was saved on {submittedApplication.submittedAt}.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  You may also send your CV directly to the CSGD secretariat via WhatsApp or
                  deliver hard copies in Nyamirambo.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={SCHOOL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-full transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Send CV via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetApplication}
                    className="px-4 py-2 text-xs font-bold text-[#273171] border border-[#273171] hover:bg-[#273171] hover:text-white rounded-full transition-colors cursor-pointer"
                  >
                    Apply for Another Role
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
                    Position *
                  </label>
                  <select
                    id="career-role"
                    value={selectedJob ? selectedJob.id : 'general'}
                    onChange={(e) => {
                      const found = CAREER_OPENINGS.find((j) => j.id === e.target.value) ?? null;
                      setSelectedJob(found);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                  >
                    {CAREER_OPENINGS.map((job) => (
                      <option key={job.id} value={job.id}>
                        {job.title}
                      </option>
                    ))}
                    <option value="general">General Educator / Support Staff</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="applicant-name"
                    className="block text-sm font-bold text-[#222177] mb-1.5"
                  >
                    Full Name *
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
                      Phone Number *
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
                      Email Address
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
                    Qualifications &amp; Experience
                  </label>
                  <textarea
                    id="applicant-qualifications"
                    rows={3}
                    value={qualificationsSummary}
                    onChange={(e) => setQualificationsSummary(e.target.value)}
                    placeholder="Briefly list your teaching certificate/degree, languages, and years of primary or nursery experience..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#222177] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#222177]"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                  >
                    Submit Application
                  </button>
                  <a
                    href={SCHOOL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#15803D] border border-[#15803D] hover:bg-[#15803D] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp HR</span>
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

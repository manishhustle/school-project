import { ExternalLink, MapPin, Phone, ShieldCheck, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SCHOOL_INFO } from '../data/schoolData';
import { WhatsAppIcon } from './WhatsAppButton';

export function ContactMapSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-white py-16 lg:py-20">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact & Governance Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#F36F20] mb-2">{t.contact.kicker}</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.18] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {t.contact.heading}
              </h2>
              <p className="text-base text-[#2E2D7E]/90 leading-relaxed mb-8">
                {t.contact.intro}
              </p>

              <dl className="space-y-5 border-t border-slate-200 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#F36F20] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      {t.contact.labelLocation}
                    </dt>
                    <dd className="text-sm sm:text-base font-semibold text-[#222177] mt-0.5">
                      {SCHOOL_INFO.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#F36F20] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      {t.contact.labelPhone}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SCHOOL_INFO.phoneHref}
                        className="text-sm sm:text-base font-bold text-[#222177] hover:text-[#F36F20] transition-colors tabular-nums"
                      >
                        {SCHOOL_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-[#F36F20] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      {t.contact.labelGovernance}
                    </dt>
                    <dd className="text-sm sm:text-base font-semibold text-[#222177] mt-0.5">
                      {SCHOOL_INFO.owner} · {SCHOOL_INFO.diocese}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Youtube className="w-5 h-5 text-[#F36F20] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      {t.contact.labelYoutube}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SCHOOL_INFO.youtubeChannelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#222177] hover:text-[#F36F20] transition-colors"
                      >
                        <span>Centre Scolaire Georges Defour ({SCHOOL_INFO.youtubeHandle})</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
              >
                <MapPin className="w-4 h-4" />
                <span>{t.contact.mapsBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={t.whatsappGreetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222177]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Maps Listing */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[360px] lg:min-h-[420px] rounded-lg overflow-hidden border border-slate-200 bg-[#FBF9EB] relative shadow-[0_10px_25px_rgba(0,0,0,0.06)]">
              <iframe
                title="Google Maps location for Centre scolaire Georges Defour, Nyamirambo, Kigali"
                src={SCHOOL_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] lg:min-h-[420px] border-0"
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {t.contact.mapListingPrefix} &ldquo;{SCHOOL_INFO.googleMapsListingName}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

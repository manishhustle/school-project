import { Clock, ExternalLink, MapPin, Phone, Youtube } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { WhatsAppIcon } from './WhatsAppButton';

export function Footer() {
  return (
    <footer className="bg-[#222177] text-white">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Contact the school for more details (Exact KICS Footer Pattern) */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-extrabold text-white tracking-tight mb-2">
              {SCHOOL_INFO.name} ({SCHOOL_INFO.shortName})
            </p>
            <p className="text-sm font-semibold text-[#F7985F] mb-5">
              Contact the school for more details
            </p>

            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F36F20] shrink-0 mt-0.5" />
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="hover:text-[#F7985F] transition-colors tabular-nums"
                >
                  {SCHOOL_INFO.phoneDisplay} (Nursery &amp; Primary)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F36F20] shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F36F20] shrink-0 mt-0.5" />
                <span>Office Hours: {SCHOOL_INFO.officeHours}</span>
              </li>
            </ul>

            {/* Social / Direct Action Buttons matching KICS footer icon buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#15803D] hover:bg-[#166534] text-white rounded-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SCHOOL_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-white text-[#222177] hover:bg-[#F36F20] hover:text-white rounded-md transition-colors"
              >
                <Youtube className="w-4 h-4 shrink-0" />
                <span>YouTube ({SCHOOL_INFO.youtubeHandle})</span>
              </a>
              <a
                href={SCHOOL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-white/10 hover:bg-[#F36F20] text-white rounded-md transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Useful Links (Exact KICS Useful Links mirror) */}
          <div className="md:col-span-3">
            <h2 className="font-display text-base font-bold text-white mb-4">Useful Links:</h2>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <a href="#who-we-are" className="hover:text-[#F7985F] transition-colors">
                  Who We Are
                </a>
              </li>
              <li>
                <a href="#admissions-form" className="hover:text-[#F7985F] transition-colors">
                  Inquire
                </a>
              </li>
              <li>
                <a href="#admissions-form" className="hover:text-[#F7985F] transition-colors">
                  Schedule a Tour
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-[#F7985F] transition-colors">
                  Apply Now
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-[#F7985F] transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: School Governance & Mission */}
          <div className="md:col-span-4">
            <h2 className="font-display text-base font-bold text-white mb-4">
              Mission &amp; Ownership
            </h2>
            <p className="text-sm text-white/85 leading-relaxed mb-3">{SCHOOL_INFO.mission}</p>
            <p className="text-xs text-[#F7985F] font-semibold">
              {SCHOOL_INFO.diocese} · {SCHOOL_INFO.owner}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name} (CSGD). All rights reserved.
          </p>
          <p>Catholic Nursery (Maternelle) &amp; Primary School · Nyamirambo, Kigali</p>
        </div>
      </div>
    </footer>
  );
}

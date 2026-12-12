import { useState } from 'react';
import { Check, ChevronDown, ExternalLink } from 'lucide-react';
import { IMAGES, SCHOOL_INFO, WHY_CHOOSE_CSGD } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

export function WhoWeAreSection() {
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  return (
    <section id="who-we-are">
      {/* 1. Mission Spotlight (Mirrors KICS "Impacting The World for Christ") */}
      <div className="bg-white py-16 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#F36F20] mb-2">
                {SCHOOL_INFO.diocese} · {SCHOOL_INFO.owner}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.2] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Forming Minds &amp; Hearts in Solidarity
              </h2>
              <p className="text-base text-[#2E2D7E]/90 leading-[1.75] mb-5">
                Centre Scolaire Georges Defour (CSGD) is a Catholic nursery (maternelle) and
                primary school located in Nyamirambo Sector, Nyarugenge District, Kigali.
                Rooted in the educational legacy of Father Georges Defour and owned by the
                Xaveri Movement in Rwanda, we educate pupils in Maternelle through Primary 6.
              </p>
              <p className="text-base text-[#2E2D7E]/90 leading-[1.75] mb-7">
                {SCHOOL_INFO.mission}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#academics"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                >
                  Read More
                </a>
                <a
                  href={SCHOOL_INFO.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#222177] border border-[#222177] hover:bg-[#222177] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                >
                  <span>YouTube ({SCHOOL_INFO.youtubeHandle})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden shadow-[0_10px_25px_rgba(34,33,119,0.08)] border border-slate-200">
                <ResilientImage
                  src={IMAGES.primaryClassroom}
                  alt="Pupils participating attentively inside a bright primary classroom at Centre Scolaire Georges Defour"
                  className="w-full h-full object-cover"
                  fallbackTitle="Centre Scolaire Georges Defour"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. School Direction Welcome Band (Mirrors KICS Leighton Helwig Welcome Section on #FBF9EB) */}
      <div className="bg-[#FBF9EB] py-16 lg:py-20 border-y border-amber-900/10">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_25px_rgba(0,0,0,0.1)] mb-5">
                <ResilientImage
                  src={IMAGES.communityXaveri}
                  alt="Educators and students gathered at Centre Scolaire Georges Defour in Nyamirambo"
                  className="w-full h-full object-cover"
                  fallbackTitle="CSGD Direction"
                />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#222177]">
                School Direction
              </h3>
              <p className="text-sm font-semibold text-[#F36F20] mt-1">
                Xaveri Movement in Rwanda · CSGD
              </p>
            </div>

            <div className="lg:col-span-8">
              <button
                type="button"
                aria-expanded={welcomeOpen}
                onClick={() => setWelcomeOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-4 text-left bg-white border border-slate-200 px-6 py-4 rounded-lg shadow-sm hover:border-[#F36F20] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
              >
                <span className="font-display text-base sm:text-lg font-bold text-[#222177]">
                  Click to read the School Direction&apos;s welcome message
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#F36F20] shrink-0 transition-transform duration-150 ${
                    welcomeOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div className="mt-5 text-[#2E2D7E] space-y-4 leading-[1.75] text-base">
                <p>
                  Welcome to Centre Scolaire Georges Defour (CSGD) in Nyamirambo, Kigali. As
                  a Catholic nursery (maternelle) and primary school within the Archdiocese of
                  Kigali, we consider it a sacred trust to walk alongside families in shaping
                  young minds and hearts.
                </p>

                {welcomeOpen && (
                  <>
                    <p>
                      Inspired by the charism of Father Georges Defour and guided by the Xaveri
                      Movement in Rwanda, our educators dedicate every school day to nurturing
                      intellectual curiosity alongside moral integrity, Christian faith,
                      discipline, respect, and personal responsibility.
                    </p>
                    <p>
                      With the recent blessing of our new classrooms, we continue strengthening
                      safe, joyful spaces where children learn to excel academically while
                      growing in solidarity with their classmates and community.
                    </p>
                    <p className="font-semibold text-[#222177] pt-1">
                      With gratitude and solidarity,
                      <br />
                      The Direction &amp; Educators of CSGD Nyamirambo
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Why Choose CSGD? (Mirrors KICS "Why Choose KICS?") */}
      <div className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight mb-3">
              Why Choose CSGD?
            </h2>
            <p className="text-base text-[#2E2D7E]/85">
              Grounded in Catholic faith, academic rigor, and Xaveri solidarity in Nyamirambo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {WHY_CHOOSE_CSGD.map((reason) => (
              <div
                key={reason}
                className="flex items-start gap-3.5 p-5 bg-[#FBF9EB]/60 border border-slate-200 rounded-lg"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F36F20] text-white shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
                <p className="text-sm sm:text-base font-medium text-[#222177] leading-relaxed">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

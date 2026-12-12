import { ExternalLink, Play, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface CampusSectionProps {
  isPlayingVideo: boolean;
  onPlayVideo: () => void;
}

export function CampusSection({ isPlayingVideo, onPlayVideo }: CampusSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="campus" className="bg-white py-16 lg:py-20 border-b border-slate-200">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#F36F20] mb-2">{t.campus.kicker}</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.18] mb-5"
              style={{ textWrap: 'balance' }}
            >
              {t.campus.heading}
            </h2>
            <p className="text-base text-[#2E2D7E]/90 leading-relaxed mb-5">{t.campus.p1}</p>
            <p className="text-base text-[#2E2D7E]/90 leading-relaxed mb-8">{t.campus.p2}</p>

            <div className="flex flex-wrap items-center gap-3.5">
              {!isPlayingVideo && (
                <button
                  type="button"
                  onClick={onPlayVideo}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t.campus.playBtn}</span>
                </button>
              )}

              <a
                href={SCHOOL_INFO.blessingVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#273171] border border-[#273171] hover:bg-[#273171] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
              >
                <Youtube className="w-4 h-4 text-[#F36F20]" />
                <span>{t.campus.watchYoutubeBtn}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Media Frame */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-slate-200 bg-[#222177] shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
              {isPlayingVideo ? (
                <iframe
                  title="Blessing of New Classrooms at Centre Scolaire Georges Defour"
                  src={`https://www.youtube.com/embed/${SCHOOL_INFO.blessingVideoId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={onPlayVideo}
                  aria-label={t.campus.playBtn}
                  className="group relative w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                >
                  <ResilientImage
                    src={IMAGES.newClassrooms}
                    alt="Newly built and blessed classroom building at Centre Scolaire Georges Defour in Nyamirambo, Kigali"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackTitle="New CSGD Classrooms"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#222177]/85 via-[#222177]/30 to-transparent"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F36F20] text-white group-hover:bg-[#222177] transition-colors shadow-lg">
                      <Play className="w-7 h-7 fill-current ml-1" />
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <p className="text-xs font-medium text-[#F7985F] mb-1">
                      {t.campus.videoKicker}
                    </p>
                    <p className="font-display text-lg sm:text-xl font-bold">
                      {t.campus.videoCaption}
                    </p>
                  </div>
                </button>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>{t.campus.videoLocationNote}</span>
              <a
                href={SCHOOL_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#222177] hover:text-[#F36F20]"
              >
                {t.campus.subscribeNote}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

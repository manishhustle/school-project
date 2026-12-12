import { useLanguage } from '../context/LanguageContext';
import { IMAGES, type OverlappingCardItem } from '../data/schoolData';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppButton';

interface HeroSectionProps {
  onInquireClick: () => void;
  onVisitClick: () => void;
  onSelectCard: (card: OverlappingCardItem) => void;
}

export function HeroSection({ onInquireClick, onVisitClick, onSelectCard }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="top" className="bg-white pb-10">
      {/* KICS-Style Full-Bleed Centered Hero */}
      <div className="relative pt-14 pb-44 sm:pt-16 sm:pb-52 flex items-center justify-center overflow-hidden bg-[#222177]">
        <ResilientImage
          src={IMAGES.heroCampus}
          alt="Pupils in navy and white uniforms walking together across the sunlit courtyard of Centre Scolaire Georges Defour in Nyamirambo, Kigali"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle="Centre Scolaire Georges Defour"
        />

        {/* KICS #222177 color overlay */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#222177]/60" />

        <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 text-center w-full">
          {/* Language Switcher cleanly placed in Hero toolbar */}
          <div className="flex justify-center mb-8">
            <LanguageSwitcher variant="hero" />
          </div>

          <p className="text-xs sm:text-sm font-semibold text-[#F7985F] tracking-wide mb-3">
            {t.hero.kicker}
          </p>

          <h1
            className="font-display font-extrabold text-white leading-[1.15] tracking-tight mx-auto max-w-4xl mb-8"
            style={{
              fontSize: 'clamp(2.15rem, 4.2vw, 3.25rem)',
              textShadow: '0 2px 10px rgba(8, 28, 110, 0.78)',
              textWrap: 'balance',
            }}
          >
            {t.hero.title}
          </h1>

          {/* Signature KICS Dual Rounded Pill Action Buttons + WhatsApp */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onInquireClick}
              className="px-8 py-3.5 text-lg sm:text-xl font-extrabold text-white bg-[#222177]/75 hover:bg-[#F36F20] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.hero.inquireBtn}
            </button>

            <button
              type="button"
              onClick={onVisitClick}
              className="px-8 py-3.5 text-lg sm:text-xl font-extrabold text-white bg-[#222177]/75 hover:bg-[#F36F20] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.hero.visitBtn}
            </button>

            <a
              href={t.whatsappGreetingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-lg sm:text-xl font-extrabold text-white bg-[#15803D]/90 hover:bg-[#166534] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{t.hero.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Signature KICS Overlapping 4-Card Strip */}
      <div className="relative z-20 max-w-[1140px] mx-auto px-4 sm:px-6 -mt-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)] border border-[#f5f5f5]">
          {t.hero.cards.map((card) => (
            <div
              key={card.id}
              className="group p-8 sm:p-9 border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-[#f0f0f0] flex flex-col justify-between bg-white"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#222177] group-hover:text-[#F36F20] transition-colors mb-4">
                  {card.title}
                </h2>
                <p className="text-sm text-[#2E2D7E]/90 leading-[1.7] mb-7">
                  {card.description}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCard(card)}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide text-[#273171] border border-[#273171] group-hover:bg-[#273171] group-hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
                >
                  {t.hero.readMoreBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

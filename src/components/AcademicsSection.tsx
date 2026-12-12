import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DIVISION_TABS, type DivisionTab } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface AcademicsSectionProps {
  activeTabId: DivisionTab['id'];
  onTabChange: (tabId: DivisionTab['id']) => void;
  onSelectDivisionForInquiry: (divisionName: string) => void;
}

export function AcademicsSection({
  activeTabId,
  onTabChange,
  onSelectDivisionForInquiry,
}: AcademicsSectionProps) {
  const { t } = useLanguage();

  const translatedTabs = t.academics.tabs.map((tab) => {
    const mediaMeta = DIVISION_TABS.find((d) => d.id === tab.id) ?? DIVISION_TABS[0];
    return {
      ...tab,
      image: mediaMeta.image,
      imageAlt: mediaMeta.imageAlt,
    };
  });

  const activeDivision =
    translatedTabs.find((tab) => tab.id === activeTabId) ?? translatedTabs[0];

  return (
    <section id="academics" className="bg-[#FBF9EB] py-16 lg:py-20 border-b border-amber-900/10">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F36F20] mb-2">{t.academics.kicker}</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#222177] tracking-tight leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              {t.academics.heading}
            </h2>
          </div>

          {/* Interactive Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="School Academic Divisions"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {translatedTabs.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20] ${
                    isActive
                      ? 'bg-[#222177] text-white'
                      : 'text-[#222177] hover:text-[#F36F20] hover:bg-[#FBF9EB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Divisional Visual Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {translatedTabs.map((tab) => {
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`group relative text-left rounded-lg overflow-hidden border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20] ${
                  isSelected
                    ? 'border-[#F36F20] ring-2 ring-[#F36F20]/30'
                    : 'border-slate-200 hover:border-[#222177]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={tab.image}
                    alt={tab.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={tab.label}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#222177]/90 via-[#222177]/35 to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <p className="text-xs font-medium text-[#F7985F] mb-1">{tab.kicker}</p>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-xl font-bold">{tab.label}</p>
                      <ArrowRight className="w-4 h-4 text-[#F7985F] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Division Detailed Panel */}
        <div
          role="tabpanel"
          aria-label={activeDivision.label}
          className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200 rounded-lg overflow-hidden items-stretch shadow-[0_10px_25px_rgba(0,0,0,0.05)]"
        >
          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[400px]">
            <ResilientImage
              src={activeDivision.image}
              alt={activeDivision.imageAlt}
              className="w-full h-full object-cover"
              fallbackTitle={activeDivision.label}
            />
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#F36F20] mb-2">
                {activeDivision.kicker}
              </p>
              <h3
                className="font-display text-2xl sm:text-3xl font-bold text-[#222177] tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                {activeDivision.title}
              </h3>
              <p className="text-base text-[#2E2D7E]/90 leading-relaxed mb-6">
                {activeDivision.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {activeDivision.highlights.map((item) => (
                  <div key={item.label} className="border-t border-slate-200 pt-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#222177] mb-1">
                      <Check className="w-4 h-4 text-[#F36F20] shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#2E2D7E]/80 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                {activeDivision.scheduleNote}
              </p>
              <button
                type="button"
                onClick={() => onSelectDivisionForInquiry(activeDivision.id)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
              >
                <span>
                  {t.academics.inquirePrefix} {activeDivision.label.split(' ')[0]}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

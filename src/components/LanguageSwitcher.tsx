import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { LanguageCode } from '../data/translations';

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'rw', label: 'Kinyarwanda' },
  { code: 'fr', label: 'Français' },
];

interface LanguageSwitcherProps {
  variant?: 'hero' | 'light' | 'dark';
}

export function LanguageSwitcher({ variant = 'hero' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const wrapperClass =
    variant === 'hero'
      ? 'inline-flex items-center gap-1 p-1 rounded-full bg-[#0E0D42]/65 backdrop-blur-sm border border-white/20'
      : variant === 'dark'
        ? 'inline-flex items-center gap-1 p-1 rounded-full bg-white/10 border border-white/15'
        : 'inline-flex items-center gap-1 p-1 rounded-full bg-[#FBF9EB] border border-slate-200';

  const getButtonClass = (isActive: boolean) => {
    if (isActive) {
      return 'bg-[#F36F20] text-white shadow-sm';
    }
    if (variant === 'light') {
      return 'text-[#222177] hover:bg-white';
    }
    return 'text-white/90 hover:text-white hover:bg-white/10';
  };

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={wrapperClass}
    >
      <Globe
        aria-hidden="true"
        className={`w-3.5 h-3.5 ml-2.5 mr-1 shrink-0 ${
          variant === 'light' ? 'text-[#222177]' : 'text-[#F7985F]'
        }`}
      />
      {LANGUAGES.map((item) => {
        const isActive = language === item.code;
        return (
          <button
            key={item.code}
            type="button"
            aria-pressed={isActive}
            onClick={() => setLanguage(item.code)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20] ${getButtonClass(
              isActive,
            )}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

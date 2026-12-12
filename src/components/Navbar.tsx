import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { DivisionTab } from '../data/schoolData';

interface NavbarProps {
  onInquireClick: () => void;
  onSelectDivision: (tabId: DivisionTab['id']) => void;
}

export function Navbar({ onInquireClick, onSelectDivision }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'schools' | 'admissions' | null>(null);

  const scrollToId = (id: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDivisionClick = (tabId: DivisionTab['id']) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onSelectDivision(tabId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-[0_2px_12px_rgba(34,33,119,0.06)]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#222177] whitespace-nowrap shrink-0 truncate max-w-[230px] sm:max-w-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36F20]"
        >
          Centre Scolaire Georges Defour
        </a>

        {/* Zone 2: 5 concise single-line nav links matching kicsrw.org */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#222177]"
        >
          <a
            href="#who-we-are"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F36F20] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36F20]"
          >
            Who We Are
          </a>

          {/* Schools Dropdown (Maternelle, Primary, Xaveri) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('schools')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'schools'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'schools' ? null : 'schools'))
              }
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F36F20] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36F20]"
            >
              <span>Schools</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openDropdown === 'schools' && (
              <div className="absolute left-0 top-full pt-2 w-52">
                <div className="bg-white border border-slate-200 rounded-md shadow-lg py-1.5">
                  <button
                    type="button"
                    onClick={() => handleDivisionClick('maternelle')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    Maternelle (Nursery)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDivisionClick('primary')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    Primary (P1–P6)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDivisionClick('xaveri')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    Xaveri Formation
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToId('campus')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    New Classrooms
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Admissions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('admissions')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'admissions'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'admissions' ? null : 'admissions'))
              }
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F36F20] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36F20]"
            >
              <span>Admissions</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {openDropdown === 'admissions' && (
              <div className="absolute left-0 top-full pt-2 w-52">
                <div className="bg-white border border-slate-200 rounded-md shadow-lg py-1.5">
                  <button
                    type="button"
                    onClick={() => scrollToId('admissions')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    Learn More &amp; Steps
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToId('admissions-faqs')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    Admission FAQs
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToId('admissions-form')}
                    className="w-full text-left px-4 py-2.5 text-sm font-medium text-[#222177] hover:bg-[#FBF9EB] hover:text-[#F36F20] transition-colors cursor-pointer"
                  >
                    Schedule a Tour
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href="#careers"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F36F20] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36F20]"
          >
            Careers
          </a>

          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#F36F20] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F36F20]"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onInquireClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#222177] hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F36F20]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => scrollToId('who-we-are')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            Who We Are
          </button>
          <button
            type="button"
            onClick={() => handleDivisionClick('maternelle')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            Maternelle (Nursery)
          </button>
          <button
            type="button"
            onClick={() => handleDivisionClick('primary')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            Primary (P1–P6)
          </button>
          <button
            type="button"
            onClick={() => scrollToId('campus')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            New Classrooms &amp; Campus
          </button>
          <button
            type="button"
            onClick={() => scrollToId('admissions')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            Admissions
          </button>
          <button
            type="button"
            onClick={() => scrollToId('careers')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            Careers
          </button>
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="w-full text-left px-3 py-3 text-base font-semibold text-[#222177] hover:bg-[#FBF9EB] rounded-md transition-colors cursor-pointer"
          >
            Contact
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onInquireClick();
              }}
              className="w-full px-4 py-3 text-sm font-bold text-white bg-[#222177] hover:bg-[#F36F20] rounded-full transition-colors cursor-pointer"
            >
              Inquire
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

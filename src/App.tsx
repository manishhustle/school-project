/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AcademicsSection } from './components/AcademicsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { CampusSection } from './components/CampusSection';
import { CareersSection } from './components/CareersSection';
import { ContactMapSection } from './components/ContactMapSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';
import { WhoWeAreSection } from './components/WhoWeAreSection';
import { LanguageProvider } from './context/LanguageContext';
import type { DivisionTab, OverlappingCardItem } from './data/schoolData';

function SchoolAppContent() {
  const [activeDivisionTab, setActiveDivisionTab] =
    useState<DivisionTab['id']>('maternelle');
  const [preselectedDivision, setPreselectedDivision] = useState('');
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const scrollToAdmissions = (divisionName?: string) => {
    if (divisionName) {
      setPreselectedDivision(divisionName);
    }
    const el = document.getElementById('admissions-form') ?? document.getElementById('admissions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDivision = (tabId: DivisionTab['id']) => {
    setActiveDivisionTab(tabId);
    const el = document.getElementById('academics');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectOverlappingCard = (card: OverlappingCardItem) => {
    if (card.tabId) {
      setActiveDivisionTab(card.tabId);
    }
    const el = document.getElementById(card.targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2E2D7E]">
      <Navbar
        onInquireClick={() => scrollToAdmissions()}
        onSelectDivision={handleSelectDivision}
      />
      <main className="flex-1">
        <HeroSection
          onInquireClick={() => scrollToAdmissions()}
          onVisitClick={() => scrollToAdmissions('tour')}
          onSelectCard={handleSelectOverlappingCard}
        />
        <WhoWeAreSection />
        <AcademicsSection
          activeTabId={activeDivisionTab}
          onTabChange={setActiveDivisionTab}
          onSelectDivisionForInquiry={(divisionName) => scrollToAdmissions(divisionName)}
        />
        <CampusSection
          isPlayingVideo={isPlayingVideo}
          onPlayVideo={() => setIsPlayingVideo(true)}
        />
        <AdmissionsSection preselectedDivision={preselectedDivision} />
        <CareersSection />
        <ContactMapSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SchoolAppContent />
    </LanguageProvider>
  );
}

export type LanguageCode = 'en' | 'rw' | 'fr';

export interface LocalizedContent {
  languageName: string;
  nav: {
    whoWeAre: string;
    schools: string;
    maternelle: string;
    primary: string;
    xaveri: string;
    newClassrooms: string;
    admissions: string;
    learnMoreSteps: string;
    admissionFaqs: string;
    scheduleTour: string;
    careers: string;
    contact: string;
    inquire: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    inquireBtn: string;
    visitBtn: string;
    whatsappBtn: string;
    readMoreBtn: string;
    cards: {
      id: 'maternelle' | 'primary' | 'xaveri' | 'campus';
      title: string;
      description: string;
      targetSection: 'academics' | 'campus';
      tabId?: 'maternelle' | 'primary' | 'xaveri';
    }[];
  };
  whoWeAre: {
    kicker: string;
    heading: string;
    introParagraph: string;
    missionText: string;
    readMore: string;
    youtubeBtn: string;
    directionTitle: string;
    directionSubtitle: string;
    welcomeToggle: string;
    welcomeP1: string;
    welcomeP2: string;
    welcomeP3: string;
    welcomeSignOffTitle: string;
    welcomeSignOffOrg: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: string[];
  };
  academics: {
    kicker: string;
    heading: string;
    inquirePrefix: string;
    tabs: {
      id: 'maternelle' | 'primary' | 'xaveri';
      label: string;
      kicker: string;
      title: string;
      summary: string;
      highlights: { label: string; detail: string }[];
      scheduleNote: string;
    }[];
  };
  campus: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    playBtn: string;
    watchYoutubeBtn: string;
    videoKicker: string;
    videoCaption: string;
    videoLocationNote: string;
    subscribeNote: string;
  };
  admissions: {
    kicker: string;
    heading: string;
    intro: string;
    steps: { step: string; title: string; description: string }[];
    faqsHeading: string;
    faqs: { question: string; answer: string }[];
    assistanceTitle: string;
    assistancePrefix: string;
    assistanceMiddle: string;
    whatsappBtn: string;
    formTitle: string;
    formSubtitle: string;
    recordedTitle: string;
    recordedBodyBefore: string;
    recordedBodyMiddle: string;
    recordedPhoneLabel: string;
    recordedConfirmBefore: string;
    recordedConfirmAfter: string;
    continueWhatsapp: string;
    submitAnother: string;
    labelFullName: string;
    placeholderFullName: string;
    labelPhone: string;
    labelInterest: string;
    interestOptions: string[];
    labelAgeGrade: string;
    placeholderAgeGrade: string;
    labelEmail: string;
    labelMessage: string;
    placeholderMessage: string;
    submitBtn: string;
    officeLineLabel: string;
    errName: string;
    errPhone: string;
    errEmail: string;
  };
  careers: {
    kicker: string;
    heading: string;
    intro: string;
    differenceBtn: string;
    hiringTitle: string;
    hiringSteps: { step: string; title: string; description: string }[];
    openingsTitle: string;
    reportsToLabel: string;
    qualificationsLabel: string;
    characteristicsLabel: string;
    responsibilitiesLabel: string;
    applyBtn: string;
    openings: {
      id: string;
      title: string;
      department: string;
      employmentType: string;
      reportsTo: string;
      qualifications: string[];
      characteristics: string[];
      responsibilities: string[];
    }[];
    formTitle: string;
    formSubtitle: string;
    recordedTitle: string;
    recordedBodyBefore: string;
    recordedBodyMiddle: string;
    recordedNote: string;
    sendCvWhatsapp: string;
    applyAnotherBtn: string;
    labelPosition: string;
    generalOption: string;
    labelFullName: string;
    labelPhone: string;
    labelEmail: string;
    labelQualifications: string;
    placeholderQualifications: string;
    submitBtn: string;
    whatsappHrBtn: string;
    errName: string;
    errPhone: string;
    errEmail: string;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    labelLocation: string;
    labelPhone: string;
    labelGovernance: string;
    labelYoutube: string;
    mapsBtn: string;
    whatsappBtn: string;
    mapListingPrefix: string;
  };
  footer: {
    contactPrompt: string;
    nurseryPrimaryTag: string;
    officeHoursLabel: string;
    officeHoursValue: string;
    whatsappBtn: string;
    usefulLinksTitle: string;
    linkWhoWeAre: string;
    linkInquire: string;
    linkScheduleTour: string;
    linkApplyNow: string;
    linkCareers: string;
    missionTitle: string;
    missionSummary: string;
    governanceTag: string;
    copyrightSuffix: string;
    schoolTypeLine: string;
  };
  floatingWhatsappLabel: string;
  whatsappGreetingUrl: string;
}

export const TRANSLATIONS: Record<LanguageCode, LocalizedContent> = {
  en: {
    languageName: 'English',
    nav: {
      whoWeAre: 'Who We Are',
      schools: 'Schools',
      maternelle: 'Maternelle (Nursery)',
      primary: 'Primary (P1–P6)',
      xaveri: 'Xaveri Formation',
      newClassrooms: 'New Classrooms',
      admissions: 'Admissions',
      learnMoreSteps: 'Learn More & Steps',
      admissionFaqs: 'Admission FAQs',
      scheduleTour: 'Schedule a Tour',
      careers: 'Careers',
      contact: 'Contact',
      inquire: 'Inquire',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      kicker: 'Archdiocese of Kigali · Xaveri Movement in Rwanda · Nyamirambo, Kigali',
      title: 'Welcome to Centre Scolaire Georges Defour',
      inquireBtn: 'Inquire',
      visitBtn: 'Visit The School',
      whatsappBtn: 'WhatsApp',
      readMoreBtn: 'Read More',
      cards: [
        {
          id: 'maternelle',
          title: 'Maternelle',
          description:
            'Early childhood nursery (N1–N3) nurturing curiosity, bilingual readiness, and joyful social discovery for ages 3–5.',
          targetSection: 'academics',
          tabId: 'maternelle',
        },
        {
          id: 'primary',
          title: 'Primary',
          description:
            'Strong Primary 1–6 academics combining national competency standards with personal discipline and attentive mentorship.',
          targetSection: 'academics',
          tabId: 'primary',
        },
        {
          id: 'xaveri',
          title: 'Xaveri Values',
          description:
            'Owned by the Xaveri Movement in Rwanda, guiding every child in Christian faith, respect, responsibility, and solidarity.',
          targetSection: 'academics',
          tabId: 'xaveri',
        },
        {
          id: 'campus',
          title: 'New Classrooms',
          description:
            'Recently blessed modern classrooms in Nyamirambo Sector built for bright, safe, and dignified learning.',
          targetSection: 'campus',
        },
      ],
    },
    whoWeAre: {
      kicker: 'Archdiocese of Kigali · Xaveri Movement in Rwanda',
      heading: 'Forming Minds & Hearts in Solidarity',
      introParagraph:
        'Centre Scolaire Georges Defour (CSGD) is a Catholic nursery (maternelle) and primary school located in Nyamirambo Sector, Nyarugenge District, Kigali. Rooted in the educational legacy of Father Georges Defour and owned by the Xaveri Movement in Rwanda, we educate pupils in Maternelle through Primary 6.',
      missionText:
        "Develops pupils' intellectual, moral and social formation, with human and Christian values, discipline, respect, responsibility and solidarity.",
      readMore: 'Read More',
      youtubeBtn: 'YouTube (@csgdefour)',
      directionTitle: 'School Direction',
      directionSubtitle: 'Xaveri Movement in Rwanda · CSGD',
      welcomeToggle: "Click to read the School Direction's welcome message",
      welcomeP1:
        'Welcome to Centre Scolaire Georges Defour (CSGD) in Nyamirambo, Kigali. As a Catholic nursery (maternelle) and primary school within the Archdiocese of Kigali, we consider it a sacred trust to walk alongside families in shaping young minds and hearts.',
      welcomeP2:
        'Inspired by the charism of Father Georges Defour and guided by the Xaveri Movement in Rwanda, our educators dedicate every school day to nurturing intellectual curiosity alongside moral integrity, Christian faith, discipline, respect, and personal responsibility.',
      welcomeP3:
        'With the recent blessing of our new classrooms, we continue strengthening safe, joyful spaces where children learn to excel academically while growing in solidarity with their classmates and community.',
      welcomeSignOffTitle: 'With gratitude and solidarity,',
      welcomeSignOffOrg: 'The Direction & Educators of CSGD Nyamirambo',
      whyTitle: 'Why Choose CSGD?',
      whySubtitle: 'Grounded in Catholic faith, academic rigor, and Xaveri solidarity in Nyamirambo.',
      whyItems: [
        'Catholic nursery (maternelle) and primary school within the Archdiocese of Kigali',
        'Owned and guided by the Xaveri Movement in Rwanda in the legacy of Father Georges Defour',
        'Balanced intellectual, moral, and social formation for every pupil from N1 through P6',
        'Rooted in human and Christian values: discipline, respect, responsibility, and solidarity',
        'Newly built and blessed classroom facilities located in Nyamirambo, Nyarugenge District',
        'Active school community shared with families on campus and online via @csgdefour',
      ],
    },
    academics: {
      kicker: 'Our Schools · Maternelle & Primary',
      heading: 'Programs Built for Every Stage',
      inquirePrefix: 'Inquire for',
      tabs: [
        {
          id: 'maternelle',
          label: 'Maternelle (Nursery)',
          kicker: 'Early Childhood · Ages 3 to 5',
          title: 'Joyful Foundations in Wonder, Language, and Care',
          summary:
            'Our Maternelle section welcomes young children into a warm, structured environment where curiosity, social confidence, and early literacy blossom through guided play, song, and tactile discovery.',
          highlights: [
            {
              label: 'Bilingual Readiness',
              detail:
                'Early speaking, storytelling, and phonics across Kinyarwanda, French, and English.',
            },
            {
              label: 'Tactile Numeracy & Art',
              detail: 'Sorting, counting blocks, drawing, singing, and fine-motor development.',
            },
            {
              label: 'Gentle Socialization',
              detail:
                'Learning to share, listen, greet respectfully, and care for shared classroom spaces.',
            },
            {
              label: 'Safe Daily Rhythm',
              detail:
                'Dedicated nursery educators attentive to each child’s emotional and physical wellbeing.',
            },
          ],
          scheduleNote: 'Nursery Levels N1, N2 & N3 · Nyamirambo Campus',
        },
        {
          id: 'primary',
          label: 'Primary School (P1–P6)',
          kicker: 'Primary Education · Grades 1 to 6',
          title: 'Academic Rigor Paired with Character Formation',
          summary:
            'Across Primary 1 through Primary 6, pupils build deep mastery in core academic subjects while practicing the discipline, respect, and collaborative spirit that define Centre Scolaire Georges Defour.',
          highlights: [
            {
              label: 'Core Competency Curriculum',
              detail:
                'Strong instruction in Mathematics, Sciences, Social Studies, and Languages.',
            },
            {
              label: 'Language Fluency',
              detail:
                'Structured writing, reading comprehension, and public speaking in English, French, and Kinyarwanda.',
            },
            {
              label: 'P6 National Readiness',
              detail:
                'Consistent formative assessment, guided revision, and close teacher mentorship.',
            },
            {
              label: 'Modern Classrooms',
              detail:
                'Newly blessed, well-lit classrooms in Nyamirambo designed for focused learning.',
            },
          ],
          scheduleNote: 'Primary 1 through Primary 6 · National Competency Standards',
        },
        {
          id: 'xaveri',
          label: 'Xaveri & Co-Curricular',
          kicker: 'Whole-Child Formation · Xaveri Movement',
          title: 'Living the Spirit of Father Georges Defour',
          summary:
            'Owned by the Xaveri Movement in Rwanda, CSGD extends education beyond textbooks—forming pupils through liturgy, choir, service projects, athletics, and joyful community gatherings.',
          highlights: [
            {
              label: 'Xaveri Youth Formation',
              detail:
                'Weekly values-based circles emphasizing solidarity, leadership, and mutual respect.',
            },
            {
              label: 'Catholic Spiritual Life',
              detail:
                'Morning prayer, liturgical celebrations, and catechesis in communion with the Archdiocese of Kigali.',
            },
            {
              label: 'Arts, Choir & Celebration',
              detail:
                'Student performances, cultural events, and seasonal celebrations shared with families.',
            },
            {
              label: 'Family Partnership',
              detail:
                'Open communication between parents and teachers to support every child’s growth.',
            },
          ],
          scheduleNote: 'Clubs, Liturgical Life, Choir & Parent-Teacher Assemblies',
        },
      ],
    },
    campus: {
      kicker: 'Campus Development · Nyamirambo, Kigali',
      heading: 'Newly Blessed Classrooms Built for Growing Learners',
      p1: 'With the support of the Catholic Archdiocese of Kigali, the Xaveri Movement in Rwanda, and our parent community, Centre Scolaire Georges Defour recently celebrated the blessing and opening of new modern classrooms.',
      p2: 'Spacious, sunlit, and designed for focused primary and nursery instruction, these new facilities strengthen our commitment to safe, dignified learning spaces in Nyarugenge District.',
      playBtn: 'Play Blessing Video',
      watchYoutubeBtn: 'Watch on YouTube',
      videoKicker: 'Official Campus Video · @csgdefour',
      videoCaption: 'Blessing & Dedication of New Classrooms at CSGD',
      videoLocationNote: 'Nyamirambo Campus Expansion · Archdiocese of Kigali',
      subscribeNote: 'Subscribe to @csgdefour',
    },
    admissions: {
      kicker: 'Admissions · Nursery & Primary Enrollment',
      heading: 'Admissions & Campus Tour',
      intro:
        'Our walking campus tour is for families who wish to explore our classrooms and meet our team. Children are warmly welcome.',
      steps: [
        {
          step: '01.',
          title: 'Visit Campus or Message Us',
          description:
            'Reach our Nyamirambo secretariat by phone or WhatsApp at +250 783 345 544, or submit the inquiry form below to schedule a walking campus tour.',
        },
        {
          step: '02.',
          title: 'Prepare Registration Documents',
          description:
            'Bring your child’s birth certificate, recent passport photos, immunization record (for Maternelle), and previous school report cards (for Primary transfers).',
        },
        {
          step: '03.',
          title: 'Placement & Orientation',
          description:
            'Primary applicants complete a friendly grade-placement readiness check, followed by uniform fitting and orientation into the CSGD community.',
        },
      ],
      faqsHeading: 'Admission FAQs',
      faqs: [
        {
          question: 'What grade levels are offered at Centre Scolaire Georges Defour?',
          answer:
            'CSGD offers both Nursery (Maternelle: N1, N2, and N3 for ages 3–5) and full Primary education (Primary 1 through Primary 6).',
        },
        {
          question: 'Where is the school located in Kigali?',
          answer:
            'Our campus is located in Nyamirambo Sector, Nyarugenge District, Kigali, Rwanda. You can locate us directly on Google Maps under "Centre scolaire Georges Defour".',
        },
        {
          question: 'Who owns and guides the school?',
          answer:
            'Centre Scolaire Georges Defour is a Catholic school owned by the Xaveri Movement in Rwanda and operates within the Catholic Archdiocese of Kigali.',
        },
        {
          question: 'How can parents contact the admissions office directly?',
          answer:
            'Parents and guardians may call or message us on WhatsApp at +250 783 345 544 during school hours, or submit an online inquiry using the form below.',
        },
      ],
      assistanceTitle: 'Need Immediate Assistance?',
      assistancePrefix: 'Call our school secretariat directly at',
      assistanceMiddle: 'or chat with us on WhatsApp.',
      whatsappBtn: 'Message on WhatsApp',
      formTitle: 'Schedule a Campus Tour & Inquire',
      formSubtitle: "Submit your family's details below or message our office on WhatsApp.",
      recordedTitle: 'Inquiry Recorded · Reference',
      recordedBodyBefore: 'Thank you,',
      recordedBodyMiddle: 'Your request for',
      recordedPhoneLabel: 'Phone Contact:',
      recordedConfirmBefore: 'For immediate confirmation, call',
      recordedConfirmAfter: 'or message us directly on WhatsApp.',
      continueWhatsapp: 'Continue on WhatsApp',
      submitAnother: 'Submit Another Inquiry',
      labelFullName: 'Full Name *',
      placeholderFullName: 'e.g. Jean Claude Habimana',
      labelPhone: 'Phone Number *',
      labelInterest: 'Your Interest *',
      interestOptions: [
        'Maternelle (Nursery N1–N3)',
        'Primary School (P1–P6)',
        'Campus Walking Tour',
      ],
      labelAgeGrade: 'Pupil Age / Grade',
      placeholderAgeGrade: 'e.g. 4 yrs / P2',
      labelEmail: 'Email Address',
      labelMessage: 'Message or Preferred Visit Date',
      placeholderMessage:
        "Share your child's current level or when you would like to visit our Nyamirambo campus...",
      submitBtn: 'Send Message',
      officeLineLabel: 'Office line:',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid phone number (e.g. +250 783 345 544).',
      errEmail: 'Please enter a valid email address or leave the email field blank.',
    },
    careers: {
      kicker: 'Careers at CSGD · Xaveri Movement in Rwanda',
      heading: 'Come Join Us',
      intro:
        'Interested and qualified Catholic educators and staff are invited to apply for service at Centre Scolaire Georges Defour in Nyamirambo, Kigali.',
      differenceBtn: 'Learn About The CSGD Difference',
      hiringTitle: 'Hiring Process Outline',
      hiringSteps: [
        {
          step: '01.',
          title: 'Submit Application',
          description:
            'Select an open teaching or staff position below and submit your background details, or contact the school office via WhatsApp at +250 783 345 544.',
        },
        {
          step: '02.',
          title: 'Document Review & Interview',
          description:
            'Shortlisted educators meet with CSGD School Direction and Xaveri Movement leadership in Nyamirambo to discuss pedagogy and Christian character formation.',
        },
        {
          step: '03.',
          title: 'Classroom Demonstration',
          description:
            'Teaching candidates present a brief model lesson with our pupils prior to final appointment within the Archdiocese of Kigali school framework.',
        },
      ],
      openingsTitle: 'Current Job Opportunities',
      reportsToLabel: 'Reports to:',
      qualificationsLabel: 'Required Qualifications:',
      characteristicsLabel: 'Professional Characteristics:',
      responsibilitiesLabel: 'Role Responsibilities:',
      applyBtn: 'Click to Apply',
      openings: [
        {
          id: 'maternelle-teacher',
          title: 'Maternelle (Nursery) Educator',
          department: 'Nursery Division (N1–N3)',
          employmentType: 'Full-Time',
          reportsTo: 'Head of Maternelle & School Direction',
          qualifications: [
            'Diploma or Certificate in Early Childhood Education (TTC / ECE)',
            'Fluency in Kinyarwanda and working proficiency in French and English',
            'Demonstrated care and patience guiding young learners ages 3 to 5',
          ],
          characteristics: [
            'Models human and Christian values, warmth, respect, and discipline',
            'Collaborates closely with nursery assistants and parents',
            'Maintains a joyful, structured, and safe classroom atmosphere',
          ],
          responsibilities: [
            'Lead daily early literacy, numeracy, storytelling, and play-based activities',
            'Track each child’s developmental milestones and share progress with families',
            'Participate in morning prayers, school assemblies, and community events',
          ],
        },
        {
          id: 'primary-teacher',
          title: 'Primary Classroom Teacher (P1–P6)',
          department: 'Primary Division',
          employmentType: 'Full-Time',
          reportsTo: 'School Direction & Academic Dean',
          qualifications: [
            'TTC A2 Certificate or Bachelor’s Degree in Primary Education',
            'Strong command of the Rwandan Competency-Based Curriculum',
            'Proficiency in English and French classroom instruction',
          ],
          characteristics: [
            'Committed to intellectual, moral, and social formation of pupils',
            'Consistent in preparation, grading, and classroom discipline',
            'Works in solidarity with fellow teachers and the Xaveri community',
          ],
          responsibilities: [
            'Deliver engaging daily lessons across core primary subjects',
            'Prepare P6 pupils thoroughly for national primary assessments',
            'Mentor pupils in responsibility, respect, and mutual care',
          ],
        },
        {
          id: 'bilingual-teacher',
          title: 'French & English Language Teacher',
          department: 'Primary Languages',
          employmentType: 'Full-Time',
          reportsTo: 'Academic Dean',
          qualifications: [
            'Bachelor’s Degree or Diploma in Education / Languages (French & English)',
            'At least 2 years of primary school language teaching experience preferred',
          ],
          characteristics: [
            'Passionate about reading, speaking fluency, and clear writing',
            'Encouraging mentor who builds pupil confidence in oral communication',
          ],
          responsibilities: [
            'Teach structured reading comprehension, phonics, and composition in P1–P6',
            'Support choir, debate, and cultural presentations for school celebrations',
          ],
        },
      ],
      formTitle: 'Submit Your Application',
      formSubtitle:
        'Apply for an open role or share your teaching credentials with CSGD School Direction.',
      recordedTitle: 'Application Recorded ·',
      recordedBodyBefore: 'Thank you,',
      recordedBodyMiddle: 'Your application for',
      recordedNote:
        'You may also send your CV directly to the CSGD secretariat via WhatsApp or deliver hard copies in Nyamirambo.',
      sendCvWhatsapp: 'Send CV via WhatsApp',
      applyAnotherBtn: 'Apply for Another Role',
      labelPosition: 'Position *',
      generalOption: 'General Educator / Support Staff',
      labelFullName: 'Full Name *',
      labelPhone: 'Phone Number *',
      labelEmail: 'Email Address',
      labelQualifications: 'Qualifications & Experience',
      placeholderQualifications:
        'Briefly list your teaching certificate/degree, languages, and years of primary or nursery experience...',
      submitBtn: 'Submit Application',
      whatsappHrBtn: 'WhatsApp HR',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid phone number.',
      errEmail: 'Please enter a valid email address or leave it blank.',
    },
    contact: {
      kicker: 'Contact Us · Nyamirambo Campus',
      heading: 'Find Us in Nyamirambo, Kigali',
      intro:
        'Centre Scolaire Georges Defour welcomes parents, parishioners, and visitors to our campus in Nyamirambo Sector, Nyarugenge District.',
      labelLocation: 'Campus Location',
      labelPhone: 'School Telephone',
      labelGovernance: 'Governance & Diocese',
      labelYoutube: 'Official YouTube',
      mapsBtn: 'Open in Google Maps',
      whatsappBtn: 'Chat on WhatsApp',
      mapListingPrefix: 'Google Maps listing:',
    },
    footer: {
      contactPrompt: 'Contact the school for more details',
      nurseryPrimaryTag: '(Nursery & Primary)',
      officeHoursLabel: 'Office Hours:',
      officeHoursValue: 'Mon - Fri 7:30 a.m. - 4:30 p.m.',
      whatsappBtn: 'WhatsApp',
      usefulLinksTitle: 'Useful Links:',
      linkWhoWeAre: 'Who We Are',
      linkInquire: 'Inquire',
      linkScheduleTour: 'Schedule a Tour',
      linkApplyNow: 'Apply Now',
      linkCareers: 'Careers',
      missionTitle: 'Mission & Ownership',
      missionSummary:
        "Develops pupils' intellectual, moral and social formation, with human and Christian values, discipline, respect, responsibility and solidarity.",
      governanceTag: 'Archdiocese of Kigali · Xaveri Movement in Rwanda',
      copyrightSuffix: 'All rights reserved.',
      schoolTypeLine: 'Catholic Nursery (Maternelle) & Primary School · Nyamirambo, Kigali',
    },
    floatingWhatsappLabel: 'WhatsApp',
    whatsappGreetingUrl:
      'https://wa.me/250783345544?text=Hello%20Centre%20Scolaire%20Georges%20Defour%20(CSGD)%2C%20I%20would%20like%20to%20inquire%20about%20admissions.',
  },

  rw: {
    languageName: 'Kinyarwanda',
    nav: {
      whoWeAre: 'Abo Turi Bo',
      schools: 'Amashuri',
      maternelle: 'Ikiburamwaka (Maternelle)',
      primary: 'Ababanza (P1–P6)',
      xaveri: 'Uburere bwa Xaveri',
      newClassrooms: 'Ibyumba Bishya',
      admissions: 'Kwandikisha',
      learnMoreSteps: 'Inzira yo Kwandikisha',
      admissionFaqs: 'Ibibazo Bikunze Kubazwa',
      scheduleTour: 'Gusura Ishuri',
      careers: 'Imirimo',
      contact: 'Twandikire',
      inquire: 'Baza',
      menuOpenLabel: 'Fungura menu',
      menuCloseLabel: 'Funga menu',
    },
    hero: {
      kicker: 'Arikidiyosezi ya Kigali · Umuryango wa Xaveri mu Rwanda · Nyamirambo, Kigali',
      title: 'Murakaza neza kuri Centre Scolaire Georges Defour',
      inquireBtn: 'Baza',
      visitBtn: 'Sura Ishuri',
      whatsappBtn: 'WhatsApp',
      readMoreBtn: 'Soma Birambuye',
      cards: [
        {
          id: 'maternelle',
          title: 'Ikiburamwaka',
          description:
            'Icyiciro cy’incuke (N1–N3) gikundisha abana b’imyaka 3–5 kwiga, kuvuga indimi no kubana neza n’abandi.',
          targetSection: 'academics',
          tabId: 'maternelle',
        },
        {
          id: 'primary',
          title: 'Ababanza (P1–P6)',
          description:
            'Amashuri abanza kuva mu wa 1 kugeza mu wa 6 afasha abanyeshuri kugira ubumenyi bukomeye, ikinyabupfura n’ubuyobozi bwiza.',
          targetSection: 'academics',
          tabId: 'primary',
        },
        {
          id: 'xaveri',
          title: 'Indangagaciro za Xaveri',
          description:
            'Ishuri riyobowe n’Umuryango wa Xaveri mu Rwanda, ritoza buri mwana ukwemera kwa Gikristu, kubaha, inshingano n’ubufatanye.',
          targetSection: 'academics',
          tabId: 'xaveri',
        },
        {
          id: 'campus',
          title: 'Ibyumba Bishya',
          description:
            'Ibyumba bishya by’amashuri i Nyamirambo biherutse guhabwa umugisha kugira ngo abana bigire ahantu heza kandi hafite umucyo.',
          targetSection: 'campus',
        },
      ],
    },
    whoWeAre: {
      kicker: 'Arikidiyosezi ya Kigali · Umuryango wa Xaveri mu Rwanda',
      heading: 'Kurerera Ubuzima mu Bwenge n’Umutima w’Ubufatanye',
      introParagraph:
        'Centre Scolaire Georges Defour (CSGD) ni ishuri Gatolika ry’ikiburamwaka (maternelle) n’amashuri abanza riherereye mu Murenge wa Nyamirambo, Akarere ka Nyarugenge, Kigali. Rishingiye ku murage wa Padiri Georges Defour kandi riyobowe n’Umuryango wa Xaveri mu Rwanda.',
      missionText:
        'Riteza imbere abanyeshuri mu bwenge, mu muco no mu mibanire, rishingiye ku ndangagaciro za kimuntu na Gikristu, ikinyabupfura, kubaha, inshingano n’ubufatanye.',
      readMore: 'Soma Birambuye',
      youtubeBtn: 'YouTube (@csgdefour)',
      directionTitle: 'Ubuyobozi bw’Ishuri',
      directionSubtitle: 'Umuryango wa Xaveri mu Rwanda · CSGD',
      welcomeToggle: 'Kanda usome ubutumwa bw’ikaze bw’Ubuyobozi bw’Ishuri',
      welcomeP1:
        'Murakaza neza kuri Centre Scolaire Georges Defour (CSGD) i Nyamirambo, Kigali. Nk’ishuri Gatolika ryo muri Arikidiyosezi ya Kigali, dufatanya n’ababyeyi mu gutoza abana ubumenyi n’uburere bwiza.',
      welcomeP2:
        'Dukurikije urugero rwa Padiri Georges Defour n’umurongo w’Umuryango wa Xaveri mu Rwanda, abarimu bacu bashyira imbere ubumenyi buhamye, imico myiza, ukwemera, ikinyabupfura, kubaha n’inshingano.',
      welcomeP3:
        'Hamwe n’ibyumba bishya by’amashuri biherutse guhabwa umugisha, dukomeje kubaka ahantu hishimirwa kandi hafasha abana gutsinda amasomo no gukura mu bufatanye.',
      welcomeSignOffTitle: 'Mu bufatanye n’ishimwe,',
      welcomeSignOffOrg: 'Ubuyobozi n’Abarimu ba CSGD Nyamirambo',
      whyTitle: 'Impamvu Wahitamo CSGD',
      whySubtitle: 'Ishuri rishingiye ku kwemera Gatolika, ubumenyi buhamye n’ubufatanye bwa Xaveri.',
      whyItems: [
        'Ishuri Gatolika ry’ikiburamwaka n’amashuri abanza riri muri Arikidiyosezi ya Kigali',
        'Riyobowe n’Umuryango wa Xaveri mu Rwanda mu murage wa Padiri Georges Defour',
        'Uburere bwuzuye mu bwenge, imico myiza n’imibanire kuva muri N1 kugeza muri P6',
        'Indangagaciro za kimuntu na Gikristu: ikinyabupfura, kubaha, inshingano n’ubufatanye',
        'Ibyumba bishya by’amashuri byahawe umugisha biherereye i Nyamirambo, Nyarugenge',
        'Umuryango w’ishuri usabana n’ababyeyi ndetse no kuri YouTube (@csgdefour)',
      ],
    },
    academics: {
      kicker: 'Amashuri Yacu · Ikiburamwaka n’Ababanza',
      heading: 'Ibyiciro Byateguwe Neza kuri Buri Kiciro',
      inquirePrefix: 'Baza kuri',
      tabs: [
        {
          id: 'maternelle',
          label: 'Ikiburamwaka (N1–N3)',
          kicker: 'Icyiciro cy’Incuke · Imyaka 3 kugeza kuri 5',
          title: 'Intangiriro Nziza mu Bumenyi, Indimi n’Urukundo',
          summary:
            'Icyiciro cy’ikiburamwaka cyakira abana bato ahantu hasusurutse, hagakuza amatsiko, imivugire y’indimi n’ubusabane binyuze mu mikino yigisha, indirimbo n’ibikorwa by’amaboko.',
          highlights: [
            {
              label: 'Gutegura Indimi',
              detail: 'Kuvuga neza, inkuru n’inyuguti mu Kinyarwanda, Igifaransa n’Icyongereza.',
            },
            {
              label: 'Imibare n’Ubugeni',
              detail: 'Kubara ukoresheje ibikoresho by’amaboko, gushushanya no kuririmba.',
            },
            {
              label: 'Kubana Neza',
              detail: 'Kwiga gusangira, gutega amatwi, gusuhuza no kubaha abandi.',
            },
            {
              label: 'Umurongo Mwiza w’Umunsi',
              detail: 'Abarimu b’incuke bita ku mutekano n’iterambere rya buri mwana.',
            },
          ],
          scheduleNote: 'Ibyiciro bya N1, N2 na N3 · Ikigo cya Nyamirambo',
        },
        {
          id: 'primary',
          label: 'Ababanza (P1–P6)',
          kicker: 'Amashuri Abanza · Umwaka wa 1 kugeza ku wa 6',
          title: 'Ubumenyi Bukomeye Buherekejwe n’Imico Myiza',
          summary:
            'Kuva mu wa 1 kugeza mu wa 6, abanyeshuri bunguka ubumenyi bwimbitse mu masomo y’ingenzi banatozwa ikinyabupfura, kubaha no gukorera hamwe biranga CSGD.',
          highlights: [
            {
              label: 'Integanyanyigisho y’Ubushobozi',
              detail: 'Imibare, Siyansi, Ubumenyamuntu n’Indimi bigishwa mu buryo bunoze.',
            },
            {
              label: 'Ubumenyi bw’Indimi',
              detail: 'Gusoma, kwandika no kuvugira mu ruhame mu Cyongereza, Igifaransa n’Ikinyarwanda.',
            },
            {
              label: 'Kwitegura Ikizamini cya P6',
              detail: 'Isuzumwa rihoraho n’ubufasha bw’abarimu bategura abanyeshuri gutsinda neza.',
            },
            {
              label: 'Ibyumba Byiza byo Kwigiramo',
              detail: 'Ibyumba bishya bifite umucyo n’umutekano i Nyamirambo.',
            },
          ],
          scheduleNote: 'Umwaka wa 1 kugeza ku wa 6 · Amashuri Abanza',
        },
        {
          id: 'xaveri',
          label: 'Xaveri & Imikino',
          kicker: 'Uburere Bwuzuye · Umuryango wa Xaveri',
          title: 'Kubaho mu Mwuka wa Padiri Georges Defour',
          summary:
            'Biyobowe n’Umuryango wa Xaveri mu Rwanda, CSGD itegura amasengesho, korali, ibikorwa by’ubwitange, siporo n’iminsi mikuru y’abana.',
          highlights: [
            {
              label: 'Uburere bw’Urubyiruko rwa Xaveri',
              detail: 'Inyigisho z’ buri cyumweru zitoza ubufatanye, ubuyobozi no kubaha.',
            },
            {
              label: 'Ubuzima bwa Gikristu',
              detail: 'Amasengesho ya mu gitondo n’imihango ya liturujiya muri Arikidiyosezi ya Kigali.',
            },
            {
              label: 'Korali n’Umuco',
              detail: 'Indirimbo, imikino n’ibirori by’abana byishimirwa n’imiryango.',
            },
            {
              label: 'Ubufatanye n’Ababyeyi',
              detail: 'Ikiganiro gihoraho hagati y’ababyeyi n’abarimu ku iterambere ry’umwana.',
            },
          ],
          scheduleNote: 'Amatsinda, Liturujiya, Korali n’Inama z’Ababyeyi',
        },
      ],
    },
    campus: {
      kicker: 'Iterambere ry’Ikigo · Nyamirambo, Kigali',
      heading: 'Ibyumba Bishya Byahawe Umugisha Kubera Abanyeshuri',
      p1: 'Ku bufatanye na Arikidiyosezi ya Kigali, Umuryango wa Xaveri mu Rwanda n’ababyeyi, Centre Scolaire Georges Defour iherutse kwizihiza umugisha no gutaha ibyumba bishya by’amashuri.',
      p2: 'Ibi byumba binini bifite umucyo byubatse mu buryo bunoze kugira ngo abana b’ikiburamwaka n’ababanza bigire ahantu hasukuye kandi hateye ishema mu Karere ka Nyarugenge.',
      playBtn: 'Reba Video y’Umugisha',
      watchYoutubeBtn: 'Reba kuri YouTube',
      videoKicker: 'Video y’Ikigo · @csgdefour',
      videoCaption: 'Umugisha n’Itahwa ry’Ibyumba Bishya kuri CSGD',
      videoLocationNote: 'Kwagura Ikigo cya Nyamirambo · Arikidiyosezi ya Kigali',
      subscribeNote: 'Iyandikishe kuri @csgdefour',
    },
    admissions: {
      kicker: 'Kwandikisha · Ikiburamwaka n’Ababanza',
      heading: 'Kwandikisha no Gusura Ishuri',
      intro:
        'Ababyeyi bifuza gusura ibyumba byacu no kuganira n’ubuyobozi barakirwa neza. Abana na bo bahawe ikaze.',
      steps: [
        {
          step: '01.',
          title: 'Sura Ishuri cyangwa Utubaze',
          description:
            'Hamagara cyangwa wandikire ubunyamabanga i Nyamirambo kuri WhatsApp +250 783 345 544, cyangwa wuzuze ifishi iri hasi.',
        },
        {
          step: '02.',
          title: 'Tegura Ibyangombwa',
          description:
            'Zana icyemezo cy’amavuko, amafoto magufi, ikarita y’inkingo (mu kiburamwaka) na raporo z’ishuri rya mbere (ku bimuka mu mashuri abanza).',
        },
        {
          step: '03.',
          title: 'Isuzuma no Kwakirwa',
          description:
            'Abimuka mu mashuri abanza bakora isuzuma ryoroheje ryo kumenya icyiciro bakwiriye mbere yo guhabwa ikaze muri CSGD.',
        },
      ],
      faqsHeading: 'Ibibazo Bikunze Kubazwa',
      faqs: [
        {
          question: 'Ni ibihe byiciro byigishwa kuri Centre Scolaire Georges Defour?',
          answer:
            'CSGD yigisha Ikiburamwaka (N1, N2 na N3 ku bana b’imyaka 3–5) ndetse n’Amashuri Abanza (P1 kugeza P6).',
        },
        {
          question: 'Ishuri riherereye he mu Mujyi wa Kigali?',
          answer:
            'Ikigo cyacu giherereye mu Murenge wa Nyamirambo, Akarere ka Nyarugenge, Kigali. Mushobora no kuribona kuri Google Maps handitse "Centre scolaire Georges Defour".',
        },
        {
          question: 'Ni bande bayobora kandi bakaba ba nyiri ishuri?',
          answer:
            'Centre Scolaire Georges Defour ni ishuri Gatolika ry’Umuryango wa Xaveri mu Rwanda, rikaba riri muri Arikidiyosezi ya Kigali.',
        },
        {
          question: 'Ababyeyi bavugana bate n’ubuyobozi bw’ishuri?',
          answer:
            'Mushobora guhamagara cyangwa kwandika kuri WhatsApp +250 783 345 544 mu masaha y’akazi, cyangwa mukohereza ubutumwa binyuze ku ifishi iri hasi.',
        },
      ],
      assistanceTitle: 'Ukeneye Ubufasha Bwihuse?',
      assistancePrefix: 'Hamagara ubunyamabanga bw’ishuri kuri',
      assistanceMiddle: 'cyangwa utwandikire kuri WhatsApp.',
      whatsappBtn: 'Andika kuri WhatsApp',
      formTitle: 'Saba Gusura Ishuri cyangwa Kwandikisha',
      formSubtitle: 'Ohereza amakuru y’umuryango wanyu cyangwa uvugane natwe kuri WhatsApp.',
      recordedTitle: 'Ubusabe Bwakiriwe · Nomero',
      recordedBodyBefore: 'Murakoze,',
      recordedBodyMiddle: 'Ubusabe bwanyu kuri',
      recordedPhoneLabel: 'Telefoni:',
      recordedConfirmBefore: 'Kugira ngo wemeze gahunda vuba, hamagara',
      recordedConfirmAfter: 'cyangwa utwandikire kuri WhatsApp.',
      continueWhatsapp: 'Komeza kuri WhatsApp',
      submitAnother: 'Ohereza Ubundi Busabe',
      labelFullName: 'Amazina Yose *',
      placeholderFullName: 'Urugero: Jean Claude Habimana',
      labelPhone: 'Nimero ya Telefoni *',
      labelInterest: 'Icyo Wifuza *',
      interestOptions: [
        'Ikiburamwaka (N1–N3)',
        'Amashuri Abanza (P1–P6)',
        'Gusura Ikigo',
      ],
      labelAgeGrade: 'Imyaka / Umwaka',
      placeholderAgeGrade: 'Urugero: Imyaka 4 / P2',
      labelEmail: 'Imeri (Email)',
      labelMessage: 'Ubutumwa cyangwa Umunsi Wifuza Gusura',
      placeholderMessage:
        'Tubwire umwaka umwana agezemo cyangwa igihe wifuza gusura ikigo cyacu i Nyamirambo...',
      submitBtn: 'Ohereza Ubutumwa',
      officeLineLabel: 'Telefoni y’ibiro:',
      errName: 'Nyamuneka andika amazina yawe yose.',
      errPhone: 'Nyamuneka andika nimero ya telefoni ikwiye (urugero: +250 783 345 544).',
      errEmail: 'Nyamuneka andika imeri ikwiye cyangwa uyireke irimo ubusa.',
    },
    careers: {
      kicker: 'Imirimo kuri CSGD · Umuryango wa Xaveri mu Rwanda',
      heading: 'Ngwino Dufatanye',
      intro:
        'Abarimu n’abakozi ba Gikristu babifitiye ubushobozi barahamagarirwa gusaba akazi muri Centre Scolaire Georges Defour i Nyamirambo, Kigali.',
      differenceBtn: 'Menya Umwihariko wa CSGD',
      hiringTitle: 'Inzira yo Gutanga Akazi',
      hiringSteps: [
        {
          step: '01.',
          title: 'Tanga Ubusabe',
          description:
            'Hitamo umwanya ufunguye hasi utange amakuru yawe, cyangwa uvugane n’ibiro by’ishuri kuri WhatsApp +250 783 345 544.',
        },
        {
          step: '02.',
          title: 'Isuzuma ry’Impapuro n’Ikiganiro',
          description:
            'Abatoranyijwe bagirana ikiganiro n’Ubuyobozi bwa CSGD hamwe n’Umuryango wa Xaveri i Nyamirambo ku myigishirize n’uburere.',
        },
        {
          step: '03.',
          title: 'Kwimenyereza mu Ishuri',
          description:
            'Abasaba kwigisha batanga isomo ry’icyitegererezo mbere yo guhabwa inshingano mu mashuri ya Arikidiyosezi ya Kigali.',
        },
      ],
      openingsTitle: 'Imyanya y’Akazi Iriho',
      reportsToLabel: 'Akurikiranwa na:',
      qualificationsLabel: 'Ibisabwa ku Bumenyi:',
      characteristicsLabel: 'Imyitwarire Yifuzwa:',
      responsibilitiesLabel: 'Inshingano z’Umwanya:',
      applyBtn: 'Kanda Usabe Akazi',
      openings: [
        {
          id: 'maternelle-teacher',
          title: 'Umwarimu w’Ikiburamwaka (Maternelle)',
          department: 'Icyiciro cy’Incuke (N1–N3)',
          employmentType: 'Akazi Kahoraho',
          reportsTo: 'Umuyobozi w’Ikiburamwaka & Ubuyobozi bw’Ishuri',
          qualifications: [
            'Impamyabumenyi mu burezi bw’incuke (TTC / ECE)',
            'Kumenya neza Ikinyarwanda hamwe n’Igifaransa n’Icyongereza',
            'Urukundo n’ubwitonzi mu kuyobora abana b’imyaka 3 kugeza kuri 5',
          ],
          characteristics: [
            'Atanga urugero rw’indangagaciro za kimuntu na Gikristu, kubaha n’ikinyabupfura',
            'Akorana neza n’abandi barimu n’ababyeyi',
            'Atuma ishuri rihora rishimishije kandi rifite umutekano',
          ],
          responsibilities: [
            'Kuyobora amasomo y’intangiriro mu gusoma, kubara, inkuru n’imikino yigisha',
            'Gukurikirana imikurire ya buri mwana no kuyigeza ku babyeyi',
            'Kugira uruhare mu masengesho ya mu gitondo n’ibirori by’ishuri',
          ],
        },
        {
          id: 'primary-teacher',
          title: 'Umwarimu w’Amashuri Abanza (P1–P6)',
          department: 'Amashuri Abanza',
          employmentType: 'Akazi Kahoraho',
          reportsTo: 'Ubuyobozi bw’Ishuri & Ushinzwe Amasomo',
          qualifications: [
            'Impamyabumenyi ya TTC A2 cyangwa Kaminuza mu Burezi bw’Amashuri Abanza',
            'Ubumenyi buhamye mu nteganyanyigisho ishingiye ku bushobozi',
            'Ubushobozi bwo kwigisha mu Cyongereza no mu Gifaransa',
          ],
          characteristics: [
            'Yiyemeje kurerera abanyeshuri mu bwenge, imico myiza n’imibanire',
            'Agira gahunda mu gutegura amasomo n’ikinyabupfura',
            'Akorera mu bufatanye na bagenzi be n’umuryango wa Xaveri',
          ],
          responsibilities: [
            'Kwigisha buri munsi amasomo y’ingenzi mu mashuri abanza',
            'Gutegura neza abanyeshuri ba P6 ku bizamini bya Leta',
            'Gutoza abana inshingano, kubaha no gufashanya',
          ],
        },
        {
          id: 'bilingual-teacher',
          title: 'Umwarimu w’Igifaransa n’Icyongereza',
          department: 'Indimi mu Mashuri Abanza',
          employmentType: 'Akazi Kahoraho',
          reportsTo: 'Ushinzwe Amasomo',
          qualifications: [
            'Impamyabumenyi mu Burezi cyangwa Indimi (Igifaransa n’Icyongereza)',
            'Uburambe bw’imyaka nibura 2 mu kwigisha indimi mu mashuri abanza',
          ],
          characteristics: [
            'Akunda gusoma, kwandika neza no gutoza abana kuvuga badategwa',
            'Atera abanyeshuri akanyabugabo mu kuvugira mu ruhame',
          ],
          responsibilities: [
            'Kwigisha gusoma, kumva no kwandika mu myaka ya P1–P6',
            'Gushyigikira korali, ibiganiro mpaka n’imyidagaduro y’ishuri',
          ],
        },
      ],
      formTitle: 'Ohereza Ubusabe bw’Akazi',
      formSubtitle: 'Saba umwanya ufunguye cyangwa ugeze umwirondoro wawe ku buyobozi bwa CSGD.',
      recordedTitle: 'Ubusabe Bwakiriwe ·',
      recordedBodyBefore: 'Murakoze,',
      recordedBodyMiddle: 'Ubusabe bwanyu ku mwanya wa',
      recordedNote:
        'Mushobora no kohereza CV yanyu kuri WhatsApp cyangwa mukayigeza ku biro i Nyamirambo.',
      sendCvWhatsapp: 'Ohereza CV kuri WhatsApp',
      applyAnotherBtn: 'Saba Undi Mwanya',
      labelPosition: 'Umwanya Wifuza *',
      generalOption: 'Umwarimu / Umukozi Rusange',
      labelFullName: 'Amazina Yose *',
      labelPhone: 'Nimero ya Telefoni *',
      labelEmail: 'Imeri (Email)',
      labelQualifications: 'Impamyabumenyi n’Uburambe',
      placeholderQualifications:
        'Sobanura muri make impamyabumenyi yawe, indimi uzi n’imyaka umaze wigisha...',
      submitBtn: 'Ohereza Ubusabe',
      whatsappHrBtn: 'WhatsApp Ubuyobozi',
      errName: 'Nyamuneka andika amazina yawe yose.',
      errPhone: 'Nyamuneka andika nimero ya telefoni ikwiye.',
      errEmail: 'Nyamuneka andika imeri ikwiye cyangwa uyireke irimo ubusa.',
    },
    contact: {
      kicker: 'Twandikire · Ikigo cya Nyamirambo',
      heading: 'Turi i Nyamirambo, Kigali',
      intro:
        'Centre Scolaire Georges Defour yakira ababyeyi, abakristu n’abashyitsi ku kigo cyacu mu Murenge wa Nyamirambo, Akarere ka Nyarugenge.',
      labelLocation: 'Aho Ikigo Giherereye',
      labelPhone: 'Telefoni y’Ishuri',
      labelGovernance: 'Ubuyobozi na Diyosezi',
      labelYoutube: 'YouTube Yemewe',
      mapsBtn: 'Fungura kuri Google Maps',
      whatsappBtn: 'Vugana natwe kuri WhatsApp',
      mapListingPrefix: 'Izina kuri Google Maps:',
    },
    footer: {
      contactPrompt: 'Twandikire kugira ngo ubone ibisobanuro birambuye',
      nurseryPrimaryTag: '(Ikiburamwaka & Ababanza)',
      officeHoursLabel: 'Amasaha y’Ibiro:',
      officeHoursValue: 'Kuwa Mbere - Kuwa Gatanu 7:30 - 16:30',
      whatsappBtn: 'WhatsApp',
      usefulLinksTitle: 'Imiyoboro y’Ingenzi:',
      linkWhoWeAre: 'Abo Turi Bo',
      linkInquire: 'Baza',
      linkScheduleTour: 'Sura Ishuri',
      linkApplyNow: 'Iyandikishe',
      linkCareers: 'Imirimo',
      missionTitle: 'Intego n’Umuryango Nyir’Ishuri',
      missionSummary:
        'Riteza imbere abanyeshuri mu bwenge, mu muco no mu mibanire, rishingiye ku ndangagaciro za kimuntu na Gikristu, ikinyabupfura, kubaha, inshingano n’ubufatanye.',
      governanceTag: 'Arikidiyosezi ya Kigali · Umuryango wa Xaveri mu Rwanda',
      copyrightSuffix: 'Uburenganzira bwose burarinzwe.',
      schoolTypeLine: 'Ishuri Gatolika ry’Ikiburamwaka n’Ababanza · Nyamirambo, Kigali',
    },
    floatingWhatsappLabel: 'WhatsApp',
    whatsappGreetingUrl:
      'https://wa.me/250783345544?text=Muraho%20Centre%20Scolaire%20Georges%20Defour%20(CSGD)%2C%20nifuza%20amakuru%20yo%20kwandikisha%20umwana.',
  },

  fr: {
    languageName: 'Français',
    nav: {
      whoWeAre: 'Qui sommes-nous',
      schools: 'Nos sections',
      maternelle: 'Maternelle',
      primary: 'Primaire (P1–P6)',
      xaveri: 'Formation Xaveri',
      newClassrooms: 'Nouvelles classes',
      admissions: 'Admissions',
      learnMoreSteps: 'Étapes d’inscription',
      admissionFaqs: 'Questions fréquentes',
      scheduleTour: 'Visiter l’école',
      careers: 'Carrières',
      contact: 'Contact',
      inquire: 'Renseignements',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
    },
    hero: {
      kicker: 'Archidiocèse de Kigali · Mouvement Xaveri au Rwanda · Nyamirambo, Kigali',
      title: 'Bienvenue au Centre Scolaire Georges Defour',
      inquireBtn: 'Renseignements',
      visitBtn: 'Visiter l’école',
      whatsappBtn: 'WhatsApp',
      readMoreBtn: 'En savoir plus',
      cards: [
        {
          id: 'maternelle',
          title: 'Maternelle',
          description:
            'Section maternelle (N1–N3) éveillant la curiosité, l’initiation bilingue et la joie d’apprendre pour les enfants de 3 à 5 ans.',
          targetSection: 'academics',
          tabId: 'maternelle',
        },
        {
          id: 'primary',
          title: 'Primaire',
          description:
            'Enseignement primaire solide (P1–P6) alliant programme national par compétences, discipline personnelle et accompagnement attentif.',
          targetSection: 'academics',
          tabId: 'primary',
        },
        {
          id: 'xaveri',
          title: 'Valeurs Xaveri',
          description:
            'Propriété du Mouvement Xaveri au Rwanda, formant chaque élève dans la foi chrétienne, le respect, la responsabilité et la solidarité.',
          targetSection: 'academics',
          tabId: 'xaveri',
        },
        {
          id: 'campus',
          title: 'Nouvelles classes',
          description:
            'Nouvelles salles de classe modernes récemment bénies à Nyamirambo pour un apprentissage sûr et lumineux.',
          targetSection: 'campus',
        },
      ],
    },
    whoWeAre: {
      kicker: 'Archidiocèse de Kigali · Mouvement Xaveri au Rwanda',
      heading: 'Former les Esprits et les Cœurs dans la Solidarité',
      introParagraph:
        'Le Centre Scolaire Georges Defour (CSGD) est une école catholique maternelle et primaire située dans le secteur de Nyamirambo, district de Nyarugenge, à Kigali. Fidèle à l’héritage éducatif du Père Georges Defour et propriété du Mouvement Xaveri au Rwanda, l’école accueille les élèves de la Maternelle à la 6e année primaire.',
      missionText:
        'Développe la formation intellectuelle, morale et sociale des élèves, avec des valeurs humaines et chrétiennes, la discipline, le respect, la responsabilité et la solidarité.',
      readMore: 'En savoir plus',
      youtubeBtn: 'YouTube (@csgdefour)',
      directionTitle: 'Direction de l’École',
      directionSubtitle: 'Mouvement Xaveri au Rwanda · CSGD',
      welcomeToggle: 'Cliquez pour lire le mot de bienvenue de la Direction',
      welcomeP1:
        'Bienvenue au Centre Scolaire Georges Defour (CSGD) à Nyamirambo, Kigali. En tant qu’école catholique maternelle et primaire de l’Archidiocèse de Kigali, nous avons à cœur d’accompagner les familles dans l’éducation intégrale de leurs enfants.',
      welcomeP2:
        'Inspirés par le charisme du Père Georges Defour et guidés par le Mouvement Xaveri au Rwanda, nos enseignants cultivent chaque jour la rigueur intellectuelle, l’intégrité morale, la foi chrétienne, la discipline, le respect et le sens des responsabilités.',
      welcomeP3:
        'Avec la bénédiction récente de nos nouvelles salles de classe, nous renforçons un cadre d’apprentissage accueillant où chaque élève grandit en excellence et en solidarité.',
      welcomeSignOffTitle: 'Avec gratitude et solidarité,',
      welcomeSignOffOrg: 'La Direction et les Enseignants du CSGD Nyamirambo',
      whyTitle: 'Pourquoi choisir le CSGD ?',
      whySubtitle:
        'Une éducation fondée sur la foi catholique, l’excellence scolaire et la solidarité Xaveri à Nyamirambo.',
      whyItems: [
        'École catholique maternelle et primaire au sein de l’Archidiocèse de Kigali',
        'Propriété et orientation du Mouvement Xaveri au Rwanda dans l’esprit du Père Georges Defour',
        'Formation intellectuelle, morale et sociale équilibrée de la Maternelle (N1) à la Primaire 6 (P6)',
        'Valeurs humaines et chrétiennes vécues au quotidien : discipline, respect, responsabilité et solidarité',
        'Nouvelles salles de classe construites et bénies à Nyamirambo, district de Nyarugenge',
        'Vie communautaire active partagée avec les familles sur place et sur YouTube (@csgdefour)',
      ],
    },
    academics: {
      kicker: 'Nos Sections · Maternelle & Primaire',
      heading: 'Des Programmes Adaptés à Chaque Âge',
      inquirePrefix: 'Renseignements :',
      tabs: [
        {
          id: 'maternelle',
          label: 'Maternelle',
          kicker: 'Petite Enfance · 3 à 5 ans',
          title: 'Un Éveil Joyeux au Langage, à la Curiosité et au Vivre-Ensemble',
          summary:
            'Notre section maternelle accueille les jeunes enfants dans un cadre chaleureux et structuré où la curiosité, la confiance sociale et les premiers apprentissages s’épanouissent par le jeu guidé, le chant et l’éveil sensoriel.',
          highlights: [
            {
              label: 'Éveil Multilingue',
              detail:
                'Initiation orale, contes et phonétique en kinyarwanda, français et anglais.',
            },
            {
              label: 'Logique & Arts',
              detail: 'Tri, comptage tactile, dessin, chant et motricité fine.',
            },
            {
              label: 'Socialisation Bienveillante',
              detail:
                'Apprendre à partager, écouter, saluer avec respect et prendre soin de la classe.',
            },
            {
              label: 'Rythme Sécurisant',
              detail:
                'Éducatrices attentives au bien-être affectif et physique de chaque enfant.',
            },
          ],
          scheduleNote: 'Niveaux Maternelle N1, N2 et N3 · Campus de Nyamirambo',
        },
        {
          id: 'primary',
          label: 'Primaire (P1–P6)',
          kicker: 'Enseignement Primaire · 1re à 6e année',
          title: 'Rigueur Académique et Formation du Caractère',
          summary:
            'De la 1re à la 6e année primaire, les élèves acquièrent des bases solides dans toutes les disciplines fondamentales tout en pratiquant la discipline, le respect et l’entraide propres au CSGD.',
          highlights: [
            {
              label: 'Programme par Compétences',
              detail:
                'Enseignement rigoureux en Mathématiques, Sciences, Études sociales et Langues.',
            },
            {
              label: 'Maîtrise des Langues',
              detail:
                'Lecture, rédaction et expression orale en français, anglais et kinyarwanda.',
            },
            {
              label: 'Préparation au P6 National',
              detail:
                'Évaluations régulières, révisions encadrées et suivi rapproché par les enseignants.',
            },
            {
              label: 'Salles Modernes',
              detail:
                'Nouvelles salles de classe lumineuses à Nyamirambo propices à la concentration.',
            },
          ],
          scheduleNote: 'Primaire 1 à Primaire 6 · Normes Nationales',
        },
        {
          id: 'xaveri',
          label: 'Xaveri & Parascolaire',
          kicker: 'Formation Intégrale · Mouvement Xaveri',
          title: 'Vivre l’Esprit du Père Georges Defour',
          summary:
            'Guidé par le Mouvement Xaveri au Rwanda, le CSGD prolonge la salle de classe par la liturgie, la chorale, le service, le sport et les célébrations scolaires.',
          highlights: [
            {
              label: 'Mouvement Xaveri',
              detail:
                'Rencontres hebdomadaires centrées sur la solidarité, le leadership et le respect mutuel.',
            },
            {
              label: 'Vie Spirituelle Catholique',
              detail:
                'Prières du matin, célébrations liturgiques et catéchèse en lien avec l’Archidiocèse de Kigali.',
            },
            {
              label: 'Arts, Chorale & Fêtes',
              detail:
                'Spectacles d’élèves, activités culturelles et fêtes partagées avec les parents.',
            },
            {
              label: 'Alliance Famille-École',
              detail:
                'Dialogue continu entre parents et enseignants pour accompagner chaque élève.',
            },
          ],
          scheduleNote: 'Clubs, Liturgie, Chorale et Rencontres Parents-Enseignants',
        },
      ],
    },
    campus: {
      kicker: 'Développement du Campus · Nyamirambo, Kigali',
      heading: 'De Nouvelles Salles de Classe Bénies pour nos Élèves',
      p1: 'Avec le soutien de l’Archidiocèse de Kigali, du Mouvement Xaveri au Rwanda et de notre communauté de parents, le Centre Scolaire Georges Defour a récemment célébré la bénédiction et l’inauguration de nouvelles salles de classe modernes.',
      p2: 'Spacieuses, lumineuses et pensées pour l’enseignement maternel et primaire, ces infrastructures renforcent notre engagement pour des conditions d’étude dignes dans le district de Nyarugenge.',
      playBtn: 'Voir la vidéo de bénédiction',
      watchYoutubeBtn: 'Voir sur YouTube',
      videoKicker: 'Vidéo Officielle · @csgdefour',
      videoCaption: 'Bénédiction et Inauguration des Nouvelles Classes au CSGD',
      videoLocationNote: 'Extension du Campus de Nyamirambo · Archidiocèse de Kigali',
      subscribeNote: 'S’abonner à @csgdefour',
    },
    admissions: {
      kicker: 'Admissions · Maternelle & Primaire',
      heading: 'Admissions et Visite du Campus',
      intro:
        'Notre visite guidée à pied s’adresse aux familles souhaitant découvrir nos salles de classe et rencontrer notre équipe. Les enfants sont les bienvenus.',
      steps: [
        {
          step: '01.',
          title: 'Visiter ou Contacter l’École',
          description:
            'Contactez notre secrétariat de Nyamirambo par téléphone ou WhatsApp au +250 783 345 544, ou remplissez le formulaire ci-dessous.',
        },
        {
          step: '02.',
          title: 'Préparer le Dossier',
          description:
            'Apportez l’acte de naissance, des photos d’identité récentes, le carnet de vaccination (Maternelle) et les bulletins précédents (Primaire).',
        },
        {
          step: '03.',
          title: 'Évaluation & Accueil',
          description:
            'Les élèves intégrant le primaire passent un test d’orientation bienveillant avant l’inscription définitive au CSGD.',
        },
      ],
      faqsHeading: 'Questions Fréquentes',
      faqs: [
        {
          question: 'Quels niveaux sont proposés au Centre Scolaire Georges Defour ?',
          answer:
            'Le CSGD accueille les élèves en Maternelle (N1, N2 et N3 pour les 3–5 ans) ainsi qu’en Primaire (de P1 à P6).',
        },
        {
          question: 'Où se situe l’école à Kigali ?',
          answer:
            'Notre campus se trouve dans le secteur de Nyamirambo, district de Nyarugenge, à Kigali. Vous pouvez nous localiser sur Google Maps sous le nom « Centre scolaire Georges Defour ».',
        },
        {
          question: 'Qui assure la tutelle de l’école ?',
          answer:
            'Le Centre Scolaire Georges Defour est une école catholique appartenant au Mouvement Xaveri au Rwanda, sous l’Archidiocèse de Kigali.',
        },
        {
          question: 'Comment contacter directement le bureau des admissions ?',
          answer:
            'Les parents peuvent appeler ou envoyer un message WhatsApp au +250 783 345 544 pendant les heures de bureau, ou soumettre une demande ci-dessous.',
        },
      ],
      assistanceTitle: 'Besoin d’une Réponse Rapide ?',
      assistancePrefix: 'Appelez directement notre secrétariat au',
      assistanceMiddle: 'ou écrivez-nous sur WhatsApp.',
      whatsappBtn: 'Écrire sur WhatsApp',
      formTitle: 'Planifier une Visite & Demande d’Admission',
      formSubtitle:
        'Transmettez vos coordonnées ci-dessous ou échangez avec nous sur WhatsApp.',
      recordedTitle: 'Demande Enregistrée · Référence',
      recordedBodyBefore: 'Merci,',
      recordedBodyMiddle: 'Votre demande concernant',
      recordedPhoneLabel: 'Téléphone :',
      recordedConfirmBefore: 'Pour confirmation immédiate, appelez le',
      recordedConfirmAfter: 'ou contactez-nous sur WhatsApp.',
      continueWhatsapp: 'Continuer sur WhatsApp',
      submitAnother: 'Envoyer une Autre Demande',
      labelFullName: 'Nom complet *',
      placeholderFullName: 'ex. Jean Claude Habimana',
      labelPhone: 'Numéro de téléphone *',
      labelInterest: 'Votre choix *',
      interestOptions: [
        'Maternelle (N1–N3)',
        'École Primaire (P1–P6)',
        'Visite du Campus',
      ],
      labelAgeGrade: 'Âge / Classe',
      placeholderAgeGrade: 'ex. 4 ans / P2',
      labelEmail: 'Adresse e-mail',
      labelMessage: 'Message ou date de visite souhaitée',
      placeholderMessage:
        'Indiquez le niveau actuel de votre enfant ou vos disponibilités pour visiter le campus de Nyamirambo...',
      submitBtn: 'Envoyer le Message',
      officeLineLabel: 'Ligne du bureau :',
      errName: 'Veuillez saisir votre nom complet.',
      errPhone: 'Veuillez saisir un numéro de téléphone valide (ex. +250 783 345 544).',
      errEmail: 'Veuillez saisir un e-mail valide ou laisser le champ vide.',
    },
    careers: {
      kicker: 'Carrières au CSGD · Mouvement Xaveri au Rwanda',
      heading: 'Rejoignez Notre Équipe',
      intro:
        'Les enseignants et membres du personnel qualifiés animés par les valeurs catholiques sont invités à postuler au Centre Scolaire Georges Defour à Nyamirambo, Kigali.',
      differenceBtn: 'Découvrir l’Identité du CSGD',
      hiringTitle: 'Processus de Recrutement',
      hiringSteps: [
        {
          step: '01.',
          title: 'Dépôt de Candidature',
          description:
            'Sélectionnez un poste ci-dessous et envoyez votre profil, ou contactez le secrétariat par WhatsApp au +250 783 345 544.',
        },
        {
          step: '02.',
          title: 'Étude du Dossier & Entretien',
          description:
            'Les candidats présélectionnés rencontrent la Direction du CSGD et le Mouvement Xaveri à Nyamirambo autour de la pédagogie et des valeurs chrétiennes.',
        },
        {
          step: '03.',
          title: 'Mise en Situation en Classe',
          description:
            'Les candidats enseignants présentent une courte leçon pratique avant la confirmation au sein du réseau scolaire de l’Archidiocèse de Kigali.',
        },
      ],
      openingsTitle: 'Postes Ouverts',
      reportsToLabel: 'Supérieur hiérarchique :',
      qualificationsLabel: 'Qualifications requises :',
      characteristicsLabel: 'Qualités professionnelles :',
      responsibilitiesLabel: 'Responsabilités principales :',
      applyBtn: 'Postuler maintenant',
      openings: [
        {
          id: 'maternelle-teacher',
          title: 'Éducateur / Éducatrice en Maternelle',
          department: 'Section Maternelle (N1–N3)',
          employmentType: 'Temps plein',
          reportsTo: 'Responsable Maternelle & Direction de l’École',
          qualifications: [
            'Diplôme ou certificat en éducation préscolaire (TTC / ECE)',
            'Maîtrise du kinyarwanda et bonne pratique du français et de l’anglais',
            'Patience et bienveillance reconnues auprès des enfants de 3 à 5 ans',
          ],
          characteristics: [
            'Incarne les valeurs humaines et chrétiennes, le respect et la discipline',
            'Collabore étroitement avec les collègues et les parents',
            'Crée un environnement de classe joyeux, structuré et sûr',
          ],
          responsibilities: [
            'Animer les activités quotidiennes d’éveil, langage, calcul et jeux éducatifs',
            'Suivre le développement de chaque enfant et informer les familles',
            'Participer aux prières du matin et aux événements scolaires',
          ],
        },
        {
          id: 'primary-teacher',
          title: 'Enseignant(e) au Primaire (P1–P6)',
          department: 'Section Primaire',
          employmentType: 'Temps plein',
          reportsTo: 'Direction de l’École & Préfet des Études',
          qualifications: [
            'Certificat TTC A2 ou Licence en Sciences de l’Éducation (Primaire)',
            'Bonne maîtrise du programme rwandais basé sur les compétences',
            'Aptitude à enseigner en français et en anglais',
          ],
          characteristics: [
            'Engagé(e) pour la formation intellectuelle, morale et sociale des élèves',
            'Rigoureux(se) dans la préparation des cours et la tenue de classe',
            'Esprit de solidarité avec l’équipe enseignante et le Mouvement Xaveri',
          ],
          responsibilities: [
            'Dispenser les cours quotidiens dans les matières principales du primaire',
            'Préparer efficacement les élèves de P6 aux examens nationaux',
            'Accompagner les élèves dans la responsabilité et le respect mutuel',
          ],
        },
        {
          id: 'bilingual-teacher',
          title: 'Enseignant(e) de Français et d’Anglais',
          department: 'Langues au Primaire',
          employmentType: 'Temps plein',
          reportsTo: 'Préfet des Études',
          qualifications: [
            'Diplôme ou Licence en Éducation / Langues (Français & Anglais)',
            'Au moins 2 ans d’expérience souhaitée au niveau primaire',
          ],
          characteristics: [
            'Passionné(e) par la lecture, l’expression orale et la rédaction',
            'Encourageant(e) pour développer l’aisance orale des élèves',
          ],
          responsibilities: [
            'Enseigner la lecture, la compréhension et la rédaction de P1 à P6',
            'Appuyer la chorale, les débats et les présentations culturelles',
          ],
        },
      ],
      formTitle: 'Déposer Votre Candidature',
      formSubtitle:
        'Postulez à une offre ouverte ou transmettez votre profil à la Direction du CSGD.',
      recordedTitle: 'Candidature Enregistrée ·',
      recordedBodyBefore: 'Merci,',
      recordedBodyMiddle: 'Votre candidature pour le poste de',
      recordedNote:
        'Vous pouvez également envoyer votre CV par WhatsApp ou déposer un dossier papier à Nyamirambo.',
      sendCvWhatsapp: 'Envoyer le CV sur WhatsApp',
      applyAnotherBtn: 'Postuler à un Autre Poste',
      labelPosition: 'Poste souhaité *',
      generalOption: 'Candidature spontanée (Enseignant / Personnel)',
      labelFullName: 'Nom complet *',
      labelPhone: 'Numéro de téléphone *',
      labelEmail: 'Adresse e-mail',
      labelQualifications: 'Diplômes et expérience',
      placeholderQualifications:
        'Indiquez brièvement votre diplôme d’enseignement, les langues maîtrisées et vos années d’expérience...',
      submitBtn: 'Envoyer la Candidature',
      whatsappHrBtn: 'WhatsApp RH',
      errName: 'Veuillez saisir votre nom complet.',
      errPhone: 'Veuillez saisir un numéro de téléphone valide.',
      errEmail: 'Veuillez saisir un e-mail valide ou laisser le champ vide.',
    },
    contact: {
      kicker: 'Contact · Campus de Nyamirambo',
      heading: 'Nous Trouver à Nyamirambo, Kigali',
      intro:
        'Le Centre Scolaire Georges Defour accueille les parents, paroissiens et visiteurs sur son campus dans le secteur de Nyamirambo, district de Nyarugenge.',
      labelLocation: 'Adresse du Campus',
      labelPhone: 'Téléphone de l’École',
      labelGovernance: 'Tutelle & Diocèse',
      labelYoutube: 'Chaîne YouTube Officielle',
      mapsBtn: 'Ouvrir dans Google Maps',
      whatsappBtn: 'Discuter sur WhatsApp',
      mapListingPrefix: 'Fiche Google Maps :',
    },
    footer: {
      contactPrompt: 'Contactez l’école pour plus d’informations',
      nurseryPrimaryTag: '(Maternelle & Primaire)',
      officeHoursLabel: 'Horaires du bureau :',
      officeHoursValue: 'Lun - Ven 7h30 - 16h30',
      whatsappBtn: 'WhatsApp',
      usefulLinksTitle: 'Liens utiles :',
      linkWhoWeAre: 'Qui sommes-nous',
      linkInquire: 'Renseignements',
      linkScheduleTour: 'Visiter l’école',
      linkApplyNow: 'S’inscrire',
      linkCareers: 'Carrières',
      missionTitle: 'Mission & Tutelle',
      missionSummary:
        'Développe la formation intellectuelle, morale et sociale des élèves, avec des valeurs humaines et chrétiennes, la discipline, le respect, la responsabilité et la solidarité.',
      governanceTag: 'Archidiocèse de Kigali · Mouvement Xaveri au Rwanda',
      copyrightSuffix: 'Tous droits réservés.',
      schoolTypeLine: 'École Catholique Maternelle & Primaire · Nyamirambo, Kigali',
    },
    floatingWhatsappLabel: 'WhatsApp',
    whatsappGreetingUrl:
      'https://wa.me/250783345544?text=Bonjour%20Centre%20Scolaire%20Georges%20Defour%20(CSGD)%2C%20je%20souhaite%20obtenir%20des%20informations%20sur%20les%20inscriptions.',
  },
};

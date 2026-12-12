export const SCHOOL_INFO = {
  name: 'Centre Scolaire Georges Defour',
  shortName: 'CSGD',
  type: 'Catholic School · Nursery (Maternelle) & Primary',
  diocese: 'Archdiocese of Kigali',
  owner: 'Xaveri Movement in Rwanda',
  location: 'Nyamirambo Sector, Nyarugenge District, Kigali, Rwanda',
  officeHours: 'Mon - Fri 7:30 a.m. - 4:30 p.m.',
  phoneDisplay: '+250 783 345 544',
  phoneHref: 'tel:+250783345544',
  whatsappHref:
    'https://wa.me/250783345544?text=Hello%20Centre%20Scolaire%20Georges%20Defour%20(CSGD)%2C%20I%20would%20like%20to%20inquire%20about%20admissions.',
  mission:
    "Develops pupils' intellectual, moral and social formation, with human and Christian values, discipline, respect, responsibility and solidarity.",
  youtubeChannelUrl: 'https://www.youtube.com/channel/UCGngZiRGIU5ccoG0XQHFlnw',
  youtubeHandle: '@csgdefour',
  blessingVideoId: 'qaIRz26xgzE',
  blessingVideoUrl: 'https://www.youtube.com/watch?v=qaIRz26xgzE',
  googleMapsListingName: 'Centre scolaire Georges Defour, Nyamirambo, Kigali',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Centre+scolaire+Georges+Defour+Nyamirambo+Kigali',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Centre+scolaire+Georges+Defour+Nyamirambo+Kigali&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const IMAGES = {
  heroCampus: '/src/assets/images/hero_csgd_campus_1797059671961.jpg',
  maternelle: '/src/assets/images/csgd_maternelle_learning_1797059672650.jpg',
  primaryClassroom: '/src/assets/images/csgd_primary_classroom_1797059672099.jpg',
  newClassrooms: '/src/assets/images/csgd_new_classrooms_1797059672902.jpg',
  communityXaveri: '/src/assets/images/csgd_community_xaveri_1797059672790.jpg',
};

export interface OverlappingCardItem {
  id: 'maternelle' | 'primary' | 'xaveri' | 'campus';
  title: string;
  description: string;
  targetSection: 'academics' | 'campus';
  tabId?: 'maternelle' | 'primary' | 'xaveri';
}

export const OVERLAPPING_CARDS: OverlappingCardItem[] = [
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
];

export const WHY_CHOOSE_CSGD = [
  'Catholic nursery (maternelle) and primary school within the Archdiocese of Kigali',
  'Owned and guided by the Xaveri Movement in Rwanda in the legacy of Father Georges Defour',
  'Balanced intellectual, moral, and social formation for every pupil from N1 through P6',
  'Rooted in human and Christian values: discipline, respect, responsibility, and solidarity',
  'Newly built and blessed classroom facilities located in Nyamirambo, Nyarugenge District',
  'Active school community shared with families on campus and online via @csgdefour',
];

export interface DivisionTab {
  id: 'maternelle' | 'primary' | 'xaveri';
  label: string;
  kicker: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: { label: string; detail: string }[];
  scheduleNote: string;
}

export const DIVISION_TABS: DivisionTab[] = [
  {
    id: 'maternelle',
    label: 'Maternelle (Nursery)',
    kicker: 'Early Childhood · Ages 3 to 5',
    title: 'Joyful Foundations in Wonder, Language, and Care',
    summary:
      'Our Maternelle section welcomes young children into a warm, structured environment where curiosity, social confidence, and early literacy blossom through guided play, song, and tactile discovery.',
    image: IMAGES.maternelle,
    imageAlt:
      'Young Rwandan nursery children working with wooden blocks and storybooks alongside a smiling teacher at CSGD',
    highlights: [
      {
        label: 'Bilingual Readiness',
        detail: 'Early speaking, storytelling, and phonics across Kinyarwanda, French, and English.',
      },
      {
        label: 'Tactile Numeracy & Art',
        detail: 'Sorting, counting blocks, drawing, singing, and fine-motor development.',
      },
      {
        label: 'Gentle Socialization',
        detail: 'Learning to share, listen, greet respectfully, and care for shared classroom spaces.',
      },
      {
        label: 'Safe Daily Rhythm',
        detail: 'Dedicated nursery educators attentive to each child’s emotional and physical wellbeing.',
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
    image: IMAGES.primaryClassroom,
    imageAlt:
      'Rwandan primary school pupils raising their hands attentively inside a bright sunlit CSGD classroom',
    highlights: [
      {
        label: 'Core Competency Curriculum',
        detail: 'Strong instruction in Mathematics, Sciences, Social Studies, and Languages.',
      },
      {
        label: 'Language Fluency',
        detail: 'Structured writing, reading comprehension, and public speaking in English, French, and Kinyarwanda.',
      },
      {
        label: 'P6 National Readiness',
        detail: 'Consistent formative assessment, guided revision, and close teacher mentorship.',
      },
      {
        label: 'Modern Classrooms',
        detail: 'Newly blessed, well-lit classrooms in Nyamirambo designed for focused learning.',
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
    image: IMAGES.communityXaveri,
    imageAlt:
      'CSGD students and educators gathered outdoors in solidarity for a joyful school assembly in Kigali',
    highlights: [
      {
        label: 'Xaveri Youth Formation',
        detail: 'Weekly values-based circles emphasizing solidarity, leadership, and mutual respect.',
      },
      {
        label: 'Catholic Spiritual Life',
        detail: 'Morning prayer, liturgical celebrations, and catechesis in communion with the Archdiocese of Kigali.',
      },
      {
        label: 'Arts, Choir & Celebration',
        detail: 'Student performances, cultural events, and seasonal celebrations shared with families.',
      },
      {
        label: 'Family Partnership',
        detail: 'Open communication between parents and teachers to support every child’s growth.',
      },
    ],
    scheduleNote: 'Clubs, Liturgical Life, Choir & Parent-Teacher Assemblies',
  },
];

export const ADMISSIONS_STEPS = [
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
];

export const ADMISSIONS_FAQS = [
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
];

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  reportsTo: string;
  qualifications: string[];
  characteristics: string[];
  responsibilities: string[];
}

export const HIRING_PROCESS_STEPS = [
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
];

export const CAREER_OPENINGS: CareerOpening[] = [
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
];


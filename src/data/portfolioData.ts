export type ExperienceFilter = 'all' | 'tex' | 'shopup' | 'genex';

export type GalleryCategory = 'all' | 'events' | 'awards' | 'training' | 'csr' | 'moments';

export interface ExperienceItem {
  id: string;
  orgKey: Exclude<ExperienceFilter, 'all'>;
  organisation: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  responsibilities: string[];
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  iconName: 'briefcase' | 'users' | 'calendar' | 'globe' | 'trending' | 'message' | 'analytics';
  wide?: boolean;
}

export interface CaseStudyItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  wide?: boolean;
  bullets: string[];
  outcome: string;
  year: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  description: string;
  kind: 'Premier Award' | 'Certificate of Appreciation';
  issuer: string;
  premier?: boolean;
  iconName?: 'award' | 'medal';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface TrainingItem {
  id: string;
  year: string;
  kind: 'Formal Certification' | 'Workshop Participation';
  title: string;
  issuer?: string;
  description: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const PORTFOLIO_IMAGES = {
  portrait: '/assets/images/farhana-afrin-lija-portrait.png',
  eventSalesMeeting: '/assets/images/event_sales_meeting_1797221118136.jpg',
  commercialConference: '/assets/images/commercial_conference_1797221119177.jpg',
  csrTreePlantation: '/assets/images/csr_tree_plantation_1797221119504.jpg',
  awardCeremonyTrophy: '/assets/images/award_ceremony_trophy_1797221120517.jpg',
  corporateWorkshopAi: '/assets/images/corporate_workshop_ai_1797221120427.jpg',
  executiveOfficeDesk: '/assets/images/executive_office_desk_1797221120765.jpg',
} as const;

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Me' },
  { href: '#experience', label: 'Experience' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects & Events' },
  { href: '#education', label: 'Education' },
  { href: '#awards', label: 'Awards' },
  { href: '#training', label: 'Certifications' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;

export const HERO_HIGHLIGHTS = [
  {
    id: 'exp',
    title: '7 Years of Professional Experience',
    subtitle: 'Corporate operations & leadership support',
    iconName: 'clock' as const,
  },
  {
    id: 'ceo',
    title: 'Director & CEO Support',
    subtitle: 'Executive calendar, travel & governance',
    iconName: 'shield' as const,
  },
  {
    id: 'proj',
    title: 'Cross-Functional Project Coordination',
    subtitle: 'Strategic programmes & corporate events',
    iconName: 'hub' as const,
  },
  {
    id: 'award',
    title: 'Award-Winning Professional',
    subtitle: 'HERO Recognition & Best Employee Award',
    iconName: 'award' as const,
  },
];

export const EXPERIENCE_FILTERS: { key: ExperienceFilter; label: string }[] = [
  { key: 'all', label: 'All Roles' },
  { key: 'tex', label: 'Tex Fasteners' },
  { key: 'shopup', label: 'REDX / ShopUp' },
  { key: 'genex', label: 'Genex Infosys' },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'tex-asst-mgr',
    orgKey: 'tex',
    organisation: 'Tex Zippers (BD) Limited – Tex Fasteners',
    role: 'Assistant Manager – Executive Office, HR & Administration, and Project Coordination',
    period: 'November 2023 – Present',
    isCurrent: true,
    responsibilities: [
      'Provide executive support to the Director and CEO.',
      'Manage executive calendars, meetings, business travel and external communications.',
      'Coordinate corporate projects and strategic programmes from planning to execution.',
      'Organise annual sales meetings and corporate events.',
      'Coordinate cross-functional teams and departmental stakeholders.',
      'Plan CSR and employee engagement initiatives.',
      'Support expatriate employees and their families with visas, work permits and documentation.',
      'Prepare management information system reports and Excel dashboards.',
      'Manage recruitment, onboarding, induction and confidential HR documentation.',
      'Coordinate KPI setting, performance reviews, grievance handling and employee training.',
      'Support organisational policy compliance.',
    ],
  },
  {
    id: 'shopup-escalation',
    orgKey: 'shopup',
    organisation: 'REDX Logistics Limited – ShopUp',
    role: 'Critical Escalation Expert (Operations)',
    period: 'September 2022 – October 2023',
    responsibilities: [
      'Managed critical customer escalations.',
      'Coordinated resolutions with product and support teams.',
      'Developed and delivered employee training programmes.',
      'Supported frontline teams and documented operational learnings.',
    ],
  },
  {
    id: 'shopup-analyst',
    orgKey: 'shopup',
    organisation: 'REDX Logistics Limited – ShopUp',
    role: 'Operations Excellence Analyst',
    period: 'February 2022 – August 2022',
    responsibilities: [
      'Analysed operational data to identify efficiency improvements.',
      'Identified cost-reduction and automation opportunities.',
      'Managed process-improvement projects.',
      'Collaborated with operations managers and cross-functional teams.',
    ],
  },
  {
    id: 'shopup-resolution',
    orgKey: 'shopup',
    organisation: 'REDX Logistics Limited – ShopUp',
    role: 'Issue Resolution Officer',
    period: 'May 2021 – January 2022',
    responsibilities: [
      'Investigated complex customer and merchant complaints.',
      'Coordinated resolutions across relevant departments.',
      'Managed customer communication through multiple channels.',
    ],
  },
  {
    id: 'shopup-cx',
    orgKey: 'shopup',
    organisation: 'Shopfront Limited – ShopUp',
    role: 'Customer Experience Associate',
    period: 'March 2020 – May 2021',
    responsibilities: [
      'Provided inbound and outbound customer support.',
      'Supported multiple business platforms and service categories.',
      'Developed customer relationship management and problem-solving skills.',
    ],
  },
  {
    id: 'genex-cso',
    orgKey: 'genex',
    organisation: 'Genex Infosys Limited',
    role: 'Customer Service Officer',
    period: 'May 2019 – March 2020',
    responsibilities: [
      'Supported Grameenphone corporate customers.',
      'Provided product and service guidance.',
      'Resolved customer concerns and technical issues.',
    ],
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'exec-office',
    title: 'Executive Office Management',
    description:
      'Executive calendar management, senior leadership support, business travel, meeting coordination and stakeholder communication.',
    iconName: 'briefcase',
  },
  {
    id: 'hr-admin',
    title: 'Human Resources & Administration',
    description:
      'Recruitment, onboarding, employee engagement, HR documentation, performance management and grievance handling.',
    iconName: 'users',
  },
  {
    id: 'proj-event',
    title: 'Project & Event Coordination',
    description:
      'Corporate event planning, project execution, cross-functional collaboration and programme coordination.',
    iconName: 'calendar',
  },
  {
    id: 'intl-workforce',
    title: 'International Workforce Administration',
    description:
      'Expatriate employee support, visa processing, work permit documentation and cross-cultural communication.',
    iconName: 'globe',
  },
  {
    id: 'ops-excellence',
    title: 'Operational Excellence',
    description:
      'Process improvement, data analysis, operational efficiency, escalation management and automation opportunities.',
    iconName: 'trending',
  },
  {
    id: 'corp-comm',
    title: 'Corporate Communication',
    description:
      'Stakeholder management, negotiation, conflict resolution, emotional intelligence and professional communication.',
    iconName: 'message',
  },
  {
    id: 'digital-analytical',
    title: 'Digital & Analytical Skills',
    description:
      'Microsoft Excel, Word, PowerPoint, Metabase, SAP, Odoo, MIS reporting, data visualisation and AI fundamentals.',
    iconName: 'analytics',
    wide: true,
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'asm2026',
    category: 'Flagship Corporate Event',
    title: 'Annual Sales Meeting 2026–2027',
    summary:
      'Corporate event planning, stakeholder coordination, and full programme execution. Received HERO Recognition.',
    image: PORTFOLIO_IMAGES.eventSalesMeeting,
    imageAlt: 'Executives gathered at the Annual Sales Meeting corporate conference hall',
    year: '2026–2027',
    outcome: 'Received HERO Recognition for outstanding performance and successful event coordination',
    bullets: [
      'Corporate event planning and end-to-end execution across leadership and sales divisions',
      'Stakeholder and cross-departmental alignment for agenda and presentations',
      'Event logistics, venue management, and executive programme coordination',
      'Received HERO Recognition for outstanding performance and successful event coordination',
    ],
  },
  {
    id: 'salesh2',
    category: 'Commercial Programme',
    title: 'Sales Meet H2 – FY 2026–2027',
    summary:
      'End-to-end event coordination from planning to execution. Received Certificate of Appreciation.',
    image: PORTFOLIO_IMAGES.commercialConference,
    imageAlt: 'Commercial leadership team reviewing strategic roadmap in executive boardroom',
    year: 'FY 2026–2027',
    outcome: 'Received Certificate of Appreciation for seamless programme delivery',
    bullets: [
      'End-to-end event coordination from initial scheduling through live programme delivery',
      'Cross-functional alignment with commercial leadership and regional sales representatives',
      'Prepared presentation materials, executive briefs, and post-meeting summaries',
      'Received Certificate of Appreciation for organising and coordinating the event',
    ],
  },
  {
    id: 'csr',
    category: 'Sustainability & CSR',
    title: 'Corporate CSR & Tree Plantation Programmes – 2024 and 2026',
    summary:
      'Environmental sustainability initiatives and community engagement, including Adamjee Power House School in 2024.',
    image: PORTFOLIO_IMAGES.csrTreePlantation,
    imageAlt: 'Corporate volunteers and school students planting saplings in a green school courtyard',
    year: '2024 & 2026',
    outcome: 'Received Certificates of Appreciation for environmental sustainability & CSR leadership',
    bullets: [
      'Designed and coordinated environmental sustainability and tree plantation initiatives',
      'Led employee volunteer participation and local community school engagement',
      'Coordinated the programme at Adamjee Power House School in 2024 and follow-up 2026 drive',
      'Recognised with Certificates of Appreciation for corporate social responsibility contributions',
    ],
  },
  {
    id: 'staff2023',
    category: 'Internal Engagement',
    title: 'Annual Staff Meet 2023',
    summary:
      'Corporate event organisation and internal stakeholder coordination. Received Certificate of Appreciation.',
    year: '2023',
    outcome: 'Received Certificate of Appreciation for internal stakeholder coordination',
    bullets: [
      'Organised company-wide staff engagement programme and recognition segments',
      'Coordinated internal stakeholder schedules, communications, and event operations',
      'Received Certificate of Appreciation for contributing to the successful organisation',
    ],
  },
  {
    id: 'execoffice',
    category: 'Executive Operations',
    title: 'Executive Office & Leadership Support',
    summary:
      'Ongoing senior management coordination, executive travel and meeting management, management reporting, and cross-functional communication supporting the Director and CEO.',
    year: 'Ongoing',
    wide: true,
    outcome: 'Sustained governance, MIS reporting, and international workforce compliance',
    bullets: [
      'Direct executive support to the Director and CEO covering calendar, travel, and correspondence',
      'Management information system (MIS) reporting and executive Excel dashboards',
      'Expatriate employee visa, work permit, and family documentation administration',
      'Cross-functional alignment across HR, administration, and operational departments',
    ],
  },
];

export const AWARDS_ITEMS: AwardItem[] = [
  {
    id: 'hero-2026',
    year: '2026',
    title: 'HERO Recognition',
    description:
      'Recognised for outstanding performance, leadership and the successful coordination and execution of the Annual Sales Meeting.',
    kind: 'Premier Award',
    issuer: 'Tex Zippers (BD) Limited – Tex Fasteners',
    premier: true,
    iconName: 'award',
  },
  {
    id: 'best-emp-2024',
    year: '2024',
    title: 'Best Employee Award',
    description:
      'Awarded by Tex Zippers (BD) Limited for outstanding performance and professional contributions.',
    kind: 'Premier Award',
    issuer: 'Tex Zippers (BD) Limited – Tex Fasteners',
    premier: true,
    iconName: 'medal',
  },
  {
    id: 'cert-sales-h2',
    year: '2026',
    title: 'Certificate of Appreciation, Sales Meet H2 (FY 2026–27)',
    description: 'Recognised for organising and coordinating the event from planning to execution.',
    kind: 'Certificate of Appreciation',
    issuer: 'Tex Zippers (BD) Limited',
  },
  {
    id: 'cert-csr-tree',
    year: '2024 & 2026',
    title: 'Certificates of Appreciation, Tree Plantation Programmes',
    description:
      'Recognised for contributions to environmental sustainability and corporate social responsibility.',
    kind: 'Certificate of Appreciation',
    issuer: 'Tex Zippers (BD) Limited',
  },
  {
    id: 'cert-staff-2023',
    year: '2023',
    title: 'Certificate of Appreciation, Annual Staff Meet',
    description: 'Recognised for contributing to the successful organisation of the corporate event.',
    kind: 'Certificate of Appreciation',
    issuer: 'Tex Zippers (BD) Limited',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'ma-bangla',
    degree: 'Master of Arts (MA) in Bangla',
    institution: 'Bhawal Badre Alam Government College',
    period: '2019–2020',
  },
  {
    id: 'ba-bangla',
    degree: 'Bachelor of Arts (Honours) in Bangla',
    institution: 'Bhawal Badre Alam Government College',
    period: '2014–2018',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate – Humanities',
    institution: 'Vasha Shaheed Abdur Jabber Ansar VDP School & College',
    period: '2014',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate – Business Studies',
    institution: 'M.E.H. Arif School & College',
    period: '2012',
  },
];

export const TRAINING_ITEMS: TrainingItem[] = [
  {
    id: 'careeredge-ai',
    year: '2026',
    kind: 'Formal Certification',
    title: 'Freedom CareerEdge Program: AI Skills for Future Ready Her',
    issuer: 'ACI CareerEdge Academy',
    description:
      'Part of my commitment to digital transformation, future workplace readiness and continuous learning.',
    featured: true,
  },
  {
    id: 'tech-modules',
    year: '2026',
    kind: 'Workshop Participation',
    title: 'Technical Workshops (Modules 1–3)',
    description: 'Completed structured technical training modules 1 through 3.',
  },
  {
    id: 'light-lux',
    year: '2026',
    kind: 'Workshop Participation',
    title: 'Light Source Assessment (Lux and Kelvin)',
    description: 'Technical training on workplace lighting standards and assessment.',
  },
  {
    id: 'chem-safety',
    year: '2025',
    kind: 'Workshop Participation',
    title: 'Chemical Safety and Emergency Response Plan',
    description: 'Workplace safety and emergency preparedness training.',
  },
  {
    id: 'zippers-trims',
    year: '2025',
    kind: 'Workshop Participation',
    title: 'Technical Workshop on Zippers and Metal Trims',
    description: 'Industry-specific product and quality standards workshop.',
  },
  {
    id: 'first-aid',
    year: '2024',
    kind: 'Workshop Participation',
    title: 'First Aid Workshop',
    description: 'Occupational health and first aid response training.',
  },
  {
    id: 'workshop-5s',
    year: '2024',
    kind: 'Workshop Participation',
    title: '5S Workshop',
    description: 'Workplace organisation, efficiency, and operational standardisation.',
  },
  {
    id: 'wsda-english',
    year: '2020',
    kind: 'Formal Certification',
    title: 'Verbal Communication in English',
    issuer: 'Workplace Skills Development Academy, New Zealand',
    description: 'Formal certification in professional spoken communication.',
  },
  {
    id: 'seip-pbs',
    year: '2019–2020',
    kind: 'Formal Certification',
    title: 'Professional Back Office Service (PBS)',
    issuer: 'Skills for Employment Investment Program (SEIP)',
    description: 'Comprehensive back-office operations, corporate correspondence, and office systems certification.',
  },
];

export const GALLERY_FILTERS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'events', label: 'Corporate Events' },
  { key: 'awards', label: 'Awards & Achievements' },
  { key: 'training', label: 'Professional Training' },
  { key: 'csr', label: 'CSR Activities' },
  { key: 'moments', label: 'Professional Moments' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-events',
    category: 'events',
    categoryLabel: 'Corporate Events',
    title: 'Annual Sales Meeting 2026–2027',
    caption:
      'Flagship corporate annual sales conference coordinated across senior leadership and commercial teams at Tex Fasteners.',
    image: PORTFOLIO_IMAGES.eventSalesMeeting,
    imageAlt: 'Corporate Annual Sales Meeting auditorium and keynote presentation',
  },
  {
    id: 'gal-awards',
    category: 'awards',
    categoryLabel: 'Awards & Achievements',
    title: 'HERO Recognition & Best Employee',
    caption:
      'Honoured with HERO Recognition (2026) and Best Employee Award (2024) at Tex Zippers (BD) Limited.',
    image: PORTFOLIO_IMAGES.awardCeremonyTrophy,
    imageAlt: 'Crystal and brass corporate excellence trophy beside certificate folder',
  },
  {
    id: 'gal-csr',
    category: 'csr',
    categoryLabel: 'CSR Activities',
    title: 'Tree Plantation Programmes (2024 & 2026)',
    caption:
      'Environmental sustainability and community outreach programmes including Adamjee Power House School.',
    image: PORTFOLIO_IMAGES.csrTreePlantation,
    imageAlt: 'Corporate CSR tree plantation programme with volunteers and students',
  },
  {
    id: 'gal-training',
    category: 'training',
    categoryLabel: 'Professional Training',
    title: 'AI Skills & Corporate Workshops',
    caption:
      'Continuous professional development including Freedom CareerEdge AI Skills and operational excellence workshops.',
    image: PORTFOLIO_IMAGES.corporateWorkshopAi,
    imageAlt: 'Corporate digital leadership and AI skills workshop session',
  },
  {
    id: 'gal-moments',
    category: 'moments',
    categoryLabel: 'Professional Moments',
    title: 'Leadership & Team Collaboration',
    caption:
      'Executive office coordination, strategic management reporting, and cross-functional collaboration in Dhaka.',
    image: PORTFOLIO_IMAGES.executiveOfficeDesk,
    imageAlt: 'Executive office desk with structured agenda and warm architectural light',
  },
];

export const LANGUAGES = [
  { name: 'Bangla', proficiency: 'Native', highlight: true },
  { name: 'English', proficiency: 'Professional Proficiency', highlight: false },
  { name: 'Hindi', proficiency: 'Conversational', highlight: false },
];

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CalendarCheck,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Globe,
  Link2,
  Mail,
  MapPin,
  Medal,
  MessageSquare,
  Network,
  RotateCcw,
  Send,
  ShieldCheck,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';
import { Header } from './components/Header';
import { PortfolioImage } from './components/PortfolioImage';
import { DetailModal, MobileDrawer, ModalState } from './components/PortfolioModals';
import {
  AWARDS_ITEMS,
  CASE_STUDIES,
  EDUCATION_ITEMS,
  EXPERIENCE_FILTERS,
  EXPERIENCE_ITEMS,
  ExperienceFilter,
  EXPERTISE_ITEMS,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GalleryCategory,
  HERO_HIGHLIGHTS,
  LANGUAGES,
  TRAINING_ITEMS,
} from './data/portfolioData';

const STORAGE_THEME_KEY = 'fal_theme';
const STORAGE_PHOTOS_KEY = 'fal_custom_photos';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expFilter, setExpFilter] = useState<ExperienceFilter>('all');
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('all');
  const [modalState, setModalState] = useState<ModalState>({ type: 'none' });
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PHOTOS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactFeedback, setContactFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [isDark]);

  const handleUploadPhoto = (slotId: string, dataUrl: string) => {
    setCustomPhotos((prev) => {
      const next = { ...prev, [slotId]: dataUrl };
      try {
        localStorage.setItem(STORAGE_PHOTOS_KEY, JSON.stringify(next));
      } catch {
        // Storage quota fallback: keep in session state
      }
      return next;
    });
  };

  const handleResetPhoto = (slotId: string) => {
    setCustomPhotos((prev) => {
      const next = { ...prev };
      delete next[slotId];
      try {
        localStorage.setItem(STORAGE_PHOTOS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handlePortraitFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleUploadPhoto('hero-portrait', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const filteredExperience = useMemo(
    () =>
      expFilter === 'all'
        ? EXPERIENCE_ITEMS
        : EXPERIENCE_ITEMS.filter((item) => item.orgKey === expFilter),
    [expFilter]
  );

  const filteredGallery = useMemo(
    () =>
      galleryFilter === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === galleryFilter),
    [galleryFilter]
  );

  const featuredTraining = TRAINING_ITEMS.find((t) => t.featured);
  const otherTraining = TRAINING_ITEMS.filter((t) => !t.featured);
  const premierAwards = AWARDS_ITEMS.filter((a) => a.premier);
  const appreciationCerts = AWARDS_ITEMS.filter((a) => !a.premier);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = contactName.trim();
    const email = contactEmail.trim();
    const subject = contactSubject.trim();
    const message = contactMessage.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !subject || !message) {
      setContactFeedback({
        type: 'error',
        text: 'Please complete your Full Name, a valid Email Address, Subject, and Message before sending.',
      });
      return;
    }

    setContactFeedback({
      type: 'success',
      text: `Thank you, ${name}. Your inquiry has been prepared and validated. You may also send it directly via email using the link below.`,
    });
    setContactName('');
    setContactEmail('');
    setContactOrg('');
    setContactSubject('');
    setContactMessage('');
  };

  const renderHighlightIcon = (name: (typeof HERO_HIGHLIGHTS)[number]['iconName']) => {
    const cls = 'w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5';
    switch (name) {
      case 'clock':
        return <Clock className={cls} aria-hidden="true" />;
      case 'shield':
        return <ShieldCheck className={cls} aria-hidden="true" />;
      case 'hub':
        return <Network className={cls} aria-hidden="true" />;
      case 'award':
        return <Award className={cls} aria-hidden="true" />;
    }
  };

  const renderExpertiseIcon = (name: (typeof EXPERTISE_ITEMS)[number]['iconName']) => {
    const cls = 'w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0 mt-1';
    switch (name) {
      case 'briefcase':
        return <Briefcase className={cls} aria-hidden="true" />;
      case 'users':
        return <Users className={cls} aria-hidden="true" />;
      case 'calendar':
        return <CalendarCheck className={cls} aria-hidden="true" />;
      case 'globe':
        return <Globe className={cls} aria-hidden="true" />;
      case 'trending':
        return <TrendingUp className={cls} aria-hidden="true" />;
      case 'message':
        return <MessageSquare className={cls} aria-hidden="true" />;
      case 'analytics':
        return <BarChart3 className={cls} aria-hidden="true" />;
    }
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface font-body">
      <div className="print:hidden">
        <Header
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenCvModal={() => setModalState({ type: 'cv' })}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main>
          {/* Hero Section */}
          <section id="home" className="max-w-7xl mx-auto px-6 pt-8 pb-16 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                    Executive Office · HR &amp; Administration · Project Coordination
                  </p>
                  <h1 className="font-headline text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-semibold tracking-tight text-light-primary dark:text-dark-primary text-balance">
                    Hello, I&apos;m Farhana Afrin Lija.
                  </h1>
                  <p className="font-headline text-xl sm:text-[22px] sm:leading-[30px] text-light-secondary dark:text-dark-secondary italic">
                    Empowering Leadership. Connecting People. Delivering Excellence.
                  </p>
                </div>

                <div className="flex flex-col gap-4 max-w-prose">
                  <p className="font-body text-base sm:text-lg leading-relaxed text-light-on-surface dark:text-dark-on-surface text-pretty">
                    I am an Executive Office, HR &amp; Administration, and Project Coordination
                    professional with seven years of experience across executive support, corporate
                    operations, employee management, event coordination and customer experience.
                  </p>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    Currently serving as Assistant Manager at Tex Fasteners, I support the Director
                    and CEO while coordinating strategic initiatives, corporate programmes and
                    cross-functional operations.
                  </p>
                </div>

                {/* Primary Action Controls */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#experience"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium transition-colors duration-150 hover:bg-light-primary-container dark:hover:bg-dark-secondary whitespace-nowrap shrink-0"
                  >
                    <span>Explore My Experience</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setModalState({ type: 'cv' })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary font-body text-sm font-medium transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download My CV</span>
                  </button>

                  <a
                    href="https://www.linkedin.com/in/liza925/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary font-body text-sm font-medium transition-colors duration-150 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low whitespace-nowrap shrink-0"
                  >
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Professional Portrait Placement */}
              <div className="lg:col-span-5">
                <div className="relative p-4 rounded-md border border-accent bg-light-surface-container-low dark:bg-dark-surface-container">
                  {customPhotos['hero-portrait'] ? (
                    <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant">
                      <img
                        src={customPhotos['hero-portrait']}
                        alt="Farhana Afrin Lija executive portrait"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 flex items-end justify-between gap-2">
                        <div>
                          <p className="font-headline text-lg font-semibold text-white">
                            Farhana Afrin Lija
                          </p>
                          <p className="font-body text-xs text-accent">
                            Tex Zippers (BD) Limited · Dhaka
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleResetPhoto('hero-portrait')}
                          aria-label="Restore monogram portrait frame"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-black/50 text-white border border-white/25 text-xs hover:border-accent cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[4/5] w-full rounded-sm bg-light-primary-container dark:bg-dark-surface-container-high flex flex-col items-center justify-center text-center p-8 gap-4 border border-light-outline-variant dark:border-dark-outline-variant">
                      <div className="w-24 h-24 rounded-full border-2 border-accent flex items-center justify-center bg-light-primary text-light-on-primary">
                        <span className="font-headline text-3xl font-semibold text-accent">
                          FAL
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <p className="font-headline text-[22px] leading-[30px] font-semibold text-light-on-primary dark:text-dark-on-surface">
                          Farhana Afrin Lija
                        </p>
                        <p className="font-body text-sm text-light-on-primary-container dark:text-dark-on-surface-variant">
                          Assistant Manager — Executive Office, HR &amp; Administration, and Project
                          Coordination
                        </p>
                        <p className="font-body text-xs font-medium text-accent uppercase tracking-wider pt-1">
                          Tex Zippers (BD) Limited · Dhaka
                        </p>
                      </div>
                      <label className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-accent/50 text-xs font-medium text-light-on-primary-container dark:text-dark-on-surface hover:border-accent hover:bg-light-primary/40 transition-colors cursor-pointer">
                        <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>Upload Original Portrait</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handlePortraitFile}
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Professional Highlights Strip */}
            <div className="mt-10 pt-8 border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HERO_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 p-4 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  {renderHighlightIcon(item.iconName)}
                  <div>
                    <p className="font-headline text-base font-semibold text-light-primary dark:text-dark-primary">
                      {item.title}
                    </p>
                    <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About Me Section */}
          <section
            id="about"
            className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant py-16"
          >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 flex flex-col gap-4">
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Executive Profile
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary">
                  About Me
                </h2>
                <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Connecting Leadership, People and Operations to Drive Organisational Excellence.
                </p>
                <div className="mt-2 p-4 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <Building2
                      className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-sm text-light-on-surface dark:text-dark-on-surface">
                      Tex Zippers (BD) Limited – Tex Fasteners
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-sm text-light-on-surface dark:text-dark-on-surface">
                      Dhaka, Bangladesh
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4 max-w-prose">
                <p className="font-body text-lg leading-relaxed text-light-on-surface dark:text-dark-on-surface text-pretty">
                  I am a dedicated corporate professional with a diverse background in executive
                  office management, human resources, administration, project coordination,
                  operational excellence and customer experience.
                </p>
                <p className="font-body text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Throughout my career, I have developed the ability to connect leadership
                  priorities with operational execution, coordinate cross-functional teams and
                  manage complex responsibilities in dynamic business environments.
                </p>
                <p className="font-body text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  In my current role at Tex Fasteners, I work closely with senior leadership,
                  supporting executive operations, corporate projects, employee engagement
                  initiatives and international workforce administration.
                </p>
                <p className="font-body text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  My professional philosophy is built on accountability, integrity, collaboration,
                  adaptability and continuous learning.
                </p>
                <p className="font-body text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  I am passionate about people management, organisational development, emerging
                  technologies and creating meaningful contributions to business success.
                </p>
              </div>
            </div>
          </section>

          {/* Professional Experience */}
          <section id="experience" className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Career Progression
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                  Professional Experience
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-1.5 p-1 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
                role="tablist"
                aria-label="Filter experience by organisation"
              >
                {EXPERIENCE_FILTERS.map((tab) => {
                  const active = expFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setExpFilter(tab.key)}
                      className={`px-3.5 py-2 rounded-sm font-body text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative border-l border-light-outline-variant dark:border-dark-outline-variant ml-3 pl-8 flex flex-col gap-8">
              {filteredExperience.map((item) => (
                <article
                  key={item.id}
                  className={`relative p-6 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border ${
                    item.isCurrent
                      ? 'border-accent'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[41px] top-7 w-4 h-4 rounded-full border-4 border-light-surface dark:border-dark-surface ${
                      item.isCurrent ? 'bg-accent' : 'bg-light-primary dark:bg-dark-primary'
                    }`}
                  />
                  <header className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-4">
                    <div>
                      <span className="font-body text-xs font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
                        {item.organisation}
                      </span>
                      <h3 className="font-headline text-xl sm:text-[22px] sm:leading-[30px] font-semibold text-light-primary dark:text-dark-primary mt-1">
                        {item.role}
                      </h3>
                    </div>
                    <span
                      className={`font-body text-xs font-medium shrink-0 tabular-nums ${
                        item.isCurrent
                          ? 'text-light-secondary dark:text-dark-secondary font-semibold'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {item.period}
                    </span>
                  </header>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 list-disc pl-5 font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Core Professional Expertise */}
          <section
            id="expertise"
            className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant py-16"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-8">
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Core Competencies
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                  Core Professional Expertise
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {EXPERTISE_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    className={`${
                      item.wide ? 'md:col-span-2 lg:col-span-3' : 'h-full'
                    } flex flex-col gap-3 p-6 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent transition-colors duration-150`}
                  >
                    <header className="flex items-start justify-between gap-4">
                      <h3 className="font-headline text-xl sm:text-[22px] sm:leading-[30px] font-semibold text-light-primary dark:text-dark-primary">
                        {item.title}
                      </h3>
                      {renderExpertiseIcon(item.iconName)}
                    </header>
                    <p
                      className={`font-body ${
                        item.wide ? 'text-base' : 'text-sm'
                      } leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant`}
                    >
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Projects & Corporate Events */}
          <section id="projects" className="max-w-7xl mx-auto px-6 py-16">
            <div className="mb-8">
              <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                Case Studies
              </span>
              <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                Featured Projects &amp; Corporate Events
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {CASE_STUDIES.map((cs) => {
                const imgSrc = customPhotos[cs.id] || cs.image;
                return (
                  <article
                    key={cs.id}
                    className={`${
                      cs.wide ? 'md:col-span-2' : ''
                    } group h-full flex flex-col justify-between gap-4 p-6 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent transition-colors duration-150`}
                  >
                    <div className="flex flex-col gap-3">
                      {imgSrc && (
                        <PortfolioImage
                          src={imgSrc}
                          alt={cs.imageAlt || cs.title}
                          title={cs.title}
                          aspectClass="aspect-video"
                        />
                      )}
                      <div className="flex items-center gap-2 font-body text-xs font-medium text-light-secondary dark:text-dark-secondary pt-1">
                        <span className="uppercase tracking-wider">{cs.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{cs.year}</span>
                      </div>
                      <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-light-primary dark:text-dark-primary">
                        {cs.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {cs.summary}
                      </p>
                    </div>
                    <footer className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                      <button
                        type="button"
                        onClick={() => setModalState({ type: 'caseStudy', item: cs })}
                        className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-light-primary dark:text-dark-primary hover:text-light-secondary dark:hover:text-dark-secondary transition-colors duration-150 cursor-pointer"
                      >
                        <span>Expand Case Study</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Awards & Recognition */}
          <section
            id="awards"
            className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant py-16"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-8">
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Honours &amp; Distinctions
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                  Awards &amp; Recognition
                </h2>
              </div>

              {/* Premier Awards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-stretch">
                {premierAwards.map((award) => (
                  <button
                    key={award.id}
                    type="button"
                    onClick={() =>
                      setModalState({
                        type: 'certificate',
                        title: `${award.year} – ${award.title}`,
                        description: award.description,
                        kind: award.kind,
                        issuer: award.issuer,
                        year: award.year,
                      })
                    }
                    className="text-left h-full flex flex-col justify-between gap-4 p-8 rounded-md bg-light-primary text-light-on-primary dark:bg-dark-primary-container dark:text-dark-on-primary-container border-2 border-accent cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-body text-xs font-medium uppercase tracking-wider text-accent tabular-nums">
                          {award.year} · Premier Distinction
                        </span>
                        {award.iconName === 'medal' ? (
                          <Medal className="w-7 h-7 text-accent shrink-0" aria-hidden="true" />
                        ) : (
                          <Award className="w-7 h-7 text-accent shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <h3 className="font-headline text-[28px] leading-[36px] font-semibold text-light-on-primary dark:text-dark-on-primary-container">
                        {award.title}
                      </h3>
                      <p className="font-body text-base leading-relaxed text-light-on-primary-container dark:text-dark-on-primary-container">
                        {award.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-accent pt-2">
                      <span>Preview Award &amp; Certificate</span>
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>

              {/* Certificates of Appreciation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {appreciationCerts.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() =>
                      setModalState({
                        type: 'certificate',
                        title: `${cert.year} – ${cert.title}`,
                        description: cert.description,
                        kind: cert.kind,
                        issuer: cert.issuer,
                        year: cert.year,
                      })
                    }
                    className="text-left h-full flex flex-col justify-between gap-3 p-6 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent cursor-pointer transition-colors duration-150"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="font-body text-xs font-medium text-light-secondary dark:text-dark-secondary tabular-nums">
                        {cert.year} · {cert.kind}
                      </span>
                      <h3 className="font-headline text-xl font-semibold text-light-primary dark:text-dark-primary">
                        {cert.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {cert.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-body text-xs font-medium text-light-primary dark:text-dark-primary pt-1">
                      <span>Preview Certificate</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Academic Foundation
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                  Education
                </h2>
              </div>
              <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Detailed academic grades are available in the downloadable CV.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EDUCATION_ITEMS.map((edu) => (
                <div
                  key={edu.id}
                  className="p-6 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-light-primary dark:text-dark-primary">
                      {edu.degree}
                    </h3>
                    <p className="font-body text-base text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="font-body text-xs font-medium text-light-secondary dark:text-dark-secondary shrink-0 tabular-nums pt-1">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Training & Certifications */}
          <section
            id="training"
            className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-y border-light-outline-variant dark:border-dark-outline-variant py-16"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-8">
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Continuous Development
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                  Professional Training &amp; Certifications
                </h2>
              </div>

              {featuredTraining && (
                <div className="mb-6 p-6 sm:p-8 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border-2 border-accent flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-body text-xs font-medium text-light-secondary dark:text-dark-secondary">
                      <span>{featuredTraining.kind}</span>
                      <span aria-hidden="true">·</span>
                      <span>Future Workplace Readiness</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{featuredTraining.year}</span>
                    </div>
                    <h3 className="font-headline text-2xl sm:text-[28px] sm:leading-[36px] font-semibold text-light-primary dark:text-dark-primary mt-1">
                      {featuredTraining.title}
                    </h3>
                    <p className="font-body text-base text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {featuredTraining.issuer} — {featuredTraining.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setModalState({
                        type: 'certificate',
                        title: `${featuredTraining.year} – ${featuredTraining.title}`,
                        description: `${featuredTraining.issuer} — Focused on digital transformation, AI fundamentals, and future workplace readiness.`,
                        kind: featuredTraining.kind,
                        issuer: featuredTraining.issuer,
                        year: featuredTraining.year,
                      })
                    }
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors cursor-pointer"
                  >
                    <span>Preview Certificate</span>
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {otherTraining.map((item) => (
                  <article
                    key={item.id}
                    className="h-full flex flex-col justify-between gap-3 p-4 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 font-body text-xs text-light-secondary dark:text-dark-secondary">
                        <span className="font-medium tabular-nums">{item.year}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                          {item.kind}
                        </span>
                      </div>
                      <h3 className="font-headline text-base font-semibold text-light-primary dark:text-dark-primary">
                        {item.title}
                      </h3>
                      {item.issuer && (
                        <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {item.issuer}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setModalState({
                          type: 'certificate',
                          title: `${item.year} – ${item.title}`,
                          description: item.issuer
                            ? `${item.issuer} — ${item.description}`
                            : item.description,
                          kind: item.kind,
                          issuer: item.issuer,
                          year: item.year,
                        })
                      }
                      className="text-left inline-flex items-center gap-1 font-body text-xs font-medium text-light-primary dark:text-dark-primary hover:text-light-secondary dark:hover:text-dark-secondary transition-colors cursor-pointer"
                    >
                      <span>Preview</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Professional Gallery */}
          <section id="gallery" className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Visual Archive
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary mt-1">
                  Professional Gallery
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-1.5 p-1 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
                role="tablist"
                aria-label="Filter gallery by category"
              >
                {GALLERY_FILTERS.map((tab) => {
                  const active = galleryFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setGalleryFilter(tab.key)}
                      className={`px-3.5 py-2 rounded-sm font-body text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((item) => {
                const fullIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
                const imgSrc = customPhotos[item.id] || item.image;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setModalState({
                        type: 'lightbox',
                        index: fullIndex >= 0 ? fullIndex : 0,
                      })
                    }
                    className="text-left group rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low hover:border-accent transition-colors duration-150 cursor-pointer"
                  >
                    <PortfolioImage
                      src={imgSrc}
                      alt={item.imageAlt}
                      title={item.title}
                      aspectClass="aspect-[4/3]"
                      className="rounded-none border-0"
                    />
                    <div className="p-4">
                      <span className="font-body text-[11px] font-semibold uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
                        {item.categoryLabel}
                      </span>
                      <p className="font-headline text-base font-semibold text-light-primary dark:text-dark-primary mt-0.5">
                        {item.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Languages & Professional Philosophy */}
          <section
            id="philosophy"
            className="bg-light-primary text-light-on-primary dark:bg-dark-primary-container dark:text-dark-on-primary-container py-16"
          >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <span className="font-body text-xs font-medium uppercase tracking-widest text-accent">
                  Professional Philosophy
                </span>
                <blockquote className="font-headline text-2xl sm:text-3xl lg:text-4xl font-semibold italic text-light-on-primary dark:text-dark-on-primary-container text-balance">
                  “I believe professional excellence comes from combining integrity, continuous
                  learning, meaningful collaboration and the ability to transform responsibilities
                  into results.”
                </blockquote>
                <p className="font-body text-sm text-accent">— Farhana Afrin Lija</p>
              </div>

              <div className="lg:col-span-5 p-6 rounded-md bg-light-primary-container dark:bg-dark-surface-container border border-accent/40 flex flex-col gap-4">
                <h2 className="font-headline text-[22px] leading-[30px] font-semibold text-light-on-primary dark:text-dark-on-surface">
                  Languages
                </h2>
                <div className="flex flex-col gap-2.5">
                  {LANGUAGES.map((lang, idx) => (
                    <div
                      key={lang.name}
                      className={`flex items-center justify-between pb-2 ${
                        idx < LANGUAGES.length - 1 ? 'border-b border-accent/20' : ''
                      }`}
                    >
                      <span className="font-body text-base text-light-on-primary dark:text-dark-on-surface">
                        {lang.name}
                      </span>
                      <span
                        className={`font-body text-xs font-medium ${
                          lang.highlight
                            ? 'text-accent'
                            : 'text-light-on-primary-container dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-sm bg-light-primary/60 dark:bg-dark-surface-container-high border border-accent/30">
                  <p className="font-body text-xs font-medium text-accent">
                    Language &amp; Executive Readiness
                  </p>
                  <p className="font-body text-sm text-light-on-primary-container dark:text-dark-on-surface-variant mt-0.5">
                    Certified in Verbal Communication in English (Workplace Skills Development
                    Academy, New Zealand).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <span className="font-body text-xs font-medium uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                  Get in Touch
                </span>
                <h2 className="font-headline text-3xl lg:text-4xl font-semibold text-light-primary dark:text-dark-primary">
                  Let&apos;s Connect
                </h2>
                <p className="font-body text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  I welcome opportunities for professional collaboration, networking, leadership
                  development and career growth.
                </p>

                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href="mailto:farhanaliza01716@gmail.com"
                    className="flex items-center gap-2.5 font-body text-base text-light-on-surface dark:text-dark-on-surface hover:text-light-secondary dark:hover:text-dark-secondary transition-colors"
                  >
                    <Mail
                      className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>farhanaliza01716@gmail.com</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/liza925/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-body text-base text-light-on-surface dark:text-dark-on-surface hover:text-light-secondary dark:hover:text-dark-secondary transition-colors"
                  >
                    <Link2
                      className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>linkedin.com/in/liza925</span>
                  </a>
                  <div className="flex items-center gap-2.5 font-body text-base text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <MapPin
                      className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>Dhaka, Bangladesh</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4">
                  <a
                    href="https://www.linkedin.com/in/liza925/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium whitespace-nowrap shrink-0"
                  >
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="mailto:farhanaliza01716@gmail.com"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary font-body text-sm font-medium whitespace-nowrap shrink-0"
                  >
                    <span>Email Me</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalState({ type: 'cv' })}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary font-body text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-4" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-base text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                        Email Address *
                      </span>
                      <div className="relative flex items-center">
                        <Mail
                          className="w-4 h-4 absolute left-3 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@organisation.com"
                          className="w-full pl-10 pr-4 py-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-base text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary"
                        />
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                        Organisation
                      </span>
                      <input
                        type="text"
                        value={contactOrg}
                        onChange={(e) => setContactOrg(e.target.value)}
                        placeholder="Company or institution"
                        className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-base text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                        Subject *
                      </span>
                      <input
                        type="text"
                        required
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        placeholder="Collaboration or inquiry"
                        className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-base text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                      Message *
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-base text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  {contactFeedback && (
                    <div
                      role="status"
                      className={`p-3 rounded-sm font-body text-sm ${
                        contactFeedback.type === 'error'
                          ? 'bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container'
                          : 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container'
                      }`}
                    >
                      <p>{contactFeedback.text}</p>
                      {contactFeedback.type === 'success' && (
                        <a
                          href="mailto:farhanaliza01716@gmail.com"
                          className="inline-flex items-center gap-1 font-medium underline underline-offset-4 mt-1"
                        >
                          <span>Open email client to send directly</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors duration-150 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-lowest py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              © 2026 Farhana Afrin Lija · Dhaka, Bangladesh
            </p>
            <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Connecting Leadership, People and Operations to Drive Organisational Excellence.
            </p>
          </div>
        </footer>

        <MobileDrawer
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          onOpenCvModal={() => setModalState({ type: 'cv' })}
        />

        <DetailModal
          modalState={modalState}
          galleryItems={GALLERY_ITEMS}
          customPhotos={customPhotos}
          onUploadPhoto={handleUploadPhoto}
          onClose={() => setModalState({ type: 'none' })}
          onSelectLightboxIndex={(index) => setModalState({ type: 'lightbox', index })}
        />
      </div>

      {/* Dedicated Print-Only Executive CV Sheet */}
      <article className="hidden print:block max-w-3xl mx-auto p-8 text-black bg-white">
        <header className="border-b-2 border-[#C9A86A] pb-3 mb-5">
          <h1 className="font-headline text-3xl font-bold text-[#001F34]">
            Farhana Afrin Lija
          </h1>
          <p className="font-body text-sm font-semibold text-[#755A24] mt-1">
            Assistant Manager — Executive Office, HR &amp; Administration, and Project Coordination
          </p>
          <p className="font-body text-xs text-[#42474D] mt-1">
            Dhaka, Bangladesh · farhanaliza01716@gmail.com · linkedin.com/in/liza925
          </p>
        </header>

        <section className="mb-5">
          <h2 className="font-body text-xs font-bold uppercase tracking-wider text-[#755A24] border-b border-[#C2C7CD] pb-1 mb-2">
            Executive Profile
          </h2>
          <p className="font-body text-xs leading-relaxed">
            Executive Office, HR &amp; Administration, and Project Coordination professional with
            seven years of experience across executive support, corporate operations, employee
            management, event coordination and customer experience. Supporting the Director and CEO
            at Tex Fasteners.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="font-body text-xs font-bold uppercase tracking-wider text-[#755A24] border-b border-[#C2C7CD] pb-1 mb-2">
            Professional Experience
          </h2>
          <div className="space-y-3">
            {EXPERIENCE_ITEMS.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-baseline gap-2">
                  <h3 className="font-headline text-sm font-bold text-[#001F34]">{item.role}</h3>
                  <span className="font-body text-xs text-[#42474D] shrink-0">{item.period}</span>
                </div>
                <p className="font-body text-xs font-medium text-[#755A24]">{item.organisation}</p>
                <ul className="list-disc pl-4 mt-1 font-body text-xs space-y-0.5">
                  {item.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-5">
          <h2 className="font-body text-xs font-bold uppercase tracking-wider text-[#755A24] border-b border-[#C2C7CD] pb-1 mb-2">
            Education &amp; Honours
          </h2>
          <ul className="list-disc pl-4 font-body text-xs space-y-1">
            {EDUCATION_ITEMS.map((ed) => (
              <li key={ed.id}>
                <strong>{ed.degree}</strong> — {ed.institution} ({ed.period})
              </li>
            ))}
          </ul>
          <ul className="list-disc pl-4 font-body text-xs space-y-1 mt-2">
            {AWARDS_ITEMS.map((aw) => (
              <li key={aw.id}>
                <strong>
                  {aw.year} – {aw.title}
                </strong>
                : {aw.description}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-body text-xs font-bold uppercase tracking-wider text-[#755A24] border-b border-[#C2C7CD] pb-1 mb-2">
            Languages &amp; Technical Systems
          </h2>
          <p className="font-body text-xs">
            Languages: Bangla (Native), English (Professional Proficiency), Hindi (Conversational) ·
            Systems: Microsoft Excel, Word, PowerPoint, SAP, Odoo, Metabase, MIS Reporting
          </p>
        </section>
      </article>
    </div>
  );
}

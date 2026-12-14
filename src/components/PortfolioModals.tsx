import React, { useEffect } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Printer,
  Upload,
  X,
} from 'lucide-react';
import {
  CaseStudyItem,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  GalleryItem,
  NAV_LINKS,
} from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

export type ModalState =
  | { type: 'none' }
  | { type: 'caseStudy'; item: CaseStudyItem }
  | { type: 'certificate'; title: string; description: string; kind: string; issuer?: string; year?: string }
  | { type: 'lightbox'; index: number }
  | { type: 'cv' };

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCvModal: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  onOpenCvModal,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-primary/60 dark:bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      onClick={onClose}
    >
      <div
        className="w-80 max-w-full h-full overflow-y-auto bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-l border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant mb-4">
          <span className="font-headline text-xl font-semibold text-light-primary dark:text-dark-primary">
            Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center justify-center hover:border-accent transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <nav className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="py-2.5 px-2 rounded-sm font-body text-base text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-light-primary dark:hover:text-dark-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCvModal();
            }}
            className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

interface DetailModalProps {
  modalState: ModalState;
  galleryItems: GalleryItem[];
  customPhotos: Record<string, string>;
  onUploadPhoto: (slotId: string, dataUrl: string) => void;
  onClose: () => void;
  onSelectLightboxIndex: (index: number) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  modalState,
  galleryItems,
  customPhotos,
  onUploadPhoto,
  onClose,
  onSelectLightboxIndex,
}) => {
  useEffect(() => {
    if (modalState.type === 'none') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (modalState.type === 'lightbox') {
        if (e.key === 'ArrowRight') {
          onSelectLightboxIndex((modalState.index + 1) % galleryItems.length);
        } else if (e.key === 'ArrowLeft') {
          onSelectLightboxIndex(
            (modalState.index - 1 + galleryItems.length) % galleryItems.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState, galleryItems.length, onClose, onSelectLightboxIndex]);

  if (modalState.type === 'none') return null;

  const handleFileChange = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(slotId, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadResume = () => {
    const resumeText = [
      'FARHANA AFRIN LIJA',
      'Assistant Manager – Executive Office, HR & Administration, and Project Coordination',
      'Tex Zippers (BD) Limited – Tex Fasteners | Dhaka, Bangladesh',
      'Email: farhanaliza01716@gmail.com | LinkedIn: https://www.linkedin.com/in/liza925/',
      '',
      'EXECUTIVE PROFILE',
      'Dedicated corporate professional with seven years of experience across executive office management, HR & administration, project coordination, operational excellence, and customer experience. Supporting the Director and CEO while connecting leadership priorities with operational execution.',
      '',
      'PROFESSIONAL EXPERIENCE',
      ...EXPERIENCE_ITEMS.flatMap((item) => [
        `${item.role} — ${item.organisation} (${item.period})`,
        ...item.responsibilities.map((r) => `  • ${r}`),
        '',
      ]),
      'EDUCATION',
      ...EDUCATION_ITEMS.map((ed) => `• ${ed.degree} — ${ed.institution} (${ed.period})`),
      '',
      'HONOURS & AWARDS',
      '• HERO Recognition (2026) — Annual Sales Meeting Coordination & Leadership',
      '• Best Employee Award (2024) — Tex Zippers (BD) Limited',
      '• Certificates of Appreciation — Sales Meet H2 (FY 2026–27), Tree Plantation Programmes (2024 & 2026), Annual Staff Meet (2023)',
      '',
      'LANGUAGES',
      'Bangla (Native) | English (Professional Proficiency) | Hindi (Conversational)',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Farhana_Afrin_Lija_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintCv = () => {
    window.print();
  };

  let eyebrow = '';
  let title = '';

  if (modalState.type === 'caseStudy') {
    eyebrow = `Case Study · ${modalState.item.category}`;
    title = modalState.item.title;
  } else if (modalState.type === 'certificate') {
    eyebrow = modalState.kind;
    title = modalState.title;
  } else if (modalState.type === 'lightbox') {
    const active = galleryItems[modalState.index];
    eyebrow = active.categoryLabel;
    title = active.title;
  } else if (modalState.type === 'cv') {
    eyebrow = 'Curriculum Vitae';
    title = 'Farhana Afrin Lija — Executive CV';
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-primary/70 dark:bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-4 mb-6">
          <div>
            <span className="font-body text-xs font-medium uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
              {eyebrow}
            </span>
            <h2
              id="modal-title"
              className="font-headline text-2xl sm:text-3xl font-semibold text-light-primary dark:text-dark-primary mt-1 text-balance"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="space-y-5 font-body text-base text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {modalState.type === 'caseStudy' && (
            <>
              {(customPhotos[modalState.item.id] || modalState.item.image) && (
                <PortfolioImage
                  src={customPhotos[modalState.item.id] || modalState.item.image}
                  alt={modalState.item.imageAlt || modalState.item.title}
                  title={modalState.item.title}
                  aspectClass="aspect-video"
                />
              )}
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-light-secondary dark:text-dark-secondary">
                <span>Timeline: {modalState.item.year}</span>
                <span aria-hidden="true">·</span>
                <span>{modalState.item.outcome}</span>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-sm text-light-on-surface dark:text-dark-on-surface">
                {modalState.item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
              <div className="p-4 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Attach a custom photograph from this corporate event (saved locally in your browser).
                </span>
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-xs font-medium text-light-primary dark:text-dark-primary hover:border-accent cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload Event Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleFileChange(modalState.item.id, e)}
                  />
                </label>
              </div>
            </>
          )}

          {modalState.type === 'certificate' && (
            <>
              <p className="text-sm sm:text-base">{modalState.description}</p>
              {customPhotos[`cert-${modalState.title}`] ? (
                <PortfolioImage
                  src={customPhotos[`cert-${modalState.title}`]}
                  alt={modalState.title}
                  aspectClass="aspect-video"
                />
              ) : (
                <div className="relative p-8 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-high border-2 border-accent/60 text-center flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full border border-accent bg-light-primary text-accent flex items-center justify-center">
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="font-body text-xs uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
                    {modalState.kind}
                  </p>
                  <p className="font-headline text-xl font-semibold text-light-primary dark:text-dark-primary max-w-md text-balance">
                    {modalState.title}
                  </p>
                  <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Awarded to Farhana Afrin Lija
                    {modalState.issuer ? ` · ${modalState.issuer}` : ''}
                    {modalState.year ? ` · ${modalState.year}` : ''}
                  </p>
                </div>
              )}
              <div className="flex justify-end">
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-xs font-medium text-light-primary dark:text-dark-primary hover:border-accent cursor-pointer">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload Original Certificate Scan</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleFileChange(`cert-${modalState.title}`, e)}
                  />
                </label>
              </div>
            </>
          )}

          {modalState.type === 'lightbox' && (
            <>
              {(() => {
                const active = galleryItems[modalState.index];
                const imgSrc = customPhotos[active.id] || active.image;
                return (
                  <div className="space-y-4">
                    <PortfolioImage
                      src={imgSrc}
                      alt={active.imageAlt}
                      title={active.title}
                      aspectClass="aspect-[4/3]"
                    />
                    <p className="text-sm text-light-on-surface dark:text-dark-on-surface">
                      {active.caption}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectLightboxIndex(
                              (modalState.index - 1 + galleryItems.length) % galleryItems.length
                            )
                          }
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-xs font-medium text-light-primary dark:text-dark-primary hover:border-accent cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Previous</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onSelectLightboxIndex((modalState.index + 1) % galleryItems.length)
                          }
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-xs font-medium text-light-primary dark:text-dark-primary hover:border-accent cursor-pointer"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-xs font-medium text-light-primary dark:text-dark-primary hover:border-accent cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Replace with Original Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handleFileChange(active.id, e)}
                        />
                      </label>
                    </div>
                  </div>
                );
              })()}
            </>
          )}

          {modalState.type === 'cv' && (
            <div className="space-y-4">
              <div className="p-5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-headline text-lg font-semibold text-light-primary dark:text-dark-primary">
                      Farhana Afrin Lija
                    </h3>
                    <p className="text-xs text-light-secondary dark:text-dark-secondary font-medium">
                      Assistant Manager — Executive Office, HR &amp; Administration, and Project Coordination
                    </p>
                  </div>
                  <FileText className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  7 years of experience across executive leadership support (Director &amp; CEO), HR administration, expatriate workforce compliance, corporate events, and operational excellence at Tex Fasteners, REDX / ShopUp, and Genex Infosys.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-light-on-surface dark:text-dark-on-surface">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>6 Corporate Roles (2019–Present)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>MA &amp; BA (Hons) in Bangla</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>HERO Recognition 2026 &amp; Best Employee 2024</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                    <span>SAP, Odoo, Metabase, MIS &amp; AI Fundamentals</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrintCv}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary font-body text-sm font-medium hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Summary (.txt)</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-8 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-body text-sm font-medium hover:bg-light-primary-container dark:hover:bg-dark-secondary transition-colors cursor-pointer"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
};

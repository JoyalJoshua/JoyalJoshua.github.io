import { useEffect, useRef, useState } from 'react';
import { Award, Calendar, ExternalLink, FileText, FolderOpen, Hash, X } from 'lucide-react';
import { CertificateCard } from '../components/CertificateCard';
import { SectionHeading } from '../components/SectionHeading';
import {
  certificateCategories,
  certificates,
  type CertificateCategory,
  type CertificateItem,
} from '../data/certificates';
import { attachDialogLightDismissFallback } from '../utils/dialog';

export function Certifications() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredCerts =
    activeCategory === 'All'
      ? certificates
      : certificates.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const detachFallback = attachDialogLightDismissFallback(dialog);
    const onClose = () => {
      dialog.returnValue = '';
      setSelectedCert(null);
    };

    dialog.addEventListener('close', onClose);
    return () => {
      detachFallback();
      dialog.removeEventListener('close', onClose);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCert && dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  return (
    <section id="certifications" className="section-spacing relative">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Certifications & Learning"
            title="Learning Never Stops"
            description="Verified certificates spanning cloud computing, artificial intelligence, generative AI literacy, and practical data visualisation."
          />

          {/* Filter pills */}
          <div
            role="group"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
            data-reveal
          >
            {certificateCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[42px] rounded-full border px-3.5 py-2 text-xs font-medium transition-all sm:min-h-[38px] ${
                    isSelected
                      ? 'border-[#FFB300]/55 bg-[#FFB300]/16 text-white shadow-[0_6px_18px_rgba(255,179,0,0.16)]'
                      : 'border-white/10 bg-white/[0.03] text-[#D8C7C5] hover:border-white/25 hover:text-[#FFFFFF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery grid: 1 col mobile -> 2 col tablet/small laptop -> 3 col desktop */}
        <div
          key={activeCategory}
          data-stagger-group
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredCerts.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onPreview={(item) => setSelectedCert(item)}
            />
          ))}
        </div>
      </div>

      {/* Native accessible certificate preview dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="certificate-modal-title"
        className="overflow-y-auto"
      >
        {selectedCert && (
          <div className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#FFB300]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{selectedCert.category}</span>
                  <span className="text-[#D8C7C5]">· {selectedCert.completionDate}</span>
                </div>
                <h1
                  id="certificate-modal-title"
                  className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-[#FFFFFF]"
                >
                  {selectedCert.title}
                </h1>
                <p className="mt-1 text-sm text-[#D8C7C5]">{selectedCert.issuer}</p>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Close certificate preview"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-[#FFFFFF] transition-colors hover:border-[#FFB300]/60"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </form>
            </div>

            <div className="mt-6">
              {selectedCert.image ? (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 sm:p-3">
                  <img
                    src={selectedCert.image}
                    alt={`${selectedCert.title} certificate issued by ${selectedCert.issuer}`}
                    className="max-h-[58vh] w-full rounded-xl object-contain"
                  />
                </div>
              ) : selectedCert.pdfUrl ? (
                <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/12 bg-[#070203]/80 py-14 text-center">
                  <FileText className="h-12 w-12 text-[#FFB300]" aria-hidden="true" />
                  <p className="text-sm text-[#D4D4D8]">
                    Original PDF certificate is attached and ready to open.
                  </p>
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF2A12] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <span>Open Original PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/16 bg-[#070203]/70 p-6">
                  <div className="flex items-center gap-3 text-[#FFB300]">
                    <FolderOpen className="h-5 w-5" aria-hidden="true" />
                    <h2 className="font-display text-base font-semibold text-[#FFFFFF]">
                      How to populate this certificate slot
                    </h2>
                  </div>
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8]">
                {selectedCert.description}
              </p>

              {(selectedCert.credentialId || selectedCert.validUntil) && (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedCert.credentialId && (
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <Hash className="h-4 w-4 shrink-0 text-[#FFB300]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#D8C7C5]">
                          Credential / Verification ID
                        </p>
                        <p className="break-all font-mono text-xs font-medium text-[#FFFFFF]">
                          {selectedCert.credentialId}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedCert.validUntil && (
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <Calendar className="h-4 w-4 shrink-0 text-[#FFB300]" aria-hidden="true" />
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#D8C7C5]">
                          Valid Until
                        </p>
                        <p className="text-xs font-medium text-[#FFFFFF]">
                          {selectedCert.validUntil}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                {selectedCert.image && (
                  <a
                    href={selectedCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#FFB300]/50"
                  >
                    <span>Open Full Image</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
                  </a>
                )}
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#FFB300]/50"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
                    <span>Open Original PDF</span>
                  </a>
                )}
                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#FF7A00]/50"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
                  </a>
                )}
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-white/30 hover:text-white sm:w-auto"
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

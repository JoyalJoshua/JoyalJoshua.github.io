import { Award, Eye, FileText, FolderPlus } from 'lucide-react';
import type { CertificateItem } from '../data/certificates';

interface CertificateCardProps {
  certificate: CertificateItem;
  onPreview: (certificate: CertificateItem) => void;
}

export function CertificateCard({ certificate, onPreview }: CertificateCardProps) {
  return (
    <article
      data-stagger-item
      className="group glass-card hover-sheen flex h-full flex-col overflow-hidden rounded-[1.75rem] p-5 sm:p-6"
    >
      {/* Preview area (unobstructed so logos and official seals remain visible) */}
      <button
        type="button"
        onClick={() => onPreview(certificate)}
        aria-label={`Preview ${certificate.title} certificate`}
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border transition-colors ${
          certificate.image
            ? 'border-white/15 bg-white p-1.5 hover:border-[#FFB300]/55'
            : 'border-dashed border-white/14 bg-[#140303]/80 hover:border-[#FF7A00]/50'
        }`}
      >
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : certificate.pdfUrl ? (
          <div className="flex flex-col items-center gap-2 text-[#D8C7C5]">
            <FileText className="h-9 w-9 text-[#FFB300]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
              PDF Document Ready
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2.5 px-4 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#FF7A00]">
              <FolderPlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8C7C5]">
              Awaiting Certificate File
            </span>
          </div>
        )}
      </button>

      {/* Metadata */}
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#FFB300]">
          <span>{certificate.category}</span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
              certificate.isPlaceholder
                ? 'border-white/14 bg-white/[0.04] text-[#D8C7C5]'
                : 'border-emerald-500/35 bg-emerald-500/12 text-emerald-200'
            }`}
          >
            <Award className="h-3 w-3 text-emerald-300" aria-hidden="true" />
            {certificate.isPlaceholder ? 'Slot' : 'Verified'}
          </span>
        </div>

        <p className="mt-1.5 font-mono text-[11px] text-[#D8C7C5]">{certificate.completionDate}</p>

        <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-tight text-[#FFFFFF]">
          {certificate.title}
        </h3>

        <p className="mt-1 text-xs font-medium text-[#D4D4D8]">{certificate.issuer}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#D8C7C5]">{certificate.description}</p>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onPreview(certificate)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-all hover:border-[#FF7A00]/50 hover:bg-white/[0.08]"
          >
            <Eye className="h-3.5 w-3.5 text-[#FFB300]" aria-hidden="true" />
            <span>{certificate.isPlaceholder ? 'How to Add Certificate' : 'View Certificate'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';

  return (
    <div className={`flex max-w-3xl min-w-0 flex-col gap-2.5 sm:gap-3 ${alignment}`} data-reveal>
      <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFB300] sm:text-xs">
        <span>{index}</span>
        <span className="h-1 w-1 rounded-full bg-white/35" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-balance font-display text-[clamp(1.95rem,5.2vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-1 max-w-2xl text-[clamp(0.95rem,1.25vw,1.0625rem)] leading-[1.65] text-white/82">
          {description}
        </p>
      )}
    </div>
  );
}

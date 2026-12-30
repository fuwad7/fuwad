import { MaskReveal } from '../motion/MotionPrimitives';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <MaskReveal>
        <p
          className={`mb-3 font-mono text-xs uppercase tracking-[0.14em] ${
            dark ? 'text-[#A3A3A3]' : 'text-[#595959]'
          }`}
        >
          {eyebrow}
        </p>
      </MaskReveal>
      <MaskReveal delay={0.05}>
        <h2
          className={`text-[clamp(1.75rem,1.4rem+1.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] ${
            dark ? 'text-[#FFFFFF]' : 'text-[#0B0B0B]'
          }`}
        >
          {title}
        </h2>
      </MaskReveal>
      {description && (
        <MaskReveal delay={0.1}>
          <p
            className={`mt-4 text-base leading-[1.65] ${
              dark ? 'text-[#D4D4D4]' : 'text-[#3D3D3D]'
            }`}
          >
            {description}
          </p>
        </MaskReveal>
      )}
    </div>
  );
}


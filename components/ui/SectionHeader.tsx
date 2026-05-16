interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeader({
  badge,
  title,
  titleAccent,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
          <span className="font-rajdhani text-xs tracking-[0.4em] uppercase text-gold-dark font-600">
            {badge}
          </span>
          <span className="h-px w-8" style={{ background: 'linear-gradient(90deg, #d4af37, transparent)' }} />
        </div>
      )}
      <h2 className="font-cinzel font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
        {title}{' '}
        {titleAccent && (
          <span className="gold-text">{titleAccent}</span>
        )}
      </h2>
      {subtitle && (
        <p className="font-rajdhani text-accent-mid text-lg leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

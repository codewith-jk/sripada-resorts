import { Link } from 'react-router-dom';

export default function BottomCtaBand({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  primaryLabel = 'Book Now',
  primaryTo = '/contact',
  secondaryLabel = 'Chat on WhatsApp',
  secondaryHref = 'https://wa.me/917799910091',
}) {
  return (
    <section className="relative w-full min-h-[380px] md:min-h-[430px] overflow-hidden flex items-center justify-center text-center px-6 py-16 md:py-20">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-2xl mx-auto text-white">
        {eyebrow && (
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#e5be9e] mb-2.5">
            {eyebrow}
          </p>
        )}

        <h2 className="font-serif text-4xl sm:text-5xl md:text-[56px] font-normal leading-[1.1] mb-3.5">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm sm:text-[15px] text-white/85 font-light max-w-md mx-auto leading-relaxed mb-7">
            {subtitle}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          {primaryTo.startsWith('#') ? (
            <a
              href={primaryTo}
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
            >
              {primaryLabel}
            </a>
          ) : (
            <Link
              to={primaryTo}
              className="inline-flex items-center justify-center rounded-sm bg-white px-7 py-3 text-xs sm:text-sm font-medium text-[#173e32] hover:bg-[#f8f6ef] transition-colors duration-200"
            >
              {primaryLabel}
            </Link>
          )}

          {secondaryHref && (
            <a
              href={secondaryHref}
              target={secondaryHref.startsWith('http') ? '_blank' : undefined}
              rel={secondaryHref.startsWith('http') ? 'noreferrer' : undefined}
              className="inline-flex items-center justify-center rounded-sm border border-white/75 px-6 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors duration-200"
            >
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
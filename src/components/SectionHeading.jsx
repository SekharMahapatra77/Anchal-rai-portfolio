/**
 * Consistent editorial section header inspired by structured luxury layouts.
 */
export function SectionHeading({ number, title, subtitle, align = 'left', headingId }) {
  const isCentered = align === 'center'

  return (
    <div
      className={`border-b border-[#DDD3C4] pb-6 md:pb-8 ${
        isCentered ? 'text-center' : ''
      }`}
    >
      <div
        className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#7E7164] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#6B2D39]">{number}</span>
        <span className="inline-block h-px w-6 bg-[#DDD3C4]" aria-hidden="true" />
        <span>Portfolio Index</span>
      </div>

      <div
        className={`mt-3 flex flex-col gap-3 md:flex-row md:items-end ${
          isCentered ? 'md:flex-col md:items-center' : 'md:justify-between'
        }`}
      >
        <h2
          id={headingId}
          className="font-serif text-3xl font-normal tracking-tight text-[#231B17] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`max-w-md text-sm leading-relaxed text-[#4A3F38] ${
              isCentered ? 'mx-auto' : ''
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}

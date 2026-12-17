import { portfolioData } from '../data/portfolioData'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  const { about } = portfolioData

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#DDD3C4] bg-[#FDFBF8]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading
            headingId="about-heading"
            number={about.sectionNumber}
            title={about.heading}
            subtitle={about.subheading}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Editorial lead column */}
          <Reveal className="lg:col-span-4" delayMs={60}>
            <div className="border-l border-[#6B2D39] pl-5">
              <p className="font-serif text-2xl leading-snug text-[#231B17] sm:text-[1.65rem]">
                An unhurried, attentive standard of skin care and personal
                grooming.
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#7E7164]">
                Editable Biography &amp; Philosophy
              </p>
            </div>
          </Reveal>

          {/* 4 Structured editable content blocks */}
          <div className="grid grid-cols-1 gap-px border border-[#DDD3C4] bg-[#DDD3C4] sm:grid-cols-2 lg:col-span-8">
            {about.blocks.map((block, index) => (
              <Reveal
                key={block.id}
                delayMs={80 + index * 60}
                className="flex h-full flex-col justify-between bg-[#FAF7F2] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B2D39]">
                      {block.label}
                    </span>
                    <span className="font-serif text-sm text-[#7E7164]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A3F38] sm:text-[15px]">
                    {block.content}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

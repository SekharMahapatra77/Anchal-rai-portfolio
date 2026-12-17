import { portfolioData } from '../data/portfolioData'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const { experience } = portfolioData

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#DDD3C4] bg-[#FAF7F2]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading
            headingId="experience-heading"
            number={experience.sectionNumber}
            title={experience.heading}
            subtitle={experience.subheading}
          />
        </Reveal>

        <div className="mt-12 divide-y divide-[#DDD3C4] border-y border-[#DDD3C4] lg:mt-16">
          {experience.entries.map((entry, index) => (
            <Reveal key={entry.id} delayMs={index * 70}>
              <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-10 md:py-10">
                <div className="md:col-span-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B2D39]">
                    {entry.period}
                  </p>
                  <p className="mt-2 text-xs tracking-wide text-[#7E7164]">
                    {entry.location}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-serif text-2xl font-normal text-[#231B17]">
                    {entry.role}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-[#6F513E]">
                    {entry.organization}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4A3F38] sm:text-[15px]">
                    {entry.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

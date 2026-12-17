import { portfolioData } from '../data/portfolioData'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  const { skills } = portfolioData

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#DDD3C4] bg-[#FAF7F2]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading
            headingId="skills-heading"
            number={skills.sectionNumber}
            title={skills.heading}
            subtitle={skills.subheading}
          />
        </Reveal>

        {/*
          Editorial skill cards — strictly typographic & structural.
          No progress bars, percentages, meters, ratings, or proficiency charts.
        */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {skills.items.map((skill, index) => (
            <Reveal
              key={skill.code}
              delayMs={index * 50}
              className="group flex flex-col justify-between border border-[#DDD3C4] bg-[#FDFBF8] p-7 transition-colors duration-300 hover:border-[#6B2D39]/60 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E7DFD3] pb-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7E7164]">
                    {skill.category}
                  </span>
                  <span className="font-serif text-base text-[#6B2D39]">
                    {skill.code}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-normal text-[#231B17] transition-colors duration-300 group-hover:text-[#6B2D39]">
                  {skill.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4A3F38]">
                  {skill.summary}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="mt-8 h-px w-8 bg-[#DDD3C4] transition-all duration-300 group-hover:w-14 group-hover:bg-[#6B2D39]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

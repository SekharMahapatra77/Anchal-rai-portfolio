import { portfolioData } from '../data/portfolioData'

export function Hero() {
  const { identity } = portfolioData

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#1B140F] text-[#FAF7F2] md:min-h-[calc(100svh-73px)] md:items-center"
    >
      {/* Continuous edge-to-edge editorial hero composition */}
      <div className="mx-auto flex w-full max-w-7xl flex-col md:flex-row md:items-center md:px-10 md:py-16 lg:px-16 lg:py-20">
        {/*
          PORTRAIT LAYER
          - Mobile (<768px): Full-screen background layer, positioned so the face
            stays clearly visible in the upper-right/center unobstructed zone.
          - Desktop (md+): Left ~45% portrait column blended seamlessly into #1B140F.
        */}
        <div
          id="hero-portrait-slot"
          data-portrait-slot="filled"
          className="pointer-events-none absolute inset-0 overflow-hidden md:pointer-events-auto md:relative md:inset-auto md:w-[46%] md:shrink-0 lg:w-[45%]"
        >
          <div className="relative h-full w-full md:aspect-[4/5] md:max-h-[78svh]">
            <img
              src={identity.portraitSrc}
              alt={identity.portraitAlt}
              className="h-full w-full object-cover object-[40%_10%] md:object-[50%_20%]"
            />

            {/* Top vignette for mobile integrated header & desktop top edge blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#1B140F]/85 via-[#1B140F]/35 to-transparent md:h-14 md:from-[#1B140F] md:via-[#1B140F]/45"
            />

            {/* Bottom dark gradient scrim behind lower-left mobile typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#1B140F] via-[#1B140F]/88 via-45% to-transparent md:h-24 md:via-[#1B140F]/80 md:via-auto"
            />

            {/* Left readability scrim on mobile + left edge blend on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-[#1B140F]/70 via-[#1B140F]/25 to-transparent md:w-16 md:from-[#1B140F] md:via-[#1B140F]/50 lg:w-20"
            />

            {/* Right edge blend on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-[#1B140F] via-[#1B140F]/65 to-transparent md:block lg:w-28"
            />
          </div>
        </div>

        {/*
          INTRODUCTION TEXT
          - Mobile (<768px): Positioned directly over the dark lower-left gradient
            overlay below the unobstructed face.
          - Desktop (md+): Positioned in the right ~55% column.
        */}
        <div className="relative z-10 w-full min-w-0 px-5 pt-[50svh] pb-9 sm:px-8 sm:pt-[52svh] sm:pb-12 md:w-[54%] md:px-0 md:pt-0 md:pb-0 md:pl-8 lg:w-[55%] lg:pl-14">
          <div className="max-w-[26rem] sm:max-w-lg md:max-w-none">
            <div className="flex items-center gap-3.5">
              <span
                className="inline-block h-px w-8 shrink-0 bg-[#D6C3A5]/80"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D6C3A5]">
                Personal Portfolio
              </span>
            </div>

            <h1 className="mt-3.5 font-serif text-[clamp(2.35rem,8.8vw,4.5rem)] font-normal leading-[1.03] tracking-tight text-[#FAF7F2] sm:mt-4 md:mt-5">
              {identity.name}
            </h1>

            <p className="mt-2.5 font-serif text-[clamp(1.2rem,4.2vw,1.75rem)] italic leading-[1.3] tracking-wide text-[#D6C3A5] sm:mt-3 md:mt-4">
              {identity.title}
            </p>

            <div
              className="my-4 h-px w-20 bg-[#D6C3A5]/40 sm:my-5 md:my-7 md:w-24"
              aria-hidden="true"
            />

            <p className="max-w-xl text-[clamp(0.95rem,2.4vw,1.125rem)] leading-[1.6] text-[#EFE8DC]">
              {identity.tagline}
            </p>

            <p className="mt-2.5 max-w-xl text-[clamp(0.84rem,2vw,0.9375rem)] leading-[1.65] text-[#C8BCB0] sm:mt-3 md:mt-4">
              {identity.introNote}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-7 md:mt-10 md:gap-x-9">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF7F2] transition-colors duration-300 hover:text-[#D6C3A5]"
              >
                <span>Selected Work</span>
                <span
                  aria-hidden="true"
                  className="inline-block text-[#D6C3A5] transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>

              <a
                href="#about"
                className="editorial-link text-xs font-medium uppercase tracking-[0.22em] text-[#C8BCB0] transition-colors duration-300 hover:text-[#FAF7F2]"
              >
                About the Practice
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

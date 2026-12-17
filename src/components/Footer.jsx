import { portfolioData } from '../data/portfolioData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { identity, navigation } = portfolioData

  return (
    <footer className="border-t border-[#DDD3C4] bg-[#FAF7F2]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div>
          <p className="font-serif text-lg text-[#231B17]">{identity.name}</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#7E7164]">
            {identity.title} &middot; {CURRENT_YEAR}
          </p>
        </div>

        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center gap-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="editorial-link text-[11px] font-medium uppercase tracking-[0.18em] text-[#4A3F38] transition-colors hover:text-[#6B2D39]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}

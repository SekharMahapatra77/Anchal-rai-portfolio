import { useEffect, useState } from 'react'
import { portfolioData } from '../data/portfolioData'

export function Navbar() {
  const { identity, navigation } = portfolioData
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const sectionIds = navigation.map((item) => item.href.replace('#', ''))
      const scrollPosition = window.scrollY + 140

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveId(sectionIds[i])
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navigation])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  const mobileSolid = scrolled || mobileOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 md:sticky md:border-b ${
        mobileSolid
          ? 'border-b border-[#FAF7F2]/15 bg-[#1B140F]/95'
          : 'border-b border-transparent bg-transparent'
      } md:border-[#DDD3C4] md:bg-[#FAF7F2]`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8 md:py-4 lg:px-12">
        {/* Identity / Monogram */}
        <a
          href="#home"
          className="group flex items-center gap-3 text-[#FAF7F2] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6C3A5] md:gap-3.5 md:text-[#231B17] md:focus-visible:ring-[#6B2D39]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-[#FAF7F2]/30 bg-[#1B140F]/35 font-serif text-xs tracking-wider text-[#FAF7F2] transition-colors duration-300 group-hover:border-[#D6C3A5] md:h-9 md:w-9 md:border-[#DDD3C4] md:bg-[#F3EDE3] md:text-sm md:text-[#231B17] md:group-hover:border-[#6B2D39]"
          >
            {identity.monogram}
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-base leading-none tracking-tight text-[#FAF7F2] md:text-lg md:text-[#231B17]">
              {identity.name}
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#D6C3A5] md:text-[10px] md:text-[#7E7164]">
              {identity.title}
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => {
              const targetId = item.href.replace('#', '')
              const isActive = activeId === targetId
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`editorial-link py-1 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#6B2D39]'
                        : 'text-[#4A3F38] hover:text-[#231B17]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#FAF7F2]/30 bg-[#1B140F]/25 text-[#FAF7F2] transition-colors hover:border-[#D6C3A5] md:hidden"
        >
          <span className="sr-only">
            {mobileOpen ? 'Close menu' : 'Open menu'}
          </span>
          <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
            <span
              className={`block h-px w-full bg-[#FAF7F2] transition-transform duration-300 ${
                mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-px w-full bg-[#FAF7F2] transition-transform duration-300 ${
                mobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#FAF7F2]/12 bg-[#1B140F] transition-all duration-300 md:hidden ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-5 py-4 sm:px-8">
          <ul className="flex flex-col divide-y divide-[#FAF7F2]/12">
            {navigation.map((item) => {
              const targetId = item.href.replace('#', '')
              const isActive = activeId === targetId
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`block py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                      isActive
                        ? 'text-[#D6C3A5]'
                        : 'text-[#FAF7F2]/85 hover:text-[#FAF7F2]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

import { useEffect, useState } from 'react'
import {
  workCategories,
  workGalleryItems,
  workGalleryMeta,
} from '../data/workGallery'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems =
    activeCategory === 'All'
      ? workGalleryItems
      : workGalleryItems.filter((item) => item.category === activeCategory)

  useEffect(() => {
    if (!selectedItem) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedItem(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedItem])

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[#DDD3C4] bg-[#FDFBF8]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading
            headingId="work-heading"
            number={workGalleryMeta.sectionNumber}
            title={workGalleryMeta.heading}
            subtitle={workGalleryMeta.subheading}
          />
        </Reveal>

        {/* Minimalist Category Filter */}
        <Reveal delayMs={60}>
          <div
            role="tablist"
            aria-label="Filter work by treatment category"
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#E7DFD3] pb-4"
          >
            {workCategories.map((category) => {
              const isSelected = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer pb-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#6B2D39] ${
                    isSelected
                      ? 'border-b border-[#6B2D39] text-[#6B2D39]'
                      : 'text-[#7E7164] hover:text-[#231B17]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Editorial 2-Column Work Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border border-[#DDD3C4] bg-[#F3EDE3] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B2D39]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#E7DFD3] pb-3">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B2D39]">
                    {item.category}
                  </span>
                  <span className="font-serif text-sm text-[#7E7164]">
                    Study {item.index}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-normal text-[#231B17] transition-colors duration-300 group-hover:text-[#6B2D39]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4A3F38]">
                  {item.focus}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B17]/80 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl border border-[#DDD3C4] bg-[#FAF7F2] p-5 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#E7DFD3] pb-4">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B2D39]">
                  {selectedItem.category} &middot; Study {selectedItem.index}
                </span>
                <h3
                  id="lightbox-title"
                  className="mt-1 font-serif text-2xl text-[#231B17]"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#DDD3C4] bg-[#FDFBF8] text-lg text-[#231B17] transition-colors hover:border-[#6B2D39] hover:text-[#6B2D39]"
              >
                &times;
              </button>
            </div>

            <div className="mt-5 aspect-[4/3] w-full overflow-hidden border border-[#DDD3C4] bg-[#F3EDE3]">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A3F38]">
              {selectedItem.focus}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

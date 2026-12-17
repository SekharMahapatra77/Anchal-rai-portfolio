import { useState } from 'react'
import { portfolioData } from '../data/portfolioData'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const INITIAL_FORM_STATE = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function Contact() {
  const { contact } = portfolioData
  const [formState, setFormState] = useState(INITIAL_FORM_STATE)
  const [botcheck, setBotcheck] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    if (status) setStatus(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Prevent duplicate submissions while a request is in flight
    if (isSubmitting) return

    // Honeypot check: silently ignore automated bot submissions
    if (botcheck) return

    const trimmedName = formState.name.trim()
    const trimmedEmail = formState.email.trim()
    const trimmedSubject = formState.subject.trim()
    const trimmedMessage = formState.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        text: 'Please complete your name, email address, and message.',
      })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      })
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    if (!accessKey) {
      setStatus({
        type: 'error',
        text: 'Contact delivery is not configured yet. Please set VITE_WEB3FORMS_ACCESS_KEY in your .env file.',
      })
      return
    }

    const composedMessage = trimmedSubject
      ? `Subject: ${trimmedSubject}\n\n${trimmedMessage}`
      : trimmedMessage

    setIsSubmitting(true)
    setStatus(null)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: composedMessage,
          subject: 'New Portfolio Inquiry - Anchal Rai',
          botcheck: false,
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok || !data?.success) {
        setStatus({
          type: 'error',
          text:
            data?.message ||
            'Unable to send your message right now. Please try again or email directly.',
        })
        return
      }

      setFormState(INITIAL_FORM_STATE)
      setBotcheck(false)
      setStatus({
        type: 'success',
        text: 'Thank you. Your inquiry has been sent and will be reviewed shortly.',
      })
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while sending your message. Please check your connection and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F3EDE3]/60"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading
            headingId="contact-heading"
            number={contact.sectionNumber}
            title={contact.heading}
            subtitle={contact.subheading}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editable Direct Contact Details */}
          <Reveal className="lg:col-span-5" delayMs={60}>
            <p className="text-sm leading-relaxed text-[#4A3F38] sm:text-[15px]">
              {contact.intro}
            </p>

            <dl className="mt-8 divide-y divide-[#DDD3C4] border-y border-[#DDD3C4]">
              {contact.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7E7164]">
                    {detail.label}
                  </dt>
                  <dd className="text-sm text-[#231B17]">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="editorial-link transition-colors hover:text-[#6B2D39]"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-[#4A3F38]">{detail.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right: Clean Client-Side Correspondence Form */}
          <Reveal className="lg:col-span-7" delayMs={110}>
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
              className="border border-[#DDD3C4] bg-[#FDFBF8] p-7 sm:p-10"
            >
              {/* Hidden honeypot field for basic spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(event) => setBotcheck(event.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#7E7164]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-2.5 w-full border-b border-[#DDD3C4] bg-transparent py-2.5 text-sm text-[#231B17] placeholder:text-[#7E7164]/60 focus:border-[#6B2D39] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#7E7164]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="mt-2.5 w-full border-b border-[#DDD3C4] bg-transparent py-2.5 text-sm text-[#231B17] placeholder:text-[#7E7164]/60 focus:border-[#6B2D39] focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#7E7164]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  disabled={isSubmitting}
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Professional inquiry"
                  className="mt-2.5 w-full border-b border-[#DDD3C4] bg-transparent py-2.5 text-sm text-[#231B17] placeholder:text-[#7E7164]/60 focus:border-[#6B2D39] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#7E7164]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="mt-2.5 w-full resize-y border-b border-[#DDD3C4] bg-transparent py-2.5 text-sm text-[#231B17] placeholder:text-[#7E7164]/60 focus:border-[#6B2D39] focus:outline-none disabled:opacity-60"
                />
              </div>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-5 border-l-2 bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed ${
                    status.type === 'error'
                      ? 'border-[#6B2D39] text-[#6B2D39]'
                      : 'border-[#6F513E] text-[#231B17]'
                  }`}
                >
                  {status.text}
                </p>
              )}

              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer border border-[#231B17] bg-[#231B17] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors duration-300 hover:border-[#6B2D39] hover:bg-[#6B2D39] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B2D39] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

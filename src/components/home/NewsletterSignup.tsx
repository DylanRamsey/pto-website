'use client'

import { Honeypot } from './Honeypot'
import { useFormPost } from './useFormPost'

export function NewsletterSignup({ heading }: { heading: string }) {
  const { status, error, onSubmit } = useFormPost('/api/forms/newsletter')

  return (
    <section className="border-b-[5px] border-pto-teal bg-pto-navy px-6 py-8 lg:py-9">
      <div className="mx-auto max-w-[800px] text-center">
        <h2 className="mx-auto max-w-[820px] text-[22px] leading-snug text-pto-cream lg:text-[30px]">{heading}</h2>
        {status === 'success' ? (
          <p className="mt-5 text-[18px] text-pto-cream" role="status">
            Thanks for subscribing! Watch your inbox for PTO news.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="relative mx-auto mt-5 flex max-w-[480px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Email"
              className="h-[44px] w-full rounded-[4px] bg-pto-cream px-3 text-[18px] text-black placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-pto-teal sm:w-[350px]"
            />
            <Honeypot />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="h-[44px] rounded-[4px] bg-pto-orange px-4 text-[18px] text-white transition hover:brightness-110 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Submit'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="mt-3 text-pto-cream" role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  )
}

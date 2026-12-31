'use client'

import { Honeypot } from './Honeypot'
import { useFormPost } from './useFormPost'

const inputClass =
  'mt-1 h-[50px] w-full rounded-[6px] bg-white px-3 text-[17px] text-black outline-none focus:ring-2 focus:ring-pto-navy'

function Field({ label, name, type = 'text', required, autoComplete, className = '' }: {
  label: string
  name: string
  type?: string
  required?: boolean
  autoComplete?: string
  className?: string
}) {
  return (
    <label className={`block ${className}`}>
      <span className="font-poppins text-[20px] font-semibold tracking-normal text-white lg:text-[24px]">{label}</span>
      <input name={name} type={type} required={required} autoComplete={autoComplete} className={inputClass} />
    </label>
  )
}

export function GetInvolved({ heading, text }: { heading: string; text?: string | null }) {
  const { status, error, onSubmit } = useFormPost('/api/forms/volunteer')

  return (
    <section id="get-involved" className="border-y-[5px] border-t-pto-teal-light border-b-pto-teal bg-pto-orange px-6 py-10 lg:py-12">
      <div className="mx-auto max-w-[1200px] text-center text-white">
        <h2 className="text-[40px] font-medium lg:text-[62px]">{heading}</h2>
        {text && <p className="mx-auto mt-3 max-w-[1210px] text-[17px] leading-snug lg:text-[22px]">{text}</p>}
      </div>

      {status === 'success' ? (
        <p className="mx-auto mt-10 max-w-[606px] rounded-[6px] bg-white/15 p-6 text-center text-[20px] text-white" role="status">
          Thank you! Someone from the PTO will be in touch soon.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="relative mx-auto mt-8 grid max-w-[606px] gap-x-10 gap-y-4 sm:grid-cols-2">
          <Field label="First Name" name="firstName" required autoComplete="given-name" />
          <Field label="Last Name" name="lastName" required autoComplete="family-name" />
          <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
          <Field label="Email" name="email" type="email" required autoComplete="email" />
          <Field label="Child’s Teacher’s Name?" name="teacherName" className="sm:col-span-2" />
          <label className="block sm:col-span-2">
            <span className="font-poppins text-[20px] font-semibold tracking-normal text-white lg:text-[24px]">
              Comments/Questions
            </span>
            <textarea name="comments" rows={3} className={`${inputClass} h-[98px] resize-y py-2`} />
          </label>
          <Honeypot />
          <div className="flex flex-col items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-2 rounded-[6px] bg-pto-teal px-10 py-1.5 font-poppins text-[24px] font-semibold tracking-normal text-white shadow-sm transition hover:brightness-105 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Submit'}
            </button>
            {status === 'error' && (
              <p className="rounded bg-white/15 px-3 py-1 text-white" role="alert">
                {error}
              </p>
            )}
          </div>
        </form>
      )}
    </section>
  )
}

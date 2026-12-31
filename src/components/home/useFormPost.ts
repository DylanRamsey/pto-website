'use client'

import { useState } from 'react'

export type FormStatus = 'idle' | 'sending' | 'success' | 'error'

/** POST a form's fields as JSON to `url`; tracks status and the error message. */
export function useFormPost(url: string) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong. Please try again.')
        setStatus('error')
        return
      }
      setStatus('success')
    } catch {
      setError('Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return { status, error, onSubmit }
}

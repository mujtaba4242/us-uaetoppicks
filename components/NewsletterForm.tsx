'use client'

import { FormEvent, useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError(false)

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (res.ok) {
        setMessage('✓ Check your email to confirm!')
        setEmail('')
      } else {
        setMessage('❌ Something went wrong. Try again.')
        setError(true)
      }
    } catch (err) {
      setMessage('❌ Error subscribing. Try again.')
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-600"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-yellow-400 text-black px-6 py-2 rounded font-bold hover:bg-yellow-500 disabled:opacity-50 transition"
        >
          {loading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {message && (
        <p className={`text-sm ${error ? 'text-red-600' : 'text-green-600'}`}>{message}</p>
      )}
    </form>
  )
}

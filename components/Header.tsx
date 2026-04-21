'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 bg-white border-b border-gray-200 z-50 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          US Top Picks
        </Link>

        <div className="hidden md:flex gap-8">
          <Link href="/reviews" className="text-gray-700 hover:text-blue-600 transition">
            Reviews
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
            About
          </Link>
        </div>

        <Link
          href="/newsletter"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Newsletter
        </Link>
      </nav>
    </header>
  )
}

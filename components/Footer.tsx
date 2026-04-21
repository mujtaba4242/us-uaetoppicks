import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-white mb-4">US Top Picks</h3>
            <p className="text-sm">Expert product reviews and buying guides for smart shoppers.</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/reviews" className="hover:text-white">Reviews</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/affiliate-disclosure" className="hover:text-white">Affiliate Disclosure</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Get weekly product recommendations.</p>
            <Link href="/newsletter" className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700">
              Subscribe
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-sm mb-4">
            <strong>Affiliate Disclosure:</strong> As an Amazon Associate, we earn from qualifying purchases.
          </p>
          <p className="text-center text-sm text-gray-500">
            © 2024 US Top Picks. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

'use client'

interface CTAButtonProps {
  productUrl: string
  productName: string
}

export default function CTAButton({ productUrl, productName }: CTAButtonProps) {
  const affiliateId = 'toppicks021-20'

  // Add affiliate tag to Amazon URL
  const addAffiliateTag = (url: string) => {
    if (url.includes('amazon.com') || url.includes('amazon')) {
      return `https://amazon.com/s?k=${encodeURIComponent(productName)}&tag=${affiliateId}`
    }
    return url
  }

  const finalUrl = addAffiliateTag(productUrl)

  return (
    <div className="my-8 flex flex-col items-center gap-4">
      <a
        href={finalUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          // Track affiliate click
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'affiliate_click', {
              product_name: productName,
              product_url: finalUrl,
            })
          }
        }}
        className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-700 transition"
      >
        Check Price on Amazon →
      </a>
      <p className="text-xs text-gray-500 text-center">
        As an Amazon Associate, we earn from qualifying purchases
      </p>
    </div>
  )
}

declare global {
  interface Window {
    gtag?: Function
  }
}

import NewsletterForm from "@/components/NewsletterForm";

export const metadata = {
  title: "Newsletter - US Top Picks",
  description: "Subscribe to get weekly product reviews and buying guides",
};

export default function NewsletterPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Get Weekly Reviews</h1>
        <p className="text-xl text-gray-600">
          Join thousands of smart shoppers getting expert product recommendations
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">What You'll Get</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">✓</span>
              <span>New product reviews every week</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">✓</span>
              <span>Honest comparisons and buying guides</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">✓</span>
              <span>Expert tips and product trends</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">✓</span>
              <span>Exclusive deals and early alerts</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">✓</span>
              <span>No spam or excessive emails</span>
            </li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <h3 className="font-bold mb-4">Subscribe Now</h3>
          <NewsletterForm />
        </div>

        <p className="text-sm text-gray-600 text-center">
          We respect your privacy. Unsubscribe at any time. We'll never spam you or share your email.
        </p>
      </div>

      <div className="mt-12 text-center text-gray-600">
        <p>
          Already subscribed? Check your inbox or{" "}
          <a href="mailto:hello@us.uaetoppicks.com" className="text-blue-600 hover:text-blue-800">
            contact us
          </a>
        </p>
      </div>
    </div>
  );
}

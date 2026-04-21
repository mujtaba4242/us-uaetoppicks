import Link from "next/link";

export const metadata = {
  title: "About US Top Picks",
  description: "Learn about our mission and approach to product reviews",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">About US Top Picks</h1>

      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p>
            We believe you deserve honest product reviews. In a world full of sponsored content and affiliate links masquerading as genuine recommendations, we're committed to cutting through the noise.
          </p>
          <p>
            Our mission is simple: help you make better purchasing decisions with unbiased, in-depth product reviews.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Our Approach</h2>
          <p>
            Every product we review is tested in real-world conditions. We don't rely on manufacturer specifications or marketing claims. Instead, we put products to the test, document our findings, and share both strengths and weaknesses.
          </p>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li>We test every product ourselves</li>
            <li>We disclose affiliate relationships clearly</li>
            <li>We don't accept payment for positive reviews</li>
            <li>We update reviews as products change</li>
            <li>We listen to reader feedback</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">How We Make Money</h2>
          <p>
            US Top Picks is supported through Amazon affiliate commissions. When you buy a product through our links, we earn a small commission. This doesn't increase the price you pay—it's built into Amazon's affiliate program.
          </p>
          <p>
            This model allows us to keep the site free and focused on quality reviews rather than chasing pageviews with clickbait.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Our Promise</h2>
          <p>
            We promise to always put your interests first. If a product doesn't live up to its hype, we'll tell you. If a cheaper alternative is better, we'll recommend it. And if we make a mistake, we'll correct it.
          </p>
        </section>

        <section className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-2">Want to Stay Updated?</h3>
          <p className="mb-4">Get new reviews and buying guides delivered to your inbox weekly.</p>
          <Link
            href="/newsletter"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Subscribe to Newsletter
          </Link>
        </section>
      </div>

      {/* Contact */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <p className="text-gray-700">
          Have a product you'd like us to review? Found an error in one of our reviews? Send us an email at{" "}
          <a href="mailto:hello@us.uaetoppicks.com" className="text-blue-600 hover:text-blue-800">
            hello@us.uaetoppicks.com
          </a>
        </p>
      </div>
    </div>
  );
}

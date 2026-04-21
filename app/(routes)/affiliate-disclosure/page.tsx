export const metadata = {
  title: "Affiliate Disclosure - US Top Picks",
  description: "How we make money and our affiliate disclosure",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Affiliate Disclosure</h1>

      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold mb-4">How We Make Money</h2>
          <p>
            US Top Picks is an affiliate-supported website. When you click on links to Amazon or other retailers on our site and make a purchase, we may earn a commission.
          </p>
          <p className="mt-4">
            <strong>Important:</strong> This does NOT increase the price you pay. You pay the same price whether you click through our link or go directly to the retailer. The commission is built into the retailer's affiliate program and doesn't come out of your pocket.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">How This Works</h2>
          <p>
            We partner with Amazon Associates, which is Amazon's affiliate program. When you buy a product after clicking one of our links:
          </p>
          <ol className="list-decimal list-inside space-y-2 mt-4">
            <li>Amazon tracks that you clicked through from our site</li>
            <li>You complete your purchase at the normal Amazon price</li>
            <li>Amazon credits a small percentage to our account</li>
            <li>We use this to fund the site and continue creating reviews</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Our Commitment</h2>
          <p>
            We're committed to transparency about our affiliate relationships. Here's what that means:
          </p>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li>We disclose affiliate relationships clearly</li>
            <li>We recommend products we genuinely believe in</li>
            <li>Commission rates don't affect our recommendations</li>
            <li>We'd recommend the same products even without affiliate links</li>
            <li>We update reviews to reflect the best current options</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">How We Choose Products</h2>
          <p>
            Our review process is straightforward and unbiased:
          </p>
          <ol className="list-decimal list-inside space-y-2 mt-4">
            <li>We select products to review based on reader interest</li>
            <li>We purchase and test products ourselves</li>
            <li>We document real-world performance and features</li>
            <li>We identify both strengths and weaknesses</li>
            <li>We provide honest recommendations</li>
          </ol>
        </section>

        <section className="bg-blue-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2">The FTC Connection</h3>
          <p className="text-sm">
            This website is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to amazon.com and affiliated sites. The prices and availability of products are accurate as of the date/time indicated and are subject to change.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Questions?</h2>
          <p>
            If you have questions about our affiliate relationships or how we choose products to review, please don't hesitate to reach out at{" "}
            <a href="mailto:hello@us.uaetoppicks.com" className="text-blue-600 hover:text-blue-800">
              hello@us.uaetoppicks.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

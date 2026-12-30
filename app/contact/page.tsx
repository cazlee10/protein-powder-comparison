import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Protein Powder Helper about a wrong price, a missing product, or a correction to a guide.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <div className="bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 mb-2">
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
            Corrections and questions
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            The useful emails are the ones that point at a specific listing: a price that
            has moved, a tub size that is wrong, a sweetener flag that does not match the
            label, or a product that should be added.
          </p>
          <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-500 mb-2">Email</p>
            <a
              href="mailto:caroline.proteinpowder@gmail.com"
              className="text-xl font-semibold text-indigo-700 hover:text-indigo-900"
            >
              caroline.proteinpowder@gmail.com
            </a>
          </div>
          <div className="mt-8 space-y-3 text-gray-700 leading-relaxed">
            <p>
              Include the product name as it appears in the{' '}
              <Link href="/products" className="text-indigo-700 font-medium">
                comparison table
              </Link>{' '}
              and, if you can, the retailer page you checked. That is enough to find the row.
            </p>
            <p>
              The site is aimed at shoppers in Australia. Prices are in Australian dollars.
              We read email during the week and use it to update the catalogue. It is not
              a customer-support desk for a brand, and we cannot change an order you placed
              with a retailer.
            </p>
            <p>
              For how the columns are calculated, see{' '}
              <Link href="/how-we-compare" className="text-indigo-700 font-medium">
                how we compare
              </Link>
              . For commercial links, see the{' '}
              <Link href="/disclosure" className="text-indigo-700 font-medium">
                affiliate disclosure
              </Link>
              .
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}

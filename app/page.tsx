import Link from 'next/link'
import type { Metadata } from 'next'
import { CategorySnapshot } from '@/components/products/CategorySnapshot'

export const metadata: Metadata = {
  title: 'Compare Australian protein powders by price and protein',
  description:
    'Protein Powder Helper compares protein powders sold in Australia by price per kilo, protein per dollar, kilojoules and artificial sweeteners.',
  alternates: { canonical: '/' },
}

const guides = [
  {
    href: '/guides/best-value-whey',
    title: 'Best value whey',
    text: 'Concentrate against isolate, using protein per dollar rather than the price printed on the tub.',
  },
  {
    href: '/guides/whey-vs-plant',
    title: 'Whey vs plant protein',
    text: 'What actually changes when you leave dairy: protein density, price, and who each category suits.',
  },
  {
    href: '/guides/no-artificial-sweeteners',
    title: 'No artificial sweeteners',
    text: 'How the sweetener flag works, and the products currently marked free of artificial sweeteners.',
  },
]

export default function HomePage() {
  return (
    <div className="bg-gray-50">
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 mb-3">
            Australia · prices in AUD
          </p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-900 max-w-3xl">
            Compare protein powders by what you actually pay for
          </h1>
          <p className="mt-5 text-lg text-gray-600 max-w-2xl">
            Tub prices hide the serving size. This site lines up Australian whey, plant,
            casein and protein-water listings by price per kilo, grams of protein per dollar,
            kilojoules and whether the label uses artificial sweeteners.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="px-5 py-3 rounded-lg bg-indigo-700 text-white font-semibold hover:bg-indigo-800"
            >
              Open the comparison table
            </Link>
            <Link
              href="/how-we-compare"
              className="px-5 py-3 rounded-lg border border-gray-300 text-gray-800 font-semibold hover:bg-gray-50"
            >
              How the numbers are calculated
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:border-indigo-300"
            >
              <h2 className="text-lg font-bold text-gray-900">{guide.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{guide.text}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <CategorySnapshot
            title="Highest protein per dollar in whey"
            categories={['Whey Concentrate', 'Whey Isolate']}
          />
          <CategorySnapshot
            title="Highest protein per dollar in vegan powders"
            categories={['Vegan']}
          />
        </div>

        <section className="mt-4 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900">What this site is</h2>
          <div className="mt-4 space-y-3 text-gray-700 leading-relaxed max-w-3xl">
            <p>
              Protein Powder Helper is an independent comparison project. The catalogue
              covers listings from Australian supplement brands and retailers, including
              Bulk Nutrients, Myprotein, VPA, Muscle Nation, Coles and others. Each row
              keeps the product photo, the price, the nutrition figures we use, and a link
              to the retailer listing.
            </p>
            <p>
              Read the method before you treat a sort order as a recommendation. The table
              does not score taste, mixability or third-party testing. Those still belong
              in your own decision. The guides explain how to use the figures, and the blog
              covers protein quality and sweeteners in more depth.
            </p>
            <p>
              <Link href="/about" className="font-medium text-indigo-700 hover:text-indigo-900">
                About the project
              </Link>
              {' · '}
              <Link href="/blog" className="font-medium text-indigo-700 hover:text-indigo-900">
                Blog
              </Link>
              {' · '}
              <Link href="/contact" className="font-medium text-indigo-700 hover:text-indigo-900">
                Contact
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Protein powder buying guides',
  description:
    'Guides for comparing whey, plant protein and artificial sweeteners using the Australian protein catalogue.',
  alternates: { canonical: '/guides' },
}

const guides = [
  {
    href: '/guides/best-value-whey',
    title: 'Best value whey in Australia',
    text: 'Why the tub price misleads, how concentrate and isolate differ on protein per dollar, and who each one suits.',
  },
  {
    href: '/guides/whey-vs-plant',
    title: 'Whey vs plant-based protein',
    text: 'Protein density, price, digestion and how to read a vegan blend against a whey listing.',
  },
  {
    href: '/guides/no-artificial-sweeteners',
    title: 'Protein powders without artificial sweeteners',
    text: 'What the sweetener flag includes, what it leaves out, and how to filter the table.',
  },
]

export default function GuidesPage() {
  return (
    <div className="bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 mb-2">
          Guides
        </p>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
          Buying guides
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          These pages explain how to use the comparison, then show the current top of
          the catalogue for that question. The figures update with the table. The method
          does not.
        </p>
        <ul className="mt-8 space-y-4">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="block bg-white border border-gray-200 rounded-xl p-5 hover:border-indigo-300"
              >
                <h2 className="text-xl font-bold text-gray-900">{guide.title}</h2>
                <p className="mt-2 text-gray-600">{guide.text}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-gray-700">
          The full list, with every category and every sort, is on the{' '}
          <Link href="/products" className="font-medium text-indigo-700">
            comparison table
          </Link>
          . The calculation behind each column is on{' '}
          <Link href="/how-we-compare" className="font-medium text-indigo-700">
            how we compare
          </Link>
          .
        </p>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import { useProducts } from '@/lib/hooks/useProducts'
import type { Product } from '@/lib/types/types'

function proteinPerDollar(product: Product) {
  if (!product.price_per_kg) return 0
  return (product.protein_per_100g * 10) / product.price_per_kg
}

export function CategorySnapshot({
  title,
  intro,
  categories,
  naturalOnly = false,
  limit = 5,
}: {
  title: string
  intro?: string
  categories?: string[]
  naturalOnly?: boolean
  limit?: number
}) {
  const { products, loading, error } = useProducts()

  if (loading) {
    return <p className="text-sm text-gray-500 my-6">Loading the current catalogue…</p>
  }

  if (error) {
    return <p className="text-sm text-red-600 my-6">The catalogue could not be loaded.</p>
  }

  const ranked = products
    .filter((product) => !categories || categories.includes(product.category))
    .filter((product) => !naturalOnly || product.is_natural)
    .filter((product) => product.price_per_kg > 0 && product.protein_per_100g > 0)
    .sort((a, b) => proteinPerDollar(b) - proteinPerDollar(a))
    .slice(0, limit)

  if (!ranked.length) {
    return (
      <p className="text-sm text-gray-500 my-6">
        No matching products are in the catalogue right now.
      </p>
    )
  }

  return (
    <section className="not-prose my-8">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      <p className="text-sm text-gray-500 mt-1 mb-4">
        {intro ??
          'Ranked by grams of protein per dollar from the live Australian catalogue. Prices are in AUD and change when retailers change theirs.'}
      </p>
      <ol className="divide-y divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">
        {ranked.map((product, index) => (
          <li key={product.id} className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-white items-center">
            <span className="text-sm font-semibold text-gray-400 w-4">{index + 1}</span>
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="h-16 w-16 object-contain bg-gray-50 rounded shrink-0"
              />
            ) : (
              <div className="h-16 w-16 bg-gray-100 rounded shrink-0" />
            )}
            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${product.id}`}
                className="font-semibold text-gray-900 hover:text-indigo-700"
              >
                {product.name}
              </Link>
              <p className="text-sm text-gray-500 truncate">
                {product.brand} · {product.category}
              </p>
            </div>
            <div className="text-right text-sm shrink-0">
              <p className="font-semibold text-gray-900">{proteinPerDollar(product).toFixed(1)} g/$</p>
              <p className="text-gray-500">${product.price_per_kg.toFixed(2)}/kg</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-sm mt-3">
        <Link href="/products" className="font-medium text-indigo-700 hover:text-indigo-900">
          Open the full comparison table
        </Link>
      </p>
    </section>
  )
}

import Link from 'next/link'

const groups = [
  {
    title: 'Compare',
    links: [
      { href: '/products', label: 'Protein comparison table' },
      { href: '/guides', label: 'Buying guides' },
      { href: '/guides/best-value-whey', label: 'Best value whey' },
      { href: '/guides/whey-vs-plant', label: 'Whey vs plant protein' },
      { href: '/guides/no-artificial-sweeteners', label: 'No artificial sweeteners' },
    ],
  },
  {
    title: 'The site',
    links: [
      { href: '/about', label: 'About' },
      { href: '/how-we-compare', label: 'How we compare' },
      { href: '/blog', label: 'Blog' },
      { href: '/chat', label: 'Ask the assistant' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { href: '/disclosure', label: 'Affiliate disclosure' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/donate', label: 'Support the site' },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-white mb-3">{group.title}</h2>
              <ul className="space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-gray-400 max-w-3xl">
          Independent Australian comparison of protein powder prices and nutrition panels.
          Rankings use the published price and macro figures in our catalogue. They are not a
          taste test and they are not medical advice.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          <a className="hover:text-white" href="mailto:caroline.proteinpowder@gmail.com">
            caroline.proteinpowder@gmail.com
          </a>
        </p>
      </div>
    </footer>
  )
}

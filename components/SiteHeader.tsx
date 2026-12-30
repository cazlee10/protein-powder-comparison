import Link from 'next/link'

const links = [
  { href: '/products', label: 'Compare' },
  { href: '/guides', label: 'Guides' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export default function SiteHeader() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-black tracking-tight text-gray-900 shrink-0">
          Protein Powder Helper
        </Link>
        <nav className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm font-medium text-gray-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-gray-900">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

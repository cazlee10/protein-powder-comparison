import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/content/Article'

export const metadata: Metadata = {
  title: 'Affiliate disclosure',
  description:
    'How commercial links work on Protein Powder Helper, and what they do not change in the comparison.',
  alternates: { canonical: '/disclosure' },
}

export default function DisclosurePage() {
  return (
    <Article kicker="Disclosure" title="Affiliate disclosure">
      <p>
        Protein Powder Helper compares protein powders sold in Australia. Some links from
        this site to a retailer or brand may be affiliate links. If you buy through one
        of those links, we may earn a commission. You do not pay a higher price because
        of that.
      </p>
      <p>
        A commission does not decide the order of the table. Ranks come from the price
        and nutrition figures described on the <Link href="/how-we-compare">method page</Link>.
        A product with no commercial link can outrank a product that has one. We do not
        sell a “best” badge, and a paid placement would be labelled as advertising rather
        than mixed into the value sort.
      </p>
      <p>
        Not every outbound link earns a commission. Some rows point at a supermarket or
        a brand shop because that is where the listing and the photo came from. The
        comparison note on each product page is still worth reading before you leave.
      </p>
      <p>
        Product photos are the images supplied with those listings. We use them so you
        can recognise the tub. They remain the property of their owners.
      </p>
      <p>
        If you think a link, a price, or a label is wrong, email{' '}
        <a href="mailto:caroline.proteinpowder@gmail.com">caroline.proteinpowder@gmail.com</a>.
      </p>
    </Article>
  )
}

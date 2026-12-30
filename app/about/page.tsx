import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/content/Article'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Protein Powder Helper is an independent Australian project that compares protein powder prices and nutrition panels.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <Article kicker="About" title="An independent protein price comparison">
      <p>
        Protein Powder Helper helps people in Australia compare protein powders on the
        numbers that change the real cost: the price of the tub, how much powder is in it,
        how much protein is in 100 grams, and how many kilojoules come with that protein.
      </p>
      <p>
        The catalogue is maintained from public retailer and brand listings. A typical
        snapshot includes whey concentrate, whey isolate, vegan blends, casein, collagen,
        protein water and a handful of mass gainers and dessert-style proteins. Brands
        you will see include Bulk Nutrients, Myprotein, VPA, Muscle Nation, Amino Z,
        Coles house brands and others. The list changes as products are added or dropped.
      </p>
      <h2>What we do not claim</h2>
      <p>
        This is not a lab, a clinic or a brand. We do not taste every tub, and we do not
        present a sort order as a personal review. A product at the top of “protein per
        dollar” is the most protein for the price in that view of the catalogue. It can
        still mix badly, taste bad, or sit outside your diet.
      </p>
      <p>
        Nothing on the site is medical, dietary or training advice. If you are choosing
        a product around an allergy, a medical condition, or a competition drug-testing
        program, use the manufacturer’s label and a qualified professional.
      </p>
      <h2>Who runs it</h2>
      <p>
        The site is run as a small independent project. Questions, corrections and broken
        listings go to{' '}
        <a href="mailto:caroline.proteinpowder@gmail.com">caroline.proteinpowder@gmail.com</a>.
        If a price or a macro on the table is wrong, that email is the fastest way to get
        it checked.
      </p>
      <p>
        Some links to retailers may be commercial. When they are, the ranking method does
        not change. Read the <Link href="/disclosure">affiliate disclosure</Link> and the{' '}
        <Link href="/how-we-compare">comparison method</Link> before you rely on a row.
      </p>
    </Article>
  )
}

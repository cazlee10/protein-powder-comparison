import type { Metadata } from 'next'
import Link from 'next/link'
import { Article } from '@/components/content/Article'

export const metadata: Metadata = {
  title: 'How we compare protein powders',
  description:
    'How Protein Powder Helper calculates price per kilo, protein per dollar, kilojoules per 100 grams and the artificial sweetener flag.',
  alternates: { canonical: '/how-we-compare' },
}

export default function HowWeComparePage() {
  return (
    <Article kicker="Method" title="How the comparison is calculated">
      <p>
        Every product in the table is stored with a name, brand, photo, retail price in
        Australian dollars, tub weight, protein per 100 grams, serving size, kilojoules
        per serving, a category, and a yes/no flag for artificial sweeteners. The columns
        you sort are calculated from those fields. Updated 29 December 2026.
      </p>
      <h2>Price per kilo</h2>
      <p>
        Price per kilo is the retail price divided by the tub weight in kilograms. A
        900 gram tub and a 1.2 kilogram tub can carry similar sticker prices and very
        different prices per kilo. The table shows both the sticker price and the per-kilo
        price so you can see which figure moved the rank.
      </p>
      <h2>Protein per dollar</h2>
      <p>
        Grams of protein per dollar are calculated as protein per 100 grams, times 10,
        divided by the price per kilo. Multiplying by 10 turns “per 100 grams” into “per
        kilogram”, which lines up with the per-kilo price. Sorting this column descending
        puts the most protein for the money at the top.
      </p>
      <p>
        This figure follows protein density and price. It does not follow amino-acid
        score, leucine, added collagen, or whether the protein is a blend padded with
        cheaper powder. Use the category filter when you want whey isolate compared with
        whey isolate, not with a mass gainer.
      </p>
      <h2>Kilojoules</h2>
      <p>
        Kilojoules per 100 grams are the kilojoules per serving, divided by the serving
        size in grams, times 100. Kilojoules per gram of protein are that 100 gram figure
        divided by protein per 100 grams. A lower number means less energy sitting next
        to each gram of protein. People cutting often sort this way. People who want a
        mass gainer should not.
      </p>
      <h2>Artificial sweeteners</h2>
      <p>
        The Artificial Sweeteners column is a yes/no flag taken from the product listing
        we store. “No” means the listing is marked free of artificial sweeteners. It does
        not mean every ingredient is otherwise unprocessed, and it does not mean the
        product is unsweetened. Stevia, monk fruit, sugar and flavourings can still be
        present. “Yes” means the listing is marked as containing artificial sweeteners
        such as sucralose or acesulfame K. The flag is only as good as the label it was
        taken from.
      </p>
      <h2>What a row does not include</h2>
      <ul>
        <li>Taste, mixability, or texture</li>
        <li>Independent laboratory tests for protein content</li>
        <li>Informed-sport or batch testing</li>
        <li>Subscription discounts, which change the real price if you buy that way</li>
        <li>Shipping, which matters more on a single small tub than on a bulk bag</li>
      </ul>
      <p>
        Clicking the product name opens our note for that listing, with the photo and the
        same figures. “Retailer listing” opens the shop in a new tab. Prices on the shop
        can move before the catalogue does. If you spot a stale price, use the{' '}
        <Link href="/contact">contact page</Link>.
      </p>
      <p>
        The <Link href="/products">comparison table</Link> is the full list. The{' '}
        <Link href="/guides">guides</Link> show how to read a category before you buy.
      </p>
    </Article>
  )
}

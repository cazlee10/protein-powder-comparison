import type { Metadata } from 'next'
import { Article } from '@/components/content/Article'

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'What Protein Powder Helper collects: mailing list emails, site analytics, and advertising measurement.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <Article kicker="Privacy" title="Privacy">
      <p>This notice describes the personal information Protein Powder Helper handles. Updated 29 December 2026.</p>
      <h2>Mailing list</h2>
      <p>
        If you join the mailing list, we store the email address you submit so we can
        send occasional notes about catalogue updates and buying guides. We do not sell
        that list. You can ask to be removed by emailing{' '}
        <a href="mailto:caroline.proteinpowder@gmail.com">caroline.proteinpowder@gmail.com</a>.
      </p>
      <h2>Analytics and advertising</h2>
      <p>
        The site uses Vercel Analytics and Ahrefs Analytics to understand which pages
        are visited. Those tools receive technical data such as the page URL, a coarse
        location, and the browser type. The site also loads a Google AdSense script.
        Google may use cookies to measure or personalise ads where an ad unit is shown.
        You can control advertising cookies in your browser and via Google’s ad settings.
      </p>
      <h2>Retailer links and the assistant</h2>
      <p>
        When you open a retailer listing, that site has its own privacy notice. Questions
        you type into the protein assistant are sent to our server so a reply can be
        generated from the catalogue. Do not include passwords, payment details, or
        health information you would not want processed that way.
      </p>
      <h2>Contact</h2>
      <p>
        Emails you send us are used to answer you and, where relevant, to correct a
        listing. The operator is in Australia. For access or deletion requests, use the
        same address as above.
      </p>
    </Article>
  )
}

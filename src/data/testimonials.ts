// Client testimonials. The full quote shows on the home page; `excerpts` are short
// pull-quotes for other pages, keyed by where they fit. Keep wording verbatim.
// `site`: the client's site; `npm run shots` screenshots it to
// public/images/clients/<slug>.webp (only with the client's OK).

export type ExcerptPlace = 'websites' | 'about' | 'rescue';

export interface Testimonial {
  paragraphs: string[];
  author: string;
  context?: string;
  date: string; // YYYY-MM-DD, when received
  site?: { slug: string; url: string; label: string };
  excerpts?: Partial<Record<ExcerptPlace, string>>;
}

export const testimonials: Testimonial[] = [
  {
    paragraphs: [
      'I’ve had the pleasure of working with John for over a decade, and he has created all of my websites along the way. His work is consistently beautiful, thoughtful, and expertly executed.',
      'He’s incredibly fast, efficient, and always up to date on the latest technology and web innovations, bringing fresh knowledge and expertise to every project. On top of that, he’s genuinely kind and an absolute delight to work with.',
      'John has made my life so much easier, and I couldn’t recommend him more highly. If I could give him a thousand stars, I would!',
    ],
    author: 'Wendra Lynne',
    context: 'Client for over a decade',
    date: '2026-12-02',
    site: { slug: 'wendra-lynne', url: 'https://www.wendra-lynne.com/', label: 'wendra-lynne.com' },
    excerpts: {
      websites:
        'His work is consistently beautiful, thoughtful, and expertly executed. If I could give him a thousand stars, I would!',
      about: 'He’s genuinely kind and an absolute delight to work with.',
      rescue:
        'Always up to date on the latest technology and web innovations, bringing fresh knowledge and expertise to every project.',
    },
  },
];

/** First testimonial with an excerpt for this page, or undefined. */
export function pullQuoteFor(place: ExcerptPlace) {
  const t = testimonials.find((x) => x.excerpts?.[place]);
  return t && { quote: t.excerpts![place]!, author: t.author, site: t.site };
}

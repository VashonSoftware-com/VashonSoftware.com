// Client testimonials, shown on the home page.
// Keep each quote verbatim as the client sent it; one string per paragraph.

export interface Testimonial {
  paragraphs: string[];
  author: string;
  context?: string;
  date: string; // YYYY-MM-DD, when received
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
  },
];

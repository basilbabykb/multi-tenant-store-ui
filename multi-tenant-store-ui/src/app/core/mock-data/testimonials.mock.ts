export interface Testimonial {
  tenantId: string;
  quote: string;
  author: string;
}

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    tenantId: 'tenant-aurora',
    quote: 'My new laptop arrived faster than expected and the battery life is exactly as advertised. Genuinely great value.',
    author: 'Priya S., verified buyer'
  },
  {
    tenantId: 'tenant-bloom',
    quote: 'The linen dress fits perfectly and the fabric feels so much nicer than I expected for the price. Ordering another one.',
    author: 'Maya T., verified buyer'
  },
  {
    tenantId: 'tenant-rani',
    quote: 'The jhumka earrings were even more stunning in person, and they arrived so quickly for something handmade. Already ordered a second pair.',
    author: 'Chloe M., verified buyer'
  }
];

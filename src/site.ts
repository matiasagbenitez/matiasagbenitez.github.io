/**
 * Personal data. Optional links stay hidden until they are filled in,
 * so the site never shows a placeholder.
 */
export const site = {
  name: 'Matías A. Benítez',
  url: 'https://matiasagbenitez.github.io',
  /** e.g. 'Posadas'. Without it the header shows only "Argentina". */
  city: undefined as string | undefined,
  github: 'https://github.com/matiasagbenitez',
  linkedin: 'https://www.linkedin.com/in/matiasagbenitez' as string | undefined,
  email: 'matiasagbenitez@gmail.com' as string | undefined,
  /** International format, digits only, as wa.me expects it. */
  whatsapp: '5493743489088' as string | undefined,
  /** Path under public/, e.g. '/cv.pdf'. Drop the file in public/ first. */
  cv: undefined as string | undefined,
};

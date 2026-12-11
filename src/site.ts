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
  /** Résumé per language, served from public/cv/. */
  cv: { es: '/cv/CV-Benitez-Matias-es.pdf', en: '/cv/CV-Benitez-Matias-en.pdf' } as Record<'es' | 'en', string> | undefined,
};

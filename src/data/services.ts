// One entry per service, edited through /keystatic (src/content/services/<slug>.json).
export interface Section {
  heading: string;
  paragraphs: string[];
  bullets: string[];
  items: { title: string; text: string }[];
  itemsStyle: 'list' | 'steps';
  note: string;
}

interface Entry {
  name: string;
  shortName: string;
  // Two lines for the home page cards, split with |
  cardTitle: string;
  order: number;
  status: 'available' | 'upcoming';
  badge: string;
  homeSummary: string;
  cardLink: string;
  summary: string;
  highlights: string[];
  seo: { title: string; description: string };
  eyebrow: string;
  heading: string;
  intro: string[];
  sections: Section[];
  howItWorks?: { heading: string; items: { title: string; text: string }[]; note: string };
  testimonial: '' | 'tom' | 'donna';
  showLegacyLink: boolean;
  gallery: { heading: string; link: string; items: { photo: { src: string; alt: string }; caption: string }[] };
  faqs: { question: string; answer: string }[];
  ctaButton: string;
}

export interface Service extends Entry {
  slug: string;
  href: string;
}

const files = import.meta.glob<Entry>('../content/services/*.json', { eager: true, import: 'default' });

export const services: Service[] = Object.entries(files)
  .map(([path, entry]) => {
    const slug = path.split('/').pop()!.replace('.json', '');
    return { ...entry, slug, href: `/services/${slug}/` } as Service;
  })
  .sort((a, b) => a.order - b.order);

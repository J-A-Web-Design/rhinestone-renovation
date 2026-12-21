// One entry per service, edited through /keystatic (src/content/services/<slug>.json).
interface Entry {
  name: string;
  shortName: string;
  // Two lines for the home page cards, split with |
  cardTitle: string;
  order: number;
  status: 'available' | 'upcoming';
  summary: string;
  townLine: string;
  heroText: string;
  included: string[];
  includedNote: string;
  who: string[];
  faqs: { question: string; answer: string }[];
  seoDescription: string;
}

export interface Service extends Entry {
  slug: string;
  href: string;
}

const files = import.meta.glob<Entry>('../content/services/*.json', { eager: true, import: 'default' });

export const services: Service[] = Object.entries(files)
  .map(([path, entry]) => {
    const slug = path.split('/').pop()!.replace('.json', '');
    return { ...entry, slug, href: `/services/${slug}/` };
  })
  .sort((a, b) => a.order - b.order);

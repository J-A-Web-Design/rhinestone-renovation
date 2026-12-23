// One entry per town, edited through /keystatic (src/content/towns/<slug>.json).
// All towns share one template (src/content/townTemplate.json).
interface Entry {
  name: string;
  order: number;
  intro: string;
  heroPhoto?: { src: string; alt: string };
  localDetail: string;
  nearby: string[];
}

export interface Town extends Entry {
  slug: string;
  href: string;
}

const files = import.meta.glob<Entry>('../content/towns/*.json', { eager: true, import: 'default' });

export const townList: Town[] = Object.entries(files)
  .map(([path, entry]) => {
    const slug = path.split('/').pop()!.replace('.json', '');
    return { ...entry, slug, href: `/service-areas/${slug}/` };
  })
  .sort((a, b) => a.order - b.order);

export const townBySlug = (slug: string) => townList.find((town) => town.slug === slug);

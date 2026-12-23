// A plain summary of the site for AI tools, built from the same data as the pages
import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { townList } from '../data/towns';
import { business } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const link = (name: string, path: string) => `- [${name}](${new URL(path, site).href})`;
  const text = [
    `# ${business.name}`,
    '',
    '> Female-founded Calgary company for interior renovations, construction cleaning and deficiency walkthroughs. Proudly serving Calgary and surrounding communities.',
    '',
    `- Based in: ${business.base}`,
    `- Areas served: ${townList.map((town) => town.name).join(', ')}`,
    '',
    '## Services',
    ...services.map((service) => `${link(service.name, service.href)}: ${service.summary}`),
    '',
    '## More',
    link('All services', '/services/'),
    link('Service areas', '/service-areas/'),
    link('About', '/about/'),
    link('Projects', '/projects/'),
    link('Work with us', '/work-with-us/'),
    link('FAQ', '/faq/'),
    link('Contact', '/contact/'),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};

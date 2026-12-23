// The words on every page. They live in src/content/*.json and are edited in /keystatic.
// Text can hold {tokens} such as {town}. Bracketed text like [PHONE NUMBER] marks a detail still waiting on the client.
import home from '../content/home.json';
import servicesPage from '../content/servicesPage.json';
import areasPage from '../content/areasPage.json';
import about from '../content/about.json';
import projects from '../content/projects.json';
import contact from '../content/contact.json';
import shared from '../content/shared.json';
import townTemplate from '../content/townTemplate.json';
import workWithUs from '../content/workWithUs.json';
import joinTeam from '../content/joinTeam.json';
import roster from '../content/roster.json';
import bid from '../content/bid.json';
import faq from '../content/faq.json';
import { business } from './site';

export { home, servicesPage, areasPage, about, projects, contact, shared, townTemplate, workWithUs, joinTeam, roster, bid, faq };

const tokens: Record<string, string> = {
  phone: business.phone,
  email: business.email,
  name: business.name,
};

/** Puts the values into {tokens}. A token it does not know is left as it is. */
export const fill = (text: string, extra: Record<string, string> = {}) =>
  text.replace(/\{(\w+)\}/g, (match, key) => extra[key] ?? tokens[key] ?? match);

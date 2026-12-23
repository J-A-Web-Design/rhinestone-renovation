// Business details. Edit them in /keystatic under "Business details".
import settings from '../content/settings.json';

export const business = {
  name: settings.name,
  shortName: settings.shortName,
  base: settings.base,
  phone: settings.phone,
  email: settings.email,
  footerBlurb: settings.footerBlurb,
  serviceArea: settings.serviceArea,
  hours: settings.hours,
  social: settings.social,
  legacy: { label: settings.legacyLabel, url: settings.legacyUrl },
  founderLinkedIn: settings.founderLinkedIn,
};

export const phoneHref = `tel:+1${business.phone.replace(/\D/g, '')}`;

// Inquiry links. The contact page reads ?type= and ?town= to preselect the form.
// TODO: when /invite-us-to-bid/ and /work-with-us/ exist, point bid and work at them.
export const inquiry = {
  quote: '/contact/?type=quote#inquiry-form',
  bid: '/contact/?type=bid#inquiry-form',
  safety: '/contact/?type=safety#inquiry-form',
  work: '/contact/',
  quoteIn: (town: string) => `/contact/?type=quote&town=${encodeURIComponent(town)}#inquiry-form`,
};

export const inquiryTypes = [
  { value: 'quote', label: 'Request a quote' },
  { value: 'bid', label: 'Bid invitation' },
  { value: 'safety', label: 'Health and safety consulting (register interest)' },
  { value: 'general', label: 'General question' },
];

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/contact/', label: 'Contact' },
];

/** Social profiles that have an address. The others stay out until Brooke sends the link. */
export const socialLinks = business.social.filter((item) => item.url);

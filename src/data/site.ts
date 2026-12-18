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
};

// Inquiry links. The contact page reads ?type= and ?town= to preselect the form.
export const inquiry = {
  quote: '/contact/?type=quote',
  bid: '/contact/?type=bid',
  partner: '/contact/?type=partnership',
  quoteIn: (town: string) => `/contact/?type=quote&town=${encodeURIComponent(town)}`,
};

export const inquiryTypes = [
  { value: 'general', label: 'General inquiry' },
  { value: 'quote', label: 'Quote request' },
  { value: 'bid', label: 'Bid invitation' },
  { value: 'partnership', label: 'Partnership inquiry' },
];

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/contact/', label: 'Contact' },
];

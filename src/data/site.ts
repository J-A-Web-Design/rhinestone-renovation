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
export const inquiry = {
  quote: '/contact/?type=quote#inquiry-form',
  bid: '/invite-us-to-bid/',
  team: '/work-with-us/join-the-team/',
  roster: '/work-with-us/rhinestone-roster/',
  safety: '/contact/?type=safety#inquiry-form',
  work: '/work-with-us/',
  quoteIn: (town: string) => `/contact/?type=quote&town=${encodeURIComponent(town)}#inquiry-form`,
};

export const inquiryTypes = [
  { value: 'quote', label: 'Request a quote' },
  { value: 'safety', label: 'Health and safety consulting (register interest)' },
  { value: 'general', label: 'General question' },
];

export const navLinks: { href: string; label: string; menu?: 'services' }[] = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services', menu: 'services' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/work-with-us/', label: 'Work With Us' },
  { href: '/contact/', label: 'Contact' },
];

/** Social profiles that have an address. The others stay out until Brooke sends the link. */
export const socialLinks = business.social.filter((item) => item.url);

// The questions on the team, roster and bid forms. Their wording is part of the form, not the page copy.
import { townList } from './towns';

export interface Field {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'date' | 'select' | 'textarea' | 'file';
  options?: string[];
  autocomplete?: string;
  wide?: boolean;
}

const towns = [...townList.map((town) => town.name), 'Another community'];

export const teamFields: Field[] = [
  { name: 'name', label: 'Name', autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel' },
  { name: 'town', label: 'Town', type: 'select', options: towns },
  { name: 'experience', label: 'Your experience', type: 'textarea' },
  { name: 'availability', label: 'Availability' },
  { name: 'resume', label: 'Résumé (upload)', type: 'file' },
  { name: 'note', label: 'A short note', type: 'textarea' },
];

export const rosterFields: Field[] = [
  { name: 'name', label: 'Name', autocomplete: 'name' },
  { name: 'business', label: 'Business name', autocomplete: 'organization' },
  { name: 'trade', label: 'Trade' },
  { name: 'town', label: 'Town', type: 'select', options: towns },
  { name: 'years', label: 'Years of experience' },
  { name: 'licensing', label: 'Licensing' },
  { name: 'insurance', label: 'Insurance and WCB coverage', type: 'select', options: ['Yes', 'No'] },
  { name: 'online', label: 'Website or Instagram' },
  { name: 'note', label: 'A short note', type: 'textarea' },
  { name: 'photos', label: 'Photos of your work (upload)', type: 'file' },
];

export const bidFields: Field[] = [
  { name: 'name', label: 'Your name', autocomplete: 'name' },
  { name: 'company', label: 'Company', autocomplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel' },
  { name: 'project', label: 'Project name' },
  { name: 'location', label: 'Project location' },
  { name: 'contractor', label: 'Contractor and designated project contact' },
  { name: 'size', label: 'Project size, square footage and unit count' },
  { name: 'scope', label: 'Detailed scope of work', type: 'textarea' },
  { name: 'schedule', label: 'Anticipated construction schedule' },
  { name: 'mobilization', label: 'Mobilization and completion requirements' },
  { name: 'requirements', label: 'Insurance, WCB and health and safety requirements', type: 'textarea' },
  { name: 'terms', label: 'Contract terms and payment conditions', type: 'textarea' },
  { name: 'deadline', label: 'Tender submission deadline', type: 'date' },
  { name: 'documents', label: 'Tender documents, drawings and specifications (upload)', type: 'file' },
];

// Netlify Forms limits one submission to a few megabytes. The documentation figure is not stable,
// so we state the lower of the figures Netlify has published (6 MB) and check it in the browser.
export const uploadLimitNote = 'Attach up to 6 MB in total. For larger files, email them to us.';

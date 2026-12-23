// The editor at /keystatic. Every page's words, the service pages, the town pages and each photo are edited here.
import { collection, config, fields, singleton } from '@keystatic/core';

const image = (label: string) =>
  fields.object(
    {
      src: fields.image({ label: 'Image', directory: 'src/assets/photos', publicPath: '/src/assets/photos/' }),
      alt: fields.text({
        label: 'Alt text',
        description: 'Say what is in the picture, for people who cannot see it.',
        multiline: true,
      }),
    },
    { label },
  );

const text = (label: string, description?: string) => fields.text({ label, description });
const long = (label: string, description?: string) => fields.text({ label, description, multiline: true });
const list = (label: string, itemLabel: string) =>
  fields.array(fields.text({ label: itemLabel }), { label, itemLabel: (props) => props.value || itemLabel });
const titled = (label: string) =>
  fields.array(fields.object({ title: text('Title'), text: long('Text') }), {
    label,
    itemLabel: (props) => props.fields.title.value || 'Item',
  });
const questions = (label: string) =>
  fields.array(fields.object({ question: text('Question'), answer: long('Answer') }), {
    label,
    itemLabel: (props) => props.fields.question.value || 'New question',
  });
const seo = (label = 'Search results') =>
  fields.object(
    {
      title: text('Browser tab and search title', 'Keep it under about 60 characters.'),
      description: long('Search result description', 'Keep it under about 160 characters.'),
    },
    { label },
  );
const links = (label: string) =>
  fields.array(fields.object({ label: text('Link text'), href: text('Address') }), {
    label,
    itemLabel: (props) => props.fields.label.value || 'Link',
  });
const rows = (label: string) =>
  fields.array(fields.object({ label: text('Label'), time: text('Time') }), { label, itemLabel: (props) => props.fields.label.value || 'Row' });
const captioned = (label: string) =>
  fields.array(fields.object({ photo: image('Photo'), caption: text('Caption') }), {
    label,
    itemLabel: (props) => props.fields.caption.value.slice(0, 40) || 'Photo',
  });
const TOWN_TOKENS = 'Write {town} where the town name goes.';

export default config({
  // On your computer changes save straight to the files. On the live site you sign in
  // through Keystatic Cloud, and each save is committed to the repository.
  // TODO: set the Keystatic Cloud project for Rhinestone before the first deploy.
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'Rhinestone' },
    navigation: {
      Pages: ['home', 'servicesPage', 'about', 'projects', 'contact', 'areasPage'],
      'Service pages': ['services'],
      'Town pages': ['towns', 'townTemplate'],
      'On every page': ['shared'],
      Business: ['settings'],
    },
  },
  collections: {
    services: collection({
      label: 'Service pages',
      path: 'src/content/services/*',
      slugField: 'name',
      format: { data: 'json' },
      columns: ['name', 'status'],
      schema: {
        name: fields.slug({ name: { label: 'Service name' }, slug: { label: 'Page address' } }),
        shortName: text('Short name'),
        cardTitle: text('Title on the home page cards', 'Two lines, split with a | where the line breaks. For example: Construction|cleaning.'),
        order: fields.integer({ label: 'Order in lists', validation: { min: 1 } }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Available', value: 'available' },
            { label: 'Upcoming', value: 'upcoming' },
          ],
          defaultValue: 'available',
        }),
        badge: text('Status badge', 'For example: Coming April 2027. Leave empty for none.'),
        homeSummary: long('Text on the home page card'),
        cardLink: text('Link text on the home page card'),
        summary: long('One line on the Services page and town pages'),
        seo: seo(),
        eyebrow: text('Page label (the only h1)', 'Include the main search words, for example: Construction cleaning in Calgary.'),
        heading: text('Large line under the label'),
        intro: list('Opening paragraphs', 'Paragraph'),
        sections: fields.array(
          fields.object({
            heading: text('Heading'),
            paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), { label: 'Paragraphs', itemLabel: (props) => props.value.slice(0, 40) || 'Paragraph' }),
            bullets: list('Bullet list', 'Item'),
            items: titled('Titled items'),
            itemsStyle: fields.select({
              label: 'How to show the titled items',
              options: [
                { label: 'Checklist', value: 'list' },
                { label: 'Steps in order, joined by arrows', value: 'steps' },
              ],
              defaultValue: 'list',
            }),
            note: long('Paragraph after the lists'),
          }),
          { label: 'Sections', itemLabel: (props) => props.fields.heading.value || 'Section' },
        ),
        testimonial: fields.select({
          label: 'Client recommendation',
          options: [
            { label: 'None', value: '' },
            { label: 'Tom', value: 'tom' },
            { label: 'Donna', value: 'donna' },
          ],
          defaultValue: '',
        }),
        showLegacyLink: fields.checkbox({ label: 'Show the link to the legacy tile portfolio' }),
        gallery: fields.object(
          { heading: text('Heading'), link: text('Link text to the Projects page'), items: captioned('Photos') },
          { label: 'Photo gallery (optional)' },
        ),
        faqs: questions('Questions for this service'),
        ctaButton: text('Button at the bottom of the page'),
      },
    }),
    towns: collection({
      label: 'Town pages',
      path: 'src/content/towns/*',
      slugField: 'name',
      format: { data: 'json' },
      columns: ['name', 'order'],
      schema: {
        name: fields.slug({ name: { label: 'Town name' }, slug: { label: 'Page address', description: 'For example high-river gives /service-areas/high-river/.' } }),
        order: fields.integer({ label: 'Order in lists', validation: { min: 1 } }),
        intro: long('Opening paragraph for this town'),
        localDetail: long('Local detail (optional)', 'A real project, quote or local detail. Leave empty to show nothing.'),
        nearby: fields.array(fields.relationship({ label: 'Town', collection: 'towns', validation: { isRequired: true } }), {
          label: 'Nearby towns',
          itemLabel: (props) => props.value ?? 'Choose a town',
          validation: { length: { min: 1, max: 4 } },
        }),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: 'Business details',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        name: text('Business name'),
        shortName: text('Short name'),
        base: text('Base', 'For example: Calgary, Alberta.'),
        phone: text('Phone'),
        email: text('Email'),
        footerBlurb: text('Line under the footer logo'),
        serviceArea: text('Service area line'),
        hours: list('Hours', 'Line'),
        social: fields.array(fields.object({ label: text('Network'), handle: text('Name or handle'), url: text('Address', 'Leave empty until the link is known. It stays off the site until then.') }), {
          label: 'Social profiles',
          itemLabel: (props) => props.fields.label.value || 'Profile',
        }),
        legacyLabel: text('Legacy portfolio link text'),
        legacyUrl: text('Legacy portfolio address'),
        founderLinkedIn: text("Brooke's LinkedIn address", 'Leave empty to show the placeholder on the About page.'),
      },
    }),
    home: singleton({
      label: 'Home',
      path: 'src/content/home',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        hero: fields.object(
          {
            eyebrow: text('Page label (the only h1)'),
            heading: text('Large line'),
            text: long('Introduction'),
            primaryButton: text('Main button'),
            secondaryLink: text('Text link under the button'),
            photo: image('Photo'),
            badges: list('Four short facts under the hero', 'Fact'),
          },
          { label: 'Hero' },
        ),
        services: fields.object({ heading: text('Heading') }, { label: 'Services section' }),
        why: fields.object({ heading: text('Heading') }, { label: 'Why Rhinestone section (points are in Shared text)' }),
        audiences: fields.object(
          {
            heading: text('Heading'),
            items: fields.array(fields.object({ title: text('Title'), text: long('Text'), links: links('Links') }), {
              label: 'Groups',
              itemLabel: (props) => props.fields.title.value || 'Group',
            }),
          },
          { label: 'Who we work with' },
        ),
        story: fields.object(
          {
            eyebrow: text('Small line'),
            heading: text('Heading'),
            text: long('Text'),
            button: text('Button'),
            photo: image('Photo shown until the tile photo is added'),
            featured: fields.object({ photo: image('Tile photo'), caption: text('Caption') }, { label: 'Tile photo (shown when the file exists)' }),
          },
          { label: 'Our story section' },
        ),
      },
    }),
    servicesPage: singleton({
      label: 'Services page',
      path: 'src/content/servicesPage',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        text: long('Introduction'),
        button: text('Button'),
        fit: fields.object(
          {
            heading: text('Heading'),
            youAre: text('First column heading'),
            startWith: text('Second column heading'),
            rows: fields.array(fields.object({ who: text('You are'), start: text('Start with') }), {
              label: 'Rows',
              itemLabel: (props) => props.fields.who.value || 'Row',
            }),
          },
          { label: 'Which service fits you' },
        ),
        cta: fields.object({ heading: text('Heading'), text: long('Text'), button: text('Button') }, { label: 'Closing band' }),
      },
    }),
    about: singleton({
      label: 'About',
      path: 'src/content/about',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        story: fields.object(
          {
            heading: text('Heading'),
            paragraphs: list("Brooke's story, in her words", 'Paragraph'),
            quotes: list('Large quotes', 'Quote'),
            photo: image('Photo (leave the file out to show an empty slot)'),
            caption: text('Photo caption'),
          },
          { label: 'Our story' },
        ),
        meaning: fields.object({ heading: text('Heading'), items: titled('Items') }, { label: 'What the name means' }),
        pillars: fields.object({ heading: text('Heading'), items: titled('Pillars') }, { label: 'Four pillars' }),
        mission: fields.object({ heading: text('Heading'), text: long('Text') }, { label: 'Mission' }),
        vision: fields.object({ heading: text('Heading'), text: long('Text') }, { label: 'Vision' }),
        credentials: fields.object({ heading: text('Heading'), items: list('Credentials', 'Item') }, { label: 'Experience and credentials' }),
        today: fields.object({ heading: text('Heading'), text: long('Text'), link: text('Link text') }, { label: 'Who we are today' }),
        founder: fields.object(
          {
            name: text('Name'),
            role: text('Role'),
            portraitLabel: text('Label shown while there is no portrait'),
            portrait: image('Portrait'),
            linkLabel: text('LinkedIn link text'),
          },
          { label: 'Founder' },
        ),
        cta: fields.object({ heading: text('Heading'), text: long('Text'), secondary: text('Second button') }, { label: 'Closing band' }),
      },
    }),
    projects: singleton({
      label: 'Projects',
      path: 'src/content/projects',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        text: long('Introduction'),
        commercial: fields.object(
          { heading: text('Heading'), note: text('Note'), items: titled('Projects') },
          { label: 'Commercial experience' },
        ),
        legacy: fields.object(
          {
            heading: text('Heading'),
            text: text('Line under the heading'),
            photoLabel: text('Label shown while a photo is missing'),
            featured: fields.object({ heading: text('Heading'), items: captioned('Photos') }, { label: 'Featured project' }),
            second: fields.object({ heading: text('Heading'), items: captioned('Photos') }, { label: 'Second project' }),
            more: fields.object({ heading: text('Heading'), items: list('Captions for photos still to come', 'Caption') }, { label: 'Still to come' }),
            linkLead: text('Text before the link'),
            linkTail: text('Text after the link'),
          },
          { label: 'Legacy tile portfolio' },
        ),
        coming: fields.object({ heading: text('Heading'), text: long('Text'), button: text('Button') }, { label: 'Coming in 2027' }),
      },
    }),
    contact: singleton({
      label: 'Contact',
      path: 'src/content/contact',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        text: long('Introduction'),
        pathwaysHeading: text('Heading above the cards'),
        pathways: fields.array(fields.object({ title: text('Title'), text: text('Text'), link: text('Link text'), href: text('Address') }), {
          label: 'Cards',
          itemLabel: (props) => props.fields.title.value || 'Card',
        }),
        formHeading: text('Form heading'),
        formNote: text('Note under the form heading'),
        button: text('Form button'),
        previewMessage: text('Message shown while the form is not connected'),
        confirmation: text('Message to show once the form is connected'),
        responseHeading: text('Response times heading'),
        responseTimes: rows('Response times'),
        preferHeading: text('How we prefer to be reached heading'),
        prefer: list('How we prefer to be reached', 'Line'),
        detailsHeading: text('Contact details heading'),
        hoursHeading: text('Hours heading'),
      },
    }),
    areasPage: singleton({
      label: 'Service areas page',
      path: 'src/content/areasPage',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        text: long('Introduction'),
        cardLink: text('Link text on each town card', 'Write {town} where the town name goes.'),
        cta: fields.object({ heading: text('Heading'), text: long('Text'), button: text('Button') }, { label: 'Closing band' }),
      },
    }),
    shared: singleton({
      label: 'Shared text',
      path: 'src/content/shared',
      format: { data: 'json' },
      schema: {
        cta: fields.object(
          { heading: text('Heading'), text: long('Text'), primary: text('First button'), secondary: text('Second button') },
          { label: 'Closing band on most pages' },
        ),
        why: fields.object({ points: titled('Four points') }, { label: 'Why teams call Rhinestone' }),
        faqHeading: text('Heading above questions'),
        testimonials: fields.object(
          {
            tom: fields.object({ heading: text('Heading'), quote: long('Words'), attribution: text('Name and role') }, { label: 'Tom' }),
            donna: fields.object({ heading: text('Heading'), quote: long('Words'), attribution: text('Name and role') }, { label: 'Donna' }),
          },
          { label: 'Client recommendations' },
        ),
      },
    }),
    townTemplate: singleton({
      label: 'Town page text',
      path: 'src/content/townTemplate',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)', TOWN_TOKENS),
        heading: text('Large line'),
        button: text('Button', TOWN_TOKENS),
        servicesHeading: text('Services heading', TOWN_TOKENS),
        propertyHeading: text('Property types heading', TOWN_TOKENS),
        propertyText: long('Property types text'),
        whyHeading: text('Why heading', TOWN_TOKENS),
        nearbyHeading: text('Nearby areas heading'),
        faqs: questions('Questions'),
        cta: fields.object(
          { heading: text('Heading', TOWN_TOKENS), text: long('Text'), button: text('Button') },
          { label: 'Closing band' },
        ),
      },
    }),
  },
});

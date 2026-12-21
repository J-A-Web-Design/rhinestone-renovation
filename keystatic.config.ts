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
        shortName: text('Short name', 'Used on cards. For example: Home & business renovations.'),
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
        summary: long('Summary on the cards and the Services page'),
        townLine: text('Short line on town pages'),
        heroText: long('Opening line under the headline'),
        included: list('What is included', 'Item'),
        includedNote: long('Note under the list', 'Leave empty for none.'),
        who: list('Who we work with', 'Item'),
        faqs: questions('Questions for this service'),
        seoDescription: long('Search result description'),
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
        intro: long('Opening line (optional)', 'Leave empty to use the shared opening line.'),
        localDetail: long('Local detail (optional)', 'Neighbourhoods, project types or sites. Leave empty to show the placeholder.'),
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
        base: text('Base', 'Shown in the footer. For example: Calgary, Alberta.'),
        phone: text('Phone', 'Shown in the footer.'),
        email: text('Email', 'Shown in the footer.'),
        footerBlurb: text('Line under the footer logo'),
        serviceArea: text('Service area line on the Contact page'),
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
            eyebrow: text('Small line above the headline'),
            heading: text('Headline'),
            text: long('Introduction'),
            primaryButton: text('Main button'),
            secondaryButton: text('Second button'),
            photo: image('Photo'),
            badges: list('Three short facts under the hero', 'Fact'),
          },
          { label: 'Hero' },
        ),
        about: fields.object(
          {
            eyebrow: text('Small line'),
            heading: text('Heading'),
            text: long('Text'),
            primaryButton: text('Main button'),
            secondaryLink: text('Link text'),
            photo: image('Photo'),
          },
          { label: 'About section' },
        ),
        services: fields.object(
          { eyebrow: text('Small line'), heading: text('Heading'), text: long('Text') },
          { label: 'Services section' },
        ),
        why: fields.object(
          { eyebrow: text('Small line'), heading: text('Heading'), text: long('Text') },
          { label: 'Why Rhinestone section' },
        ),
      },
    }),
    servicesPage: singleton({
      label: 'Services page',
      path: 'src/content/servicesPage',
      format: { data: 'json' },
      schema: { seo: seo(), eyebrow: text('Small line above the headline'), heading: text('Headline'), text: long('Introduction'), button: text('Button') },
    }),
    about: singleton({
      label: 'About',
      path: 'src/content/about',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        text: long('Introduction'),
        story: fields.object(
          {
            eyebrow: text('Small line'),
            heading: text('Heading'),
            paragraphs: list('Paragraphs', 'Paragraph'),
            photo: image('Photo'),
          },
          { label: 'Our story' },
        ),
        founder: fields.object(
          {
            eyebrow: text('Small line'),
            name: text('Name'),
            quote: long('Words from the founder'),
            portraitLabel: text('Label shown while there is no portrait'),
            portrait: image('Portrait (optional)'),
            mission: long('Mission'),
            vision: long('Vision'),
          },
          { label: 'Founder' },
        ),
        values: fields.object({ heading: text('Heading'), items: titled('Values') }, { label: 'What we stand for' }),
      },
    }),
    projects: singleton({
      label: 'Projects',
      path: 'src/content/projects',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        text: long('Introduction'),
        button: text('Button'),
        items: fields.array(fields.object({ title: text('Title'), text: long('Text'), photo: image('Photo') }), {
          label: 'Projects',
          itemLabel: (props) => props.fields.title.value || 'Project',
        }),
      },
    }),
    contact: singleton({
      label: 'Contact',
      path: 'src/content/contact',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Small line above the headline'),
        heading: text('Headline'),
        text: long('Introduction'),
        areaHeading: text('Service area heading'),
        includeHeading: text('What to include heading'),
        includeText: long('What to include text'),
        formHeading: text('Form heading'),
        formNote: text('Note under the form heading'),
        button: text('Form button'),
        previewMessage: text('Message shown after pressing the button'),
      },
    }),
    areasPage: singleton({
      label: 'Service areas page',
      path: 'src/content/areasPage',
      format: { data: 'json' },
      schema: { seo: seo(), eyebrow: text('Small line above the headline'), heading: text('Headline'), text: long('Introduction') },
    }),
    shared: singleton({
      label: 'Shared text',
      path: 'src/content/shared',
      format: { data: 'json' },
      schema: {
        cta: fields.object(
          { heading: text('Heading'), text: long('Text'), button: text('Button') },
          { label: 'Closing call to action' },
        ),
        why: fields.object({ points: titled('Three points') }, { label: 'Why we are different' }),
        quoteFaq: fields.object({ question: text('Question'), answer: long('Answer') }, { label: 'Quote question' }),
        faqHeading: text('Heading above questions'),
        steps: fields.object(
          {
            heading: text('Heading'),
            items: titled('Steps (three, in order)'),
            note: text('Note under the steps', 'Leave empty for none.'),
          },
          { label: 'How it works' },
        ),
        whoWeWorkWith: list('Who we work with (default list)', 'Item'),
      },
    }),
    townTemplate: singleton({
      label: 'Town page text',
      path: 'src/content/townTemplate',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        heading: text('Headline', TOWN_TOKENS),
        intro: long('Opening line', TOWN_TOKENS),
        localDetail: long('Local detail placeholder', TOWN_TOKENS),
        button: text('Button', TOWN_TOKENS),
        servicesHeading: text('Services heading', TOWN_TOKENS),
        whyHeading: text('Why heading', TOWN_TOKENS),
        workHeading: text('Work heading', TOWN_TOKENS),
        workCaption: text('Work caption', TOWN_TOKENS),
        conceptLabel: text('Label on the concept image'),
        workPhoto: image('Work photo'),
        nearbyHeading: text('Nearby areas heading'),
        faqs: questions('Questions'),
        cta: fields.object(
          { heading: text('Heading', TOWN_TOKENS), text: long('Text'), button: text('Button') },
          { label: 'Closing call to action' },
        ),
      },
    }),
  },
});

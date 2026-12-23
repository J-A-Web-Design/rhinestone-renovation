// The editor at /keystatic. Every page's words, the service pages, the town pages and each photo are edited here.
import { collection, config, fields, singleton } from '@keystatic/core';
import { iconNames } from './src/data/iconNames';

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

// A photo slot. The label is the text shown in the empty slot until a file is chosen.
const slot = (label: string, placeholder: string) =>
  fields.object(
    {
      label: fields.text({ label: 'Text shown in the empty slot', description: placeholder }),
      src: fields.image({ label: 'Image', directory: 'src/assets/photos', publicPath: '/src/assets/photos/' }),
      alt: fields.text({
        label: 'Alt text (required once an image is chosen)',
        description: 'Say what is in the picture, for people who cannot see it. The build stops if an image has no alt text.',
        multiline: true,
      }),
    },
    { label },
  );

const text = (label: string, description?: string) => fields.text({ label, description });
const long = (label: string, description?: string) => fields.text({ label, description, multiline: true });
const list = (label: string, itemLabel: string) =>
  fields.array(fields.text({ label: itemLabel }), { label, itemLabel: (props) => props.value || itemLabel });
// A Lucide icon picked by name. The site draws it as a line icon in a tile or beside the text.
const iconSelect = (label: string, defaultValue: (typeof iconNames)[number] = 'hammer') =>
  fields.select({ label, options: iconNames.map((value) => ({ label: value, value })), defaultValue });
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
const sections = (label: string) =>
  fields.array(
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
    { label, itemLabel: (props) => props.fields.heading.value || 'Section' },
  );
// Service page sections. The layout picks how the section is drawn; the other fields feed specific layouts.
const iconOptional = (label: string) =>
  fields.select({ label, options: [{ label: 'No icon', value: '' }, ...iconNames.map((value) => ({ label: value, value }))], defaultValue: '' });
const serviceSections = (label: string) =>
  fields.array(
    fields.object({
      heading: text('Heading'),
      layout: fields.select({
        label: 'Layout',
        description: 'Neighbouring sections should use different layouts. Panels placed one after another share one band.',
        options: [
          { label: 'Text and list', value: 'default' },
          { label: 'Checklist (bullets with check marks, 3 or 2 columns)', value: 'checklist' },
          { label: 'Audience cards (bullets with icons)', value: 'audience' },
          { label: 'Panel (sits beside the next panel, heading inside)', value: 'panel' },
          { label: 'Two panels, one per paragraph (heading above)', value: 'panels-by-paragraph' },
          { label: 'Icon grid (titled items with icons)', value: 'icon-grid' },
          { label: 'Long steps (titled items as rows)', value: 'steps' },
          { label: 'Text with a side card', value: 'text-aside' },
          { label: 'Text card (neighbouring text cards share one band)', value: 'text-card' },
        ],
        defaultValue: 'default',
      }),
      paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), { label: 'Paragraphs', itemLabel: (props) => props.value.slice(0, 40) || 'Paragraph' }),
      bullets: list('Bullet list', 'Item'),
      icons: fields.array(iconSelect('Icon', 'building-2'), { label: 'Icons for the bullets (audience cards only, same order)', itemLabel: (props) => props.value }),
      items: fields.array(fields.object({ icon: iconOptional('Icon (icon grid only)'), title: text('Title'), text: long('Text') }), {
        label: 'Titled items',
        itemLabel: (props) => props.fields.title.value || 'Item',
      }),
      itemsStyle: fields.select({
        label: 'How to show the titled items (text and list layout)',
        options: [
          { label: 'Checklist', value: 'list' },
          { label: 'Steps in order, joined by arrows', value: 'steps' },
        ],
        defaultValue: 'list',
      }),
      highlight: text('Big line in a dark panel', 'For example: From $300. Shown in rose under the heading. Leave empty for none.'),
      aside: fields.object(
        { heading: text('Card heading'), items: list('Card list', 'Item') },
        { label: 'Side card (text with a side card layout)' },
      ),
      note: long('Paragraph after the lists'),
    }),
    { label, itemLabel: (props) => props.fields.heading.value || 'Section' },
  );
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
      Pages: ['home', 'servicesPage', 'about', 'projects', 'contact', 'areasPage', 'workWithUs', 'joinTeam', 'roster', 'bid', 'faq'],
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
        icon: iconSelect('Icon on the service cards', 'hammer'),
        order: fields.integer({ label: 'Order in lists', validation: { min: 1 } }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Available', value: 'available' },
            { label: 'Upcoming', value: 'upcoming' },
          ],
          defaultValue: 'available',
        }),
        heroPhoto: slot('Hero photo (optional)', 'Shown beside the opening text on desktop and under the large line on phones. Leave the image empty for a text-only opening. Alt text is required once an image is chosen.'),
        badge: text('Status badge', 'For example: Coming April 2027. Leave empty for none.'),
        homeSummary: long('Text on the home page card'),
        cardLink: text('Link text on the home page card'),
        summary: long('One line on the Services page and town pages'),
        highlights: list('Three short points on the Services page card', 'Point'),
        seo: seo(),
        eyebrow: text('Page label (the only h1)', 'Include the main search words, for example: Construction cleaning in Calgary.'),
        heading: text('Large line under the label'),
        intro: list('Opening paragraphs', 'Paragraph'),
        sections: serviceSections('Sections'),
        howItWorks: fields.object(
          {
            heading: text('Heading'),
            items: titled('Step cards, joined by arrows'),
            note: text('Note under the steps', 'For example: [Brooke to confirm steps]. Leave empty to hide the note.'),
          },
          { label: 'How it works (optional step cards)' },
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
        heroPhoto: slot('Hero photo (optional)', 'Shown beside the opening text on desktop and under the large line on phones. Leave the image empty for a text-only opening. Alt text is required once an image is chosen.'),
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
        services: fields.object({ heading: text('Heading'), text: long('Line beside the heading') }, { label: 'Services section' }),
        why: fields.object(
          {
            eyebrow: text('Small line above the heading'),
            heading: text('Heading'),
            intro: long('Paragraph under the heading'),
            photo: slot('Photo under the paragraph', 'Shown at 493 x 230 on desktop and full width x 220 on mobile. Use a real project photo, uncropped in the file. For example: Photo: completed project interior (add file)'),
          },
          { label: 'Why Rhinestone section (points are in Shared text)' },
        ),
        audiences: fields.object(
          {
            heading: text('Heading'),
            items: fields.array(fields.object({ icon: iconSelect('Icon', 'house'), title: text('Title'), text: long('Text'), links: links('Links') }), {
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
            subtitle: text('Line under the heading'),
            text: long('Text'),
            button: text('Button'),
            secondary: text('Link next to the button'),
            featured: fields.object({ photo: slot('Photo', 'For example: Photo: diamond tile kitchen, 2018 (add file)'), caption: text('Caption') }, { label: 'Story photo' }),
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
        heroPhoto: slot('Hero photo', 'Shown beside the opening text on desktop and under the large line on phones. Use the file as supplied, uncropped. Alt text is required.'),
        text: long('Introduction'),
        button: text('Button'),
        rows: fields.object(
          {
            quoteLink: text('Quote link'),
            detailsLink: text('Details link'),
            upcomingLabel: text('Badge on an upcoming service'),
            timingLink: text('Link on an upcoming service'),
          },
          { label: 'Service cards' },
        ),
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
        intro: list('Opening paragraphs', 'Paragraph'),
        tagline: list('Two lines under the opening', 'Line'),
        heroPhoto: slot('Photo beside the opening text', 'For example: Photo: portrait of Brooke (add file)'),
        story: fields.object(
          {
            heading: text('Heading'),
            subtitle: text('Line under the heading'),
            byline: text('Byline'),
            photo: slot('Photo in the header row', 'For example: Photo: diamond tile kitchen, 2018 (add file)'),
            caption: text('Photo caption'),
            blocks: titled('Three story cards'),
            how: fields.object(
              { heading: text('Heading'), text: long('Text', 'This is the "As an autistic entrepreneur" paragraph. [Brooke to confirm before launch]') },
              { label: 'Rose pink card (How I work)' },
            ),
            closing: long('Line in the plum card'),
          },
          { label: 'From Rhinestones to Rhinestone' },
        ),
        pillars: fields.object(
          {
            heading: text('Heading'),
            items: fields.array(fields.object({ title: text('Title'), subtitle: text('Subtitle'), text: long('Text') }), {
              label: 'Pillars',
              itemLabel: (props) => props.fields.title.value || 'Pillar',
            }),
          },
          { label: 'Four pillars' },
        ),
        mission: fields.object(
          { heading: text('Heading'), text: long('Text') },
          { label: 'Mission [Brooke to confirm before launch]' },
        ),
        vision: fields.object(
          { heading: text('Heading'), text: long('Text') },
          { label: 'Vision [Brooke to confirm before launch]' },
        ),
        credentials: fields.object(
          {
            heading: text('Heading'),
            highlights: fields.array(
              fields.object({ icon: iconSelect('Icon', 'award'), big: text('Big line'), label: text('Small label') }),
              { label: 'Highlight cards (three, burgundy)', itemLabel: (props) => props.fields.big.value || 'Highlight' },
            ),
            details: fields.array(fields.object({ icon: iconSelect('Icon', 'building-2'), text: text('Detail') }), {
              label: 'Detail lines (four, with an icon before each)',
              itemLabel: (props) => props.fields.text.value || 'Detail',
            }),
          },
          { label: 'Experience and credentials' },
        ),
        founder: fields.object(
          {
            eyebrow: text('Small line above the name'),
            name: text('Name'),
            role: text('Role'),
            quote: long('Quote under the name'),
            portrait: slot('Portrait', 'For example: Photo: portrait of Brooke (add file)'),
            linkLabel: text('LinkedIn link text'),
          },
          { label: 'Founder' },
        ),
        unused: fields.object(
          {
            pullQuote: long('Large quote (was under the opening)'),
            journey: list('Journey steps (was in the story)', 'Step'),
            storyQuote: long('Quote after the story'),
            meaning: fields.object({ heading: text('Heading'), items: titled('Items'), closing: text('Closing line') }, { label: 'What the name means' }),
            today: fields.object({ heading: text('Heading'), text: long('Text'), link: text('Link text') }, { label: 'Who we are today' }),
            how: fields.object({ heading: text('Heading'), items: list('Sayings', 'Saying') }, { label: 'How we work' }),
            testimonialHeading: text('Heading above the recommendation'),
          },
          { label: 'Unused content (not shown on the page)' },
        ),
        cta: fields.object({ heading: text('Heading'), text: long('Text'), primary: text('First button (white)'), secondary: text('Second button (rose pink)') }, { label: 'Closing band' }),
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
        heroPhoto: slot('Hero photo', 'Shown beside the opening text on desktop and under the large line on phones. Use the file as supplied, uncropped. Alt text is required.'),
        text: long('Introduction'),
        reference: fields.object(
          {
            heading: text('Heading (read by screen readers only)'),
            items: fields.array(fields.object({ title: text('Title'), text: long('Text'), photo: slot('Photo', 'For example: Photo: interior finishes reference (add file)') }), {
              label: 'Three reference cards',
              itemLabel: (props) => props.fields.title.value || 'Card',
            }),
          },
          { label: 'Reference cards under the hero' },
        ),
        commercial: fields.object(
          { heading: text('Heading'), note: text('Note'), items: titled('Projects') },
          { label: 'Commercial experience' },
        ),
        legacy: fields.object(
          {
            heading: text('Heading'),
            text: text('Line under the heading'),
            photoLabel: text('Label shown while a photo is missing'),
            featured: fields.object({ heading: text('Heading'), fargo: long('Line beside the lead photo'), items: captioned('Photos (the first is the lead photo)') }, { label: 'Featured project' }),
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
        areaHeading: text('Service area heading'),
        includeHeading: text('What to include heading'),
        includeText: long('What to include text'),
        callHeading: text('Call or email card heading'),
        timeZoneNote: text('Note under the hours', 'For example: [Brooke to confirm time zone wording]. Leave empty to hide it.'),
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
        why: fields.object(
          {
            points: fields.array(fields.object({ icon: iconSelect('Icon (shown on the home page)', 'ruler'), title: text('Title'), text: long('Text') }), {
              label: 'Four points',
              itemLabel: (props) => props.fields.title.value || 'Point',
            }),
          },
          { label: 'Why teams call Rhinestone' },
        ),
        faqHeading: text('Heading above questions'),
        testimonials: fields.object(
          {
            note: long('Line under both recommendations'),
            tom: fields.object(
              {
                approved: fields.checkbox({ label: 'Permission confirmed (the recommendation shows on the site only when this is ticked)' }),
                heading: text('Heading'),
                quote: long('Words'),
                name: text('Name'),
                role: text('Role and company'),
                source: text('Where it was given'),
              },
              { label: 'Tom' },
            ),
            donna: fields.object(
              {
                approved: fields.checkbox({ label: 'Permission confirmed (the review shows on the site only when this is ticked)' }),
                heading: text('Heading'),
                name: text('Name'),
                role: text('Role'),
                source: text('Where it was given'),
                service: text('Service on the review'),
                attributes: list('Attributes on the review', 'Attribute'),
              },
              { label: 'Donna' },
            ),
          },
          { label: 'Client recommendations' },
        ),
      },
    }),
    workWithUs: singleton({
      label: 'Work With Us',
      path: 'src/content/workWithUs',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        cards: fields.array(fields.object({ title: text('Title'), text: long('Text'), link: text('Link text'), href: text('Address') }), {
          label: 'Cards',
          itemLabel: (props) => props.fields.title.value || 'Card',
        }),
        mission: fields.object({ heading: text('Heading'), paragraphs: list('Paragraphs', 'Paragraph') }, { label: 'Mission' }),
        founder: fields.object(
          {
            heading: text('Heading'),
            emphasis: text('Line shown in italics (must match one paragraph exactly)'),
            paragraphs: list('Paragraphs', 'Paragraph'),
            signoff: text('Sign-off'),
          },
          { label: 'Message from the founder' },
        ),
        cta: fields.object({ heading: text('Heading') }, { label: 'Closing band' }),
      },
    }),
    joinTeam: singleton({
      label: 'Join the Team',
      path: 'src/content/joinTeam',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        facts: list('Facts row', 'Fact'),
        intro: list('Opening paragraphs', 'Paragraph'),
        sections: sections('Sections'),
        apply: fields.object({ heading: text('Heading'), paragraphs: list('Paragraphs', 'Paragraph'), button: text('Button') }, { label: 'Application' }),
      },
    }),
    roster: singleton({
      label: 'Join the Rhinestone Roster',
      path: 'src/content/roster',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        facts: list('Facts row', 'Fact'),
        sections: sections('Sections'),
        apply: fields.object({ heading: text('Heading'), finePrint: long('Fine print'), button: text('Button') }, { label: 'Application' }),
      },
    }),
    bid: singleton({
      label: 'Invite Us to Bid',
      path: 'src/content/bid',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        intro: list('Opening paragraphs', 'Paragraph'),
        sections: sections('Sections'),
        apply: fields.object({ heading: text('Heading'), button: text('Button') }, { label: 'Form' }),
      },
    }),
    faq: singleton({
      label: 'FAQ',
      path: 'src/content/faq',
      format: { data: 'json' },
      schema: {
        seo: seo(),
        eyebrow: text('Page label (the only h1)'),
        heading: text('Large line'),
        items: questions('Questions'),
        quote: fields.object({ heading: text('Heading'), steps: list('Steps, in order', 'Step') }, { label: 'How we quote' }),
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
        propertyItems: list('Property types (one per checklist item)', 'Property type'),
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

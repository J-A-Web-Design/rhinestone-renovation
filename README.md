# Rhinestone Renovation Services Inc.

Website for Rhinestone Renovation Services Inc. (Calgary, Alberta), built with Astro, Tailwind 4 and Keystatic from the Figma designs.

## Run it

```
pnpm install
pnpm dev       # site at http://localhost:4321, editor at /keystatic
pnpm build     # static build in dist/
```

## Where things are

- Words for every page: `src/content/*.json`, edited in `/keystatic`.
- Service pages: one template, `src/pages/services/[service].astro`, fed by `src/content/services/`.
- Town pages: one template, `src/pages/service-areas/[town].astro`, fed by `src/content/towns/` and `src/content/townTemplate.json` (use `{town}` in shared text).
- Colours: CSS variables at the top of `src/styles/global.css`.
- Fonts (Oswald and Source Sans 3, self-hosted) and their licences: `src/assets/fonts/`.
- Photos: `src/assets/photos/`. Logo gem: `src/assets/brand/`.

## Still open

- Text in [square brackets] is waiting on the client. Search the site for `[` to find it.
- The contact form is a preview. It sends and stores nothing. See the TODO in `src/pages/contact.astro`.
- Keystatic saves locally only. Set up Keystatic Cloud before the first deploy (TODO in `keystatic.config.ts`).
- Not deployed or pushed.

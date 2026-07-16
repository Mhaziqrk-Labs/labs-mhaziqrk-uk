# mhaziqrk labs

Production-ready infrastructure blueprints and technical labs by Haziq Rohaizan.

The site is a statically rendered Astro PWA. Lab content is validated through Astro's typed content collection, while the only browser runtime is the PWA registration and native topology canvas.

## Local development

```sh
npm install
npx astro dev --background
```

Open `http://localhost:4321`. Manage the background server with `npx astro dev status`, `npx astro dev logs`, and `npx astro dev stop`.

## Build and preview

```sh
npm run build
npm run preview
```

The production output is written to `dist/`.

## Deployment

Import the repository into Vercel with these settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: `22.x` or newer

Map the Vercel project to `labs.mhaziqrk.uk`. The canonical site URL and PWA scope are already configured in `astro.config.mjs`.

## Intake and CRM

The site uses a full-page Tally intake at `/intake`, with CTAs from the homepage and project discovery pages. Set `PUBLIC_TALLY_FORM_ID` to use one global sales-funnel form. The full-page embed forwards `originPage`, `source`, `project`, and UTM query parameters into matching Tally hidden fields.

Create and manage the Tally form in Tally, then set the form ID in local `.env` and Vercel. Connect the Tally form to Notion from the Tally dashboard using its Notion integration; submissions then become CRM records without adding a server-side secret to this static site.

## Content

Add Markdown or MDX files under `src/content/labs/` using the schema in `src/content.config.ts`. Required fields are `title`, `description`, `pubDate`, `difficulty`, `tags`, and `problemSummary`; `featured` defaults to `false`. Optional SEO fields are `seoTitle`, `seoDescription`, `image`, and `updatedDate`; lab pages also emit article metadata and JSON-LD automatically.

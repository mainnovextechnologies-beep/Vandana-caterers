# Vandana Catering — production website

Updated for https://vandana-caterers.vercel.app/ with the official Vandana logo, six supplied vegetarian menu posters, searchable menu text, responsive navigation and direct enquiries to D. Vinay.

## Run and build

Use Node.js 22.12+ (or a supported newer LTS) and npm. Extract the ZIP, open the folder containing package.json, then run:

    npm ci
    npm run dev

To produce and validate the deployment:

    npm run build
    node check.mjs
    npm run preview

The included `dist/` is already built. Serve it over HTTP, not file://. For static hosting use only the contents of dist. Do not upload node_modules.

## Deploy to the existing Vercel project

1. Extract the archive. Use the project folder containing package.json as the Git repository/project root (or set Vercel's Root Directory to that folder).
2. Replace the source files in the Git repository connected to the existing **vandana-caterers** Vercel project, including the new public images, scripts and vercel.json. Commit and push to its production branch.
3. In Vercel, use Vite, build command `npm run build`, output directory `dist`. The included vercel.json sets these.
4. Confirm the successful production deployment at https://vandana-caterers.vercel.app/. If deploying via the Vercel CLI instead, link the existing project from the extracted folder first, then build and deploy the production revision. Do not accidentally create a different project/domain.

## SEO and Search Console after deployment

- The production build prerenders five indexable HTML pages: homepage, menu, and the existing three service URLs. Each includes a unique title, description, canonical URL, Open Graph/Twitter metadata, and structured data.
- The Google verification meta token is in index.html and every prerendered page.
- Verify the live website in Google Search Console using the HTML tag method. Submit `https://vandana-caterers.vercel.app/sitemap.xml`.
- Check `https://vandana-caterers.vercel.app/robots.txt`; it allows public pages and points to the sitemap. Submit the homepage and menu page through URL Inspection if needed.
- Google indexing/rankings are not guaranteed; update service details, Google Business Profile, and real customer reviews over time.

## Business details and assets

- `src/config/siteConfig.js`: live mode, domain, proprietor, phones, WhatsApp and address.
- Primary call: +91 98493 68678. Secondary call and WhatsApp: +91 92464 37578, based on the supplied business card. The form opens a prefilled WhatsApp message; the customer must press Send.
- Based on the supplied menus, the site describes the business as pure vegetarian and omits conflicting non-vegetarian copy and unverified legacy review scores. Google Maps search and directions links use the supplied address. Confirm the address, contact numbers, spellings of local dish names and final availability with the business.
- `src/data/menus.js`: all six menus, normalizing obvious typos where practical. Original full-resolution 1024×1536 posters are untouched and can be opened from the menu page. Their 512px WebP previews load efficiently.
- The supplied 900×900 logo is retained, with responsive logo and favicon assets. The contact flyer is available as a business-card link.
- Existing hero and three service pictures are high-resolution illustrations, not photographs of actual events. Gallery photographs are the original 243px-wide files from the provided project. They are displayed at native/near-native sizes rather than artificially enlarged; true HD gallery pictures require higher-resolution originals.
- Existing MA Innovex Technologies footer credit is preserved.

## Project layout

- src/: React components, design and editable business/menu data
- public/: static images, brand files and favicon
- render.mjs / seo.mjs: static HTML, metadata, sitemap and robots generation
- dist/: ready-built production output
- check.mjs: automated validation of the production build

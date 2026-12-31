# Vandana Catering • React + Vite

Use Node 22.12+ and npm. Open a terminal in the folder containing package.json.

    npm install
    npm run dev

Build and preview

    npm run build
    node check.mjs
    npm run preview

The dist folder contains the prerendered demo. Serve it over HTTP, not file://.
For Vercel import this folder as a Vite project. Build with npm run build, output dist. No backend required.

## Launch
Edit src/config/siteConfig.js. Keep demoMode true for demos. Set false to enable phone links and prefilled WhatsApp drafts after confirming the number. Customers must press Send. Set websiteUrl to the final public HTTPS origin to enable indexing, canonical links and sitemap generation. Leave it empty for noindex. Set googleReviewsUrl to the verified direct Google Maps reviews link. Otherwise the listing search opens. Rebuild and redeploy after edits.

Verify service availability, samples, rating, hours and directions with the business. No weekly schedule is assumed. The hero is an illustration and all gallery photos are supplied originals. Edit src/components/Footer.jsx for attribution. public/ma.png is the supplied logo.

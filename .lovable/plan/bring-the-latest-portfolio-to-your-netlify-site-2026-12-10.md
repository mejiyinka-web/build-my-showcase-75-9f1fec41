# Bring the latest portfolio to your Netlify site

Your Netlify site (mejiolayinka.netlify.app) deploys from a separate GitHub repository (mejiyinka-web) and still shows the old "food & drink" version. Rewriting every change as prompts would be slow and could go wrong. A full, ready-to-upload copy of the current site is safer.

## What you'll get
1. **A download of the full current site** (in your Files): homepage, Impressum, Datenschutz, 404 page, styles, images, portrait, sitemap, robots file and the Netlify settings file. Unzip it and upload everything to your GitHub repo, replacing the old files. Netlify then rebuilds on its own.
2. **A short step-by-step guide** (included in the download) for replacing the files on GitHub in the browser, with no coding needed.
3. **One copy-paste prompt** for Netlify's AI agent, in case you'd rather have it do the update. It lists every change made so far:
   - Projects: live sites Kairos Café and 9JA Flavor Fusion; recent projects Savour Events, GIRIAN, Creative Island (plus the Creative Island logo card) and Amazonas Bar, each linking to its site and using real homepage screenshots
   - Positioning across all industries (including real estate) instead of food & drink only
   - "1–2 weeks" launch message removed
   - New phone number +49 152 21583415, Instagram @meji.olayinka
   - Impressum and Datenschutz pages, footer links, and a required consent checkbox on the enquiry form
   - SEO tags, sitemap and the Google verification tag
   - Click and enquiry tracking

## Things to know
- The Creative Island, Amazonas and logo pictures load from your Lovable site. I'll put real copies inside the download so the Netlify version doesn't depend on it.
- Project-click and enquiry tracking only works on your Lovable-hosted site. On Netlify it does nothing (and causes no errors). Netlify shows visits and form entries under Analytics and Forms.
- The Impressum address is still a placeholder and needs your real address.

## Technical details
- Build the zip from the same file list as scripts/build-static.mjs, plus package.json, scripts/ and netlify.toml. Leave out .git and .lovable.
- In the zipped index.html only, swap the three /__l5e asset URLs for local images/ files.
- Save as /mnt/documents/meji-portfolio-netlify.zip, together with NETLIFY-UPDATE.md (the guide and the prompt).

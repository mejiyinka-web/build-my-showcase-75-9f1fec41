# Update your Netlify site (mejiolayinka.netlify.app)

## Option A — Replace the files on GitHub (recommended, no coding)
1. Unzip meji-portfolio-netlify.zip. Open the `site` folder inside it.
2. Go to your GitHub repo **mejiyinka-web** (branch `main`).
3. Delete the old site files: open each old file/folder (e.g. `assets`, `placeholder.svg`, old `index.html`) → ••• → Delete file → Commit.
4. Click **Add file → Upload files**, drag in EVERYTHING inside `site` (including the `images`, `impressum`, `datenschutz` and `scripts` folders), then **Commit changes**.
   Tip: the `.nojekyll` file is hidden on Mac — press Cmd+Shift+. in Finder to see it. It's optional.
5. Netlify rebuilds automatically within about a minute. Open mejiolayinka.netlify.app and hard-refresh (Cmd+Shift+R).

Netlify settings (already in `netlify.toml`): build command `node scripts/build-static.mjs`, publish folder `dist`.

## Option B — Prompt for Netlify's AI agent
Upload the zip contents to the repo first if you can. If not, paste this:

---
Update this portfolio site for Meji Yinka (Berlin web designer). Make exactly these changes:
1. Positioning: web designer for businesses, brands and entrepreneurs across ALL industries (hospitality, creative, real estate and beyond), not only food & drink. Title: "Meji Yinka — Berlin web designer for businesses & brands". Hero headline: "Distinctive websites for your business." Eyebrow: "Berlin · Websites for every industry".
2. Capability chips: Brand websites · Content & storytelling · Local SEO · Mobile-first design · Bookings & enquiries · Logo & identity. Remove any "Launch in 1–2 weeks" / "one to two weeks" text.
3. Work section — "Live client sites": Kairos Café (https://kairoscafe-de.lovable.app), 9JA Flavor Fusion (https://ja-flavour-web.lovable.app). "Recent projects": Savour Events (https://savour-storybook-events.lovable.app), GIRIAN (https://girian-berlin-nightlife.lovable.app), Creative Island (https://berlin-crown-island.lovable.app), a "Creative Island — Logo" card showing the logo I designed, and Amazonas Bar (https://amazonas-golden-glow.lovable.app). Each card uses a real homepage screenshot (no AI images) and opens in a new tab. Remove Asaanka, Café Beyro, Kiva Han and Fouta.
4. Contact: email mejiyinka@gmail.com, phone +49 152 21583415, Instagram @meji.olayinka (https://instagram.com/meji.olayinka), Berlin.
5. Enquiry form (Netlify form "enquiry"): name, email, business name, message, plus a required consent checkbox "I agree that Kourounde Strategies may store my details to respond to this enquiry" linking to /datenschutz.
6. Add German /impressum and /datenschutz pages (Oladimeji Amoo, trading as Kourounde Strategies) and link them in the footer.
7. SEO: meta description, Open Graph/Twitter tags, canonical, Person JSON-LD, sitemap.xml, robots.txt, and keep <meta name="google-site-verification" content="025Wkg9Ee8WWKfjkZdcPBY88nq2J5CcSjNpcFOUi50s">.
8. Use the real portrait (portrait.jpg) in the About section.
---

## Notes
- The Impressum address is still a placeholder: replace "[Vollständige Adresse folgt]" in impressum/index.html and datenschutz/index.html with your real address.
- Project-click and enquiry tracking only works on the Lovable-hosted site. On Netlify it does nothing and causes no errors. Use Netlify → Forms to see enquiries.

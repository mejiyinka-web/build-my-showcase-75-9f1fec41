# Fix empty-looking GIRIAN and Amazonas Bar pictures

## What's wrong
- GIRIAN: the picture is only a crowd photo cut from the site, with no name, menu or headline, so it doesn't read as a website.
- Amazonas Bar: the picture was taken while the homepage was still fading in, so the "Amazonas Bar" headline and text are almost invisible and the card looks dark and empty.

## Fix
1. Take a new picture of each homepage (girian-berlin-nightlife.lovable.app and amazonas-golden-glow.lovable.app) at laptop size, waiting until all fade-in animations have finished so the name, menu, headline and buttons are fully visible.
2. Check both new pictures by eye before using them; retake if any text is still faded.
3. Replace the two card pictures on the portfolio. Nothing else on the page changes.
4. Check the Work section on laptop and phone widths to confirm both cards show the real homepages clearly.

## Technical details
- Capture with Playwright at 1440x810, wait for network idle plus ~4s and scroll-triggered animations, then crop to 1200x675.
- Store as images/girian.jpg (local file) and a new Amazonas asset; update the img src in index.html.

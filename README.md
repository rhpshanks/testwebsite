# XEPOS homepage: concept redesign

An unofficial redesign of the xepos.co.uk homepage, made as a work sample. The content is the same as the live homepage; only the design changed.

## What changed

- **The hero is a till receipt.** It prints out of a receipt printer on page load and lists the Complete EPOS £99 deal line by line, finishing with a barcode and the sales number.
- **The top bar looks like a till's customer display.** It's a dot-matrix ticker with the offers and the phone number.
- **The five-slide carousel is now tabs** (Retail, Hospitality, Takeaways, Online ordering, XEPAY). Each price sits on a shelf-edge price label.
- **"What is your area of business?" uses till keys.** The cards press down when clicked.
- **Other sections:** a sticky header with dropdowns and an "Other" mega-menu holding all 40 business types; an FAQ accordion; a client-logo marquee; a mobile quick bar for WhatsApp, Call and Contact Sales.
- **Quality:** responsive down to 360px, keyboard-accessible menus and tabs, and reduced motion is respected.

The contact forms are deliberately non-functional: submitting one shows a "concept demo" note with the real sales number. The page is marked `noindex` so it never competes with the real site in search.

## Files

```
index.html     page markup and content
styles.css     all styling
script.js      menus, tabs, modal, barcode, scroll reveals
vercel.json    noindex header + asset caching
assets/        logo, product, client and blog images (from xepos.co.uk)
```

## Run locally

```
python -m http.server 5174
```
Then open http://localhost:5174

## Deploy to Vercel

Option A, CLI:
```
npm i -g vercel
cd xepos-redesign
vercel          # preview URL
vercel --prod   # production URL
```

Option B, dashboard: push this folder to a GitHub repo, then on vercel.com choose **Add New → Project**, import the repo, set the Framework Preset to **Other**, and deploy. No build step is needed.

# Papa's Pitzz website

A dependency-free, mobile-first static website built with HTML, CSS and JavaScript.

## Upload the website

The site is ready to deploy as a static website. There is no build step or package installation:

1. Upload the **contents** of this folder to the document root of a static web host, keeping the `assets/` folder and its files in place.
2. Make sure `index.html` is at the document root.
3. Use the host's HTTPS option and test the home, menu, allergens and contact pages on desktop and mobile.

For a local preview, run `python3 -m http.server 4173` in this folder and open <http://localhost:4173>.

## Included brand assets

- `assets/papas-pitzz-logo.png` — supplied logo used in the header, intro and favicon.
- `assets/papas-pitzz-food-banner.jpg` — supplied food photograph used on the homepage.

The opening logo splash is animated in CSS, can be skipped, and is skipped when reduced motion is enabled. It does not depend on a separate video file.

## Important: not ready to accept real orders

The site can be published as an informational website, but the basket and checkout are **demo previews only**. They do not submit or reserve orders, take payment, or verify branch hours and pickup availability. Delivery orders are directed to Deliveroo. Do not advertise the site as accepting online orders until a real ordering service is integrated and tested.

Before enabling real online orders, the business needs to confirm:

- Menu descriptions and prices, including unclear details and the two Capricciosa entries.
- A dish-specific allergen matrix checked against current recipes and supplier information, plus allergy and cross-contact procedures. The allergen page lists regulated allergens but does not identify which dishes contain them.
- Branch opening hours, collection availability, delivery coverage and fees, and live pickup slots.
- A secure ordering/POS integration and, if needed, payment processing with server-side verification.
- Privacy and legal information appropriate to the final service, especially before collecting customer details.
- Verified map links for both branches.

## Menu data

Menu data is in the `categories` array in `app.js`. Fixed-price items use a numeric `price`; items with sizes or portions use `optionLabel` and an `options` array. Keep unknown dietary and allergen details unclaimed until verified.
## Current status: site now served from Lovable

papas-pitzz.com now proxies every request to the new Lovable app at <https://papas-pitzz-franchise-builder.lovable.app> (see `netlify.toml`). New Lovable publishes go live automatically. The static files in this repo are no longer served and are kept only for reference until the Lovable source is moved into this repository.

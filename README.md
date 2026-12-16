# Football Believers Network International

Responsive React website for Football Believers Network International, built around the motto: “Bringing God's Spiritual Orderliness in the Beautiful Game.”

## Run locally

```sh
npm install
npm run dev
```

## Build and check

```sh
npm run lint
npm run build
```

## Structure

- `src/components/layout` contains the shared header, footer and site layout.
- `src/components/ui` contains reusable buttons, containers, page headings, calls to action and programme cards.
- `src/components/pages` contains the eight route-level pages. Routes are lazy-loaded in `src/App.jsx`.
- `src/components/events` contains shared event presentation components.
- `src/data/navigation.js` is the single source for the site navigation and routes.
- `src/data/media.js` loads up to 100 client photographs for the gallery and provides a shared photo lookup for page backgrounds.
- The shared FBN wordmark uses the football-and-faith emblem from `public/cfin_path_based_vector_assets`.
- Client photographs are used in page headers and homepage sections. The supplied videos remain outside the initial experience: reviewed clips are portrait footage, and importing the large originals would add unnecessary download weight.

The contact form prepares a WhatsApp message; it does not store or submit form data to a server. Confirmed event details and phone numbers come from the supplied project materials. Camp dates, leadership profiles, social links and additional programme details should be added when FBN confirms them.

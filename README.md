# Christian Footballers INT'L Network is Incorporated (FBNI)

Responsive React website for Christian Footballers INT'L Network is Incorporated (FBNI), built around the motto: “Bringing God's Spiritual Orderliness in the Beautiful Game.”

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
- `src/data/media.js` indexes the WebP photo versions and supplied videos for the searchable media gallery and provides a shared photo lookup for page backgrounds.
- The shared FBNI wordmark uses the football-and-faith emblem from `public/cfin_path_based_vector_assets`.
- Client photographs are used in page headers and homepage sections. Renamed JPEG originals are retained alongside the WebP versions. The gallery includes all supplied photos and videos; video playback is on demand.
- Videos use WebM with VP9 video and Opus audio. The video files are included in production builds.

The contact form prepares a WhatsApp message; it does not store or submit form data to a server.

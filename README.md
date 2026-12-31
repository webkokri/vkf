# Kabaddi Federation website

React 19, Vite and React Router. Plain JavaScript and one stylesheet, with no UI library.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production files in dist/
npm run preview   # serve the production build locally
npm run lint
```

## Choose the homepage

Both designs are included. Set `homepage` in `src/data/site.js`:

- `'home1'`: matches first
- `'home2'`: members first

To show both to the client, open `/home-1` and `/home-2`. Once one is chosen, delete the other page and its routes in `src/App.jsx`.

## Change the content

All content is in `src/data/`. Change it once and every page that uses it updates.

| File | What it holds |
| --- | --- |
| `site.js` | Name, contact details, president, homepage choice, menus |
| `organizations.js`, `clubs.js` | Members, logos and affiliation status |
| `players.js` | Players and season points |
| `tournaments.js` | Fixtures, schedules and entries. Each gets its own page. |
| `results.js` | Scores, the live match and the knockout chart. The league table is calculated from the scores. |
| `people.js` | Organizers, referees, coaches, commentators, teams and sponsors |
| `news.js` | Stories. Each gets its own page. |
| `photos.js` | Photos, gallery and videos |
| `about.js` | Duties, history, values, documents and member services |

**Logos and photos:** put the file in `public/`, for example `public/logos/doaba-riders.png`, and set `logo: '/logos/doaba-riders.png'`. Until then the page shows a labelled space.

**Videos and live stream:** set `embedUrl` to a player address such as `https://www.youtube.com/embed/VIDEO_ID`.

**No live match:** set `liveMatch` to `null` in `results.js`. The live bar and buttons disappear. Update `bracket` too if a semi-final is marked `'live'`.

## Connect the forms

The contact, registration and match alert forms send JSON by POST to one address. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to your API or a service such as Formspree. The `form` field says which form was sent. Until it is set, the forms tell visitors they are not connected.

Validate submissions on the server as well. Anything starting with `VITE_` is visible in the browser, so never put a secret there.

## Deploy

Upload `dist/` to any static host. Every address must return `index.html`, or refreshing an inner page gives a 404. This is already set up for Vercel (`vercel.json`) and Netlify (`public/_redirects`).

## Before launch

- Replace the sample clubs, players, scores, fixtures and news.
- Fill in everything in square brackets, such as `[YOUR PHONE]` and `[Full name]`. Search `src/data` for `[`.
- Have the federation approve the values and document list in `about.js`.
- Replace the placeholder logo in `public/favicon.svg`.
- Photos are from Pexels (Tamhasip Khan) and Unsplash (Rajesh Rajput, Arto Suraj). Replace them with the federation's own when you can.

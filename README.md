# Saginaw County Cavalry, website concept

Next.js 16, TypeScript, plain CSS. Six pages, tied together by one shot: an orange line and the ball that flies along it.

## Run it

You need Node.js 20.9 or newer. In this folder:

    npm install
    npm run dev

Open http://localhost:3000. For the finished version, which is faster and smoother than dev mode: `npm run build`, then `npm start`.

## Where things are

| What | Where |
| --- | --- |
| Games, price, rivals, owners, taken seats, links | `lib/data.ts` |
| Pages and their texts | `app/` (home is `app/page.tsx`) |
| The ball and its line | `components/Shot.tsx`, one path for wide screens and one for phones |
| The bleachers and the ball that hops to your seat | `components/Bleachers.tsx` |
| The badge, the menu and the phone menu | `components/Header.tsx` |
| Colors, type, buttons and the one-section-one-screen rule | `app/css/base.css` |
| All motion | `app/css/shot.css` (the phone menu's is in `phone.css`) |
| Layout | `app/css/pages.css` for wide screens, `app/css/phone.css` for phones |
| Photos | `public/img/` |

## Good to know

- Each section is as tall as the screen. It is drawn in a box, and `1rem` is sized so the box always fits. Floors, photos and bleachers run on to the edges. On very low windows and at high zoom a section grows instead, so text stays readable.
- Every shot plays once, by itself, when its section comes on the screen. Nothing loops and nothing has to be dragged. People who ask their device for less motion see the ball already landed, and so does anybody without JavaScript.
- In the photos of the shooter and the gym, the ball has to meet a hand and a hoop. `--of-x` and `--of-y` in `pages.css` and `phone.css` say where that spot is. Change them if you change the photo.
- The seat, name, number of people and game follow the visitor from page to page. They stay in the browser and are gone after a reload. The forms send nothing.
- Dates, opponents and the $10 price are samples, and say so.
- The white V in the bleachers is held for the Buena Vista Knights. That is an idea for the club, not something it has announced.
- Search engines are told not to list the concept (`robots` in `app/layout.tsx`).
- Before going online, set `NEXT_PUBLIC_SITE_URL` to the site's address so shared links show the right image.
- Fonts: BioRhyme Expanded and Sofia Sans Semi Condensed, both under the SIL Open Font License (`app/fonts/LICENSE.txt`).

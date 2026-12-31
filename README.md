# Hoop Finder beta 28

Outdoor basketball courts across Finland — find a hoop, go out and play.

Map, list of cities, and courts per city. And a page per basketball court. UI defaults to Finnish; English is a toggle and stays out of the URL. Copy lives in [`src/lib/copy.ts`](src/lib/copy.ts).

## Announcements

Banners are the list in [`src/lib/site-announcements.ts`](src/lib/site-announcements.ts). Add an entry to show one, delete it to hide it. `dismissible: true` lets a visitor close it for the rest of that browser tab.

## Data

Courts are the committed snapshot in [`data/courts.json`](data/courts.json). Runtime does not call the source APIs.

- [Jyväskylän yliopisto, Lipas.fi](https://www.lipas.fi) type **1310** outdoor basketball sites
- [OpenStreetMap](https://www.openstreetmap.org/about) `leisure=pitch` + `sport=basketball`, via Overpass (three Finland tiles)
- [Nominatim](https://nominatim.org/) lookup fills missing OSM city, neighborhood, and street (most OSM pitches have no `addr:*` or a useful name)
- Kolkki joka koriin, public Google My Maps of Helsinki and Tampere hoops. Hidden until `KOLKKI_ENABLED` in [`src/lib/sources/index.ts`](src/lib/sources/index.ts) is turned on.

LIPAS wins when an OSM pitch is within 80 m. Same-source neighbours are kept.

```bash
npm run refresh-courts              # LIPAS + OSM + Nominatim
npm run refresh-courts:lipas        # LIPAS only
npm run refresh-courts:osm-places   # Nominatim only, keep the OSM snapshot
npm run refresh-courts:kolkki       # Kolkki only, never part of the full refresh
```

A Monday GitHub Action runs the full refresh. If Overpass fails, the previous OSM snapshot is kept.

Visitor courts, corrections, and photo records are in Postgres. Public pages read a cached copy of them, so the database can sleep. Every write through the site refreshes the copy; a change made straight in the database shows within a day.

## URLs

`/` is the homepage and `/kartta` is the map. `/koripallokentat` lists cities, `/koripallokentat/{city}` is a city with at least two courts, and `/koripallokentat/{city}/{id}` is a court. A city with one court redirects to that court. Court photo files are under `/courts/.../photos`.

`{id}` is a letter plus the source number: `l` LIPAS, `n`/`w`/`r` an OSM node, way, or relation, `k` Kolkki, `s` a visitor submission. Old `/courts/…` paths and a wrong city redirect to the current court. `/map` redirects to `/kartta`.

## Develop

```bash
npm install
docker compose up -d
cp .env.example .env.local   # if you do not already have one
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The public map does not need API keys.

Postgres holds visitor courts, corrections, photo records, feedback, and rate limits. Copy `DATABASE_URL` from `.env.example` into `.env.local` if needed. The tables are created on the first query. Stop the database with `docker compose down`.

Dump the database `npm run dev` uses (`DATABASE_URL` in `.env.local`):

```bash
pg_dump postgres://hoopfinder:hoopfinder@localhost:5432/hoopfinder > hoopfinder.sql
```

Restore with `psql postgres://hoopfinder:hoopfinder@localhost:5432/hoopfinder < hoopfinder.sql`, then delete `.next` so the cached copy is read again.

Dump production from Neon with the direct URL (no `-pooler` in the host):

```bash
pg_dump "postgres://…" --no-owner --no-acl > hoopfinder.sql
```

## Suggest a court

Visitors open `/add`, drop a pin in Finland (not next to an existing court), and submit a name, address, and email. Other court facts are optional.

The pin shows on the map immediately. The visitor confirms by email, then an admin publishes it from `/admin`.

One IP address can add five courts per hour. After that, the form asks them to try again later. `npm run dev` does not apply the limit. Corrections share that limit.

## Suggest a correction

On a court page, **Muokkaa kentän tietoja**. The visitor confirms by email. An admin can publish before that link is opened.

LIPAS and OSM facts are corrected in that service. Hoop height is the exception, so it can be suggested here. A visitor-added or Kolkki court can also change its name, address, and other facts. The map pin stays.

A published correction stays in Postgres, so `refresh-courts` does not remove it. The same email replaces its own unconfirmed suggestion for that court.

## Photos and feedback

A visitor can add a photo on a court page, with an email and an optional caption. A court holds 12 photos. One IP address can try ten uploads per hour and 25 per day, and the site takes 100 new photos per day. Files are in `data/court-images` locally and in Vercel Blob in production. An admin can delete a photo.

The feedback form takes five messages per IP address per hour. They are read in `/admin`.

## Admin

`/admin` counts feedback, photos, visitor courts, and corrections, and links to each list. Sign-in is Google, NextAuth, and a JWT session.

Only `ADMIN_EMAILS` can open it.

Generate `AUTH_SECRET` with `npx auth secret`.

Set the same variables on Vercel. Production also needs `NEXTAUTH_URL=https://www.hoopfinder.fi`.

Transactional email uses [Resend](https://resend.com). Set `RESEND_API_KEY` and `EMAIL_FROM`.

For local development, set `EMAIL_LOG_ONLY=1` to print the message to the terminal instead of calling Resend. Open the confirmation link from that log.

## License

[GNU Affero General Public License v3.0](LICENSE).

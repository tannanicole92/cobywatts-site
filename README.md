# cobywatts.com

The personal brand site for Coby Watts. It's a small static site built with [Astro](https://astro.build). There's no server and no database.

## Editing words, links and photos

Almost everything lives in **`src/data/site.json`**:

| What | Where in site.json |
|---|---|
| Tagline, intro, "Currently:" sticker | `tagline`, `intro`, `currently` |
| Social links | `socials` |
| Audience numbers | `stats` (set `approved` to `true` once Coby signs off, and update `asOf`) |
| About page story | `about` |
| Clips on the Content page | `clips` (a local `video` file or a `url` to the post) |
| OWN Supplements section | `own` |
| Speaking topics and formats | `speaking` |
| Partnership formats | `work` |
| Press bio | `press` (set `bioApproved` to `true` once approved) |
| Which photo goes where | `photos` (file names in `public/images`, without `.webp`) |

Photos go in `public/images` as `name.webp` (about 1400px wide) plus `name-sm.webp` (about 700px wide). Videos go in `public/video` as H.264 `.mp4` with a `-poster.webp` frame.

## Running it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # outputs the finished site to dist/
```

## Before launch

- [ ] Coby approves the bio, About copy, "Currently:" line and stats (then flip the `approved` flags)
- [ ] Confirm partnerships@cobywatts.com receives mail (send a test from an outside address)
- [ ] Connect the contact form to a form service (Netlify Forms, Formspree, etc.), test it, then set `contact.formLive` to `true`
- [ ] Confirm the music in each clip is OK to host on the website (sounds licensed on Instagram or TikTok may not cover his own site)
- [ ] Add a privacy page
- [ ] Add a social share image (`og:image`)

## Deploying (later)

Deploy `dist/` to Vercel, Netlify or Cloudflare Pages by connecting this repo. Build command: `npm run build`; output directory: `dist`.

**Domain:** cobywatts.com is registered with Crazy Domains, and Google Workspace email runs on it. When pointing the domain at the host, **only add or change the website records (A / CNAME for `@` and `www`)**. Do not touch the MX, TXT (SPF, DKIM, verification) or other email records, or partnerships@ email will stop working. Take a screenshot of the current DNS records before changing anything.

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

## Deploying on Netlify

`netlify.toml` already holds the build settings (build command `npm run build`, publish folder `dist`).

1. In Netlify, choose **Add new site > Import an existing project > GitHub**, and pick `cobywatts-site`.
2. Leave the build settings as they are and deploy. You'll get a `something.netlify.app` address to check.
3. **Forms:** under **Forms**, turn on form detection and redeploy. Then add an email notification to partnerships@cobywatts.com. Send a test, and once it arrives set `contact.formLive` to `true` in site.json.
4. **Domain:** in **Domain management**, add `cobywatts.com`, and choose to keep DNS at Crazy Domains (don't switch nameservers to Netlify).

**DNS at Crazy Domains.** Google Workspace email runs on this domain. Only add or change these two website records:

| Type | Host | Value |
|---|---|---|
| A | @ (blank) | 75.2.60.5 |
| CNAME | www | your-site-name.netlify.app |

Delete any old A or CNAME records for `@` or `www` that point somewhere else. **Do not touch the MX, TXT (SPF, DKIM, verification) or other email records.** Take a screenshot of the DNS page before changing anything. Netlify adds the free HTTPS certificate once the records are live (it can take a few hours).

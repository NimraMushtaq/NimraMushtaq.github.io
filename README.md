# Nimra Mushtaq — Webflow Developer Portfolio

Static portfolio site built with plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.

```
index.html                  Homepage (Work, Experience, Expertise, About, Contact)
work/condado.html           Case study — Condado
work/tricension.html        Case study — Tricension (before/after slider)
work/new-brand.html         Case study — new brand website
work/multi-industry.html    Case study — Kreativ Ally agency work
css/style.css               All styles (tokens at the top: colours, fonts, spacing)
js/script.js                Menu, active nav, reveal animations, slider, back-to-top
assets/projects/            Placeholder screenshots (replace these)
assets/favicon.svg          Favicon
assets/og-image.png         Social share image (1200×630)
```

## Preview locally

Open `index.html` in a browser, or run a tiny server from this folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Project videos

Silent screen recordings live in `assets/video/` (`.mp4` + a `-poster.jpg` still). On desktop they
play when you hover a project; on phones they play when scrolled into view. To add or replace one,
convert the recording with:

```
ffmpeg -i input.mov -an -vf "fps=30,scale=1280:-2" -c:v libx264 -crf 27 -preset veryfast -pix_fmt yuv420p -movflags +faststart name.mp4
ffmpeg -ss 0.5 -i input.mov -frames:v 1 -vf scale=1280:-2 -q:v 4 name-poster.jpg
```

## Replacing the placeholder screenshots

Every placeholder is labeled "PLACEHOLDER · file-name" so you can tell which is which.

1. Take screenshots. For the hover-to-scroll previews, use **full-page screenshots at 1440px wide**
   (Chrome DevTools → Ctrl/Cmd+Shift+P → "Capture full size screenshot").
2. Convert them to `.webp` or `.jpg` (squoosh.app works well; aim for under ~300 KB each).
3. Put them in `assets/projects/`.
4. Search the HTML for the placeholder file name (e.g. `condado-cover.svg`) and change the `src`
   to your new file. Update the `alt` text to describe the real image, and update `width`/`height`
   to your image's real pixel size.

| Placeholder | Where it appears | Recommended image |
|---|---|---|
| `condado-cover.svg` | Homepage hero + Condado card + case study cover | Full-page, 1440 wide |
| `condado-01-service-page.svg` | Condado case study | A service/solutions page you built |
| `condado-02-components.svg` | Condado case study | A section/component, 1440×900 |
| `condado-03-mobile.svg` | Condado case study | Mobile screenshot, 390×844 |
| `tricension-before.svg` / `tricension-after.svg` | Tricension card + slider | Same page, same size, before and after |
| `new-brand-in-progress.jpg` | New brand project | Illustrative image until the site launches |
| `example-01…06-*.jpg` | Agency card + case study | Example designs (Freepik), labelled as not client work. Swap for real screenshots if you get them |
| `skincare-cover.svg` | Skincare card | Full-page screenshot of the live site |
| `event-booking-cover.svg` | Event booking card | Full-page screenshot of the live site |

For the before/after slider, both images must have the same dimensions.

## Adding your GitHub link

In `index.html`, find the `GITHUB:` comment in the Contact section, remove the comment markers
and replace `YOUR-USERNAME`.

## Deploying to Vercel

**Option A — GitHub (recommended, auto-deploys on every push)**
1. Create a new GitHub repository and upload the contents of this folder.
2. Go to vercel.com → Add New → Project → import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
4. Click Deploy.

**Option B — Vercel CLI**
```
npm i -g vercel
vercel        # run inside this folder; accept defaults
vercel --prod
```

**After the first deploy:** replace `https://your-domain.vercel.app` in the `og:url` and
`og:image` tags (in `index.html` and the four `work/*.html` pages) with your real URL, so link
previews on LinkedIn and email show the share image.

## Editing the design

Colours, fonts and spacing are CSS variables at the top of `css/style.css`. Change `--c-accent`
to try another accent colour. Fonts are Bricolage Grotesque (headings), Geist (body) and
Geist Mono (labels), loaded from Google Fonts.

Animations respect the visitor's "reduce motion" setting automatically.

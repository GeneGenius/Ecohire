# Eco-Hire Solutions website

Static website for Eco-Hire Solutions, portable toilet hire in Manzini, Eswatini.
Plain HTML, CSS and JavaScript. No framework, no build step, no backend.
Hosted on Render as a free static site at https://eco-hire-solutions.onrender.com.

```
render.yaml           Render settings (static site, serves public/ only)
README.md             this file (not published)
public/               everything in here is the website
  index.html          the page
  404.html            "page not found" page
  css/style.css       all styles
  js/main.js          unit counter, illustration, quotation form
  fonts/              Barlow and Barlow Semi Condensed (self-hosted, licence in fonts/OFL.txt)
  img/                favicon, Apple touch icon, social sharing image (og-image.jpg)
  favicon.ico         fallback icon for older browsers
  robots.txt, sitemap.xml
```

## Preview locally

From the project folder, run:

```
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000. Use a local server rather than double-clicking
`index.html`, so the fonts and paths load as they will online.

To preview the 404 page, open http://localhost:8000/404.html.

## Edit contact details

The WhatsApp number, phone numbers and email address appear in these places.
Search and replace each one across `public/`. For example, search for
`26879933223` and also for `7993 3223`.

| What | Where |
|---|---|
| WhatsApp number (`26879933223`) | `public/js/main.js`, line 4 (`WHATSAPP`): used by the quotation form |
| | `public/index.html`: "Chat with us on WhatsApp" in the order strip, the FAQ button, the footer, the mobile bottom bar, and the structured data in `<head>` |
| | `public/404.html`: the WhatsApp button |
| Main phone (`+268 7993 3223`) | `public/index.html` footer ("Call us"), the mobile bottom bar, and the structured data in `<head>` |
| | `public/js/main.js`, the "Copied…" message near the end |
| Alternative phone (`+268 7686 0732`) | `public/index.html` footer, and the structured data in `<head>` |
| Email (`kaeloinvestments@gmail.com`) | `public/js/main.js`, line 4 (`EMAIL`) |
| | `public/index.html` footer, and the structured data in `<head>` |
| Hours (`Monday to Sunday, 08:00 to 17:00`) | `public/index.html` footer, and `openingHoursSpecification` in the structured data in `<head>` |

Phone links use the international form without spaces, for example
`tel:+26879933223` and `https://wa.me/26879933223`.

## Site address

The site address is `https://eco-hire-solutions.onrender.com`. It appears in these
three files:

1. `public/index.html`, in the block marked `SITE ADDRESS` in `<head>`: the canonical
   link, `og:url`, `og:image`, and `@id`, `url` and `image` in the structured data
2. `public/robots.txt`: the `Sitemap:` line
3. `public/sitemap.xml`: the `<loc>` line

If Render gives the site a different address (see "Deploy to Render"), or you add
a custom domain later, search and replace `https://eco-hire-solutions.onrender.com`
across `public/` and push.

## Gallery photos

The gallery shows four photos from `public/img/gallery/`. Each is an
800 × 1000 WebP (the 4:5 frame), under 200 KB, with camera data removed.
They use `loading="lazy"`, so they load only when a visitor scrolls to the gallery.

| Caption | File |
|---|---|
| Unit, inside | `unit-inside.webp` |
| Unit being cleaned | `unit-being-cleaned.webp` |
| Delivery to site | `delivery-to-site.webp` |
| Unit at an event | `units-at-an-event.webp` |

The full-size originals are kept in `photos/`. That folder sits outside `public/`,
so it is never published, and it is listed in `.gitignore`, so it is not pushed
to GitHub. Keep your own backup of the originals.

**To replace or add a photo**

1. Convert it to WebP, 800 × 1000, under 200 KB. On a Mac, install the converter
   once with `brew install webp`, then:
   ```
   cwebp -q 75 -resize 800 1000 photos/new-photo.jpg -o public/img/gallery/new-photo.webp
   ls -lh public/img/gallery
   ```
   Crop the photo to portrait (4:5) first, or it will be stretched. If the file
   is over 200 KB, run it again with a lower `-q`, such as 65.
2. In `public/index.html`, find the `id="gallery"` section and copy one `<figure>`
   line. Change the file name, the `alt` text (describe what the photo shows,
   for people who cannot see it) and the caption. Keep `loading="lazy"`:
   ```html
   <figure><img src="img/gallery/new-photo.webp" alt="Describe what the photo shows" width="800" height="1000" loading="lazy" decoding="async"><figcaption>Caption</figcaption></figure>
   ```
   Four photos fill one row on desktop and two rows of two on phones.

## Deploy to Render

The site deploys from the GitHub repository using `render.yaml`. Static sites on
Render are free and have no compute plan, but they count against the workspace's
monthly included bandwidth.

**First deploy**

1. Push the project to GitHub (repository `GeneGenius/Ecohire`, branch `main`).
2. Sign in at https://dashboard.render.com and connect your GitHub account.
3. Click **New**, then **Blueprint**, and choose the `Ecohire` repository.
   Render reads `render.yaml` and shows one static site called `eco-hire-solutions`.
4. Click **Apply** (or **Deploy Blueprint**). Render runs the no-op build
   command and publishes the `public/` folder.
5. When it finishes, open the site's page in the dashboard and copy its
   `onrender.com` address. If the address is anything other than
   `https://eco-hire-solutions.onrender.com` (for example, if Render added a suffix
   because the name was taken), update it as described in "Site address" and push.
6. Check these:
   - http://eco-hire-solutions.onrender.com redirects to https
   - an address that does not exist, such as `/test-missing`, shows the
     "Page not found" page. Render's docs do not say whether static sites serve
     `404.html` automatically, so check this after the first deploy.

**Updates**

Every push to `main` redeploys the site automatically (`autoDeployTrigger: commit`
in `render.yaml`). Render clears its cache on each deploy, so changes show at once.

**What `render.yaml` sets**

- `runtime: static` and `staticPublishPath: ./public`: only `public/` is served.
  `README.md`, `render.yaml` and the git history are never published.
- `buildCommand`: Render requires one, so it is set to a command that does nothing.
- Headers: fonts are cached for a year, images for a week, and every page sends
  `X-Content-Type-Options` and `Referrer-Policy`.

## Notes

- The quotation form stores nothing. It checks the details, then opens WhatsApp or
  the visitor's email app with the request filled in. The visitor presses send.
- Opening hours (Monday to Sunday, 08:00 to 17:00) appear in two places: the footer
  in `public/index.html` and `openingHoursSpecification` in the structured data in
  `<head>`. If the hours change, update both.

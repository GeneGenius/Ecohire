# Eco-Hire Solutions website

Static website for Eco-Hire Solutions, portable toilet hire in Manzini, Eswatini.
Plain HTML, CSS and JavaScript. No framework, no build step, no backend.

```
index.html        the page
404.html          "page not found" page (Cloudflare Pages serves it automatically)
css/style.css     all styles
js/main.js        unit counter, illustration, quotation form
fonts/            Barlow and Barlow Semi Condensed (self-hosted, licence in fonts/OFL.txt)
img/              favicon, Apple touch icon, social sharing image (og-image.jpg)
favicon.ico       fallback icon for older browsers
robots.txt, sitemap.xml
_headers          Cloudflare Pages caching rules for fonts and images
```

## Preview locally

From this folder, run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Use a local server rather than double-clicking
`index.html`, so the fonts and paths load as they will online.

To preview the 404 page, open http://localhost:8000/404.html.

## Edit contact details

The WhatsApp number, phone numbers and email address appear in these places.
Search and replace each one across all files. For example, search for
`26879933223` and also for `7993 3223`.

| What | Where |
|---|---|
| WhatsApp number (`26879933223`) | `js/main.js`, line 4 (`WHATSAPP`): used by the quotation form |
| | `index.html`: "Chat with us on WhatsApp" in the order strip, the FAQ button, the footer, the mobile bottom bar, and the structured data in `<head>` |
| | `404.html`: the WhatsApp button |
| Main phone (`+268 7993 3223`) | `index.html` footer ("Call us"), the mobile bottom bar, and the structured data in `<head>` |
| | `js/main.js`, the "Copied…" message near the end |
| Alternative phone (`+268 7686 0732`) | `index.html` footer, and the structured data in `<head>` |
| Email (`kaeloinvestments@gmail.com`) | `js/main.js`, line 4 (`EMAIL`) |
| | `index.html` footer, and the structured data in `<head>` |
| Hours (`Monday to Sunday, 08:00 to 17:00`) | `index.html` footer, and `openingHoursSpecification` in the structured data in `<head>` |

Phone links use the international form without spaces, for example
`tel:+26879933223` and `https://wa.me/26879933223`.

## Domain

`https://ecohiresolutions.com` is a placeholder. When the real address is known,
replace it in these three files:

1. `index.html`, in the block marked `SITE ADDRESS` in `<head>`: the canonical link,
   `og:url`, `og:image`, and `@id`, `url` and `image` in the structured data
2. `robots.txt`: the `Sitemap:` line
3. `sitemap.xml`: the `<loc>` line

One search and replace of `https://ecohiresolutions.com` across the folder covers
all three files.

## Swap in photos

The gallery currently shows drawings, marked "Draft". To use real photos:

1. Convert each photo to WebP, about 800 px on the long side, for example
   `cwebp -q 78 -resize 800 0 unit-outside.jpg -o img/gallery/unit-outside.webp`.
   Use portrait photos, since the frames are 4:5.
2. In `index.html`, find the `id="gallery"` section. In each `<figure>`, replace the
   `<svg>…</svg>` with an image, keeping the caption:
   ```html
   <img src="img/gallery/unit-outside.webp" alt="Describe what the photo shows"
        width="800" height="1000" loading="lazy"
        style="display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;border-radius:8px">
   ```
3. Delete the line `<p class="note">Draft: these drawings hold the places for real photos.</p>`.

## Deploy to Cloudflare Pages

Nothing needs building. Either way below works:

**Upload directly**

1. In the Cloudflare dashboard, go to Workers & Pages, then Create, then Pages,
   then "Upload assets".
2. Name the project and drag in this folder. Leave out `.git` and `README.md`;
   the rest of the folder is the site.
3. Deploy. Cloudflare gives you a `*.pages.dev` address.

**From a Git repository**

1. Push this folder to GitHub or GitLab.
2. In Cloudflare, go to Workers & Pages, then Create, then Pages, then
   "Connect to Git", and choose the repository.
3. Set Framework preset to "None", leave the build command empty, and set the
   build output directory to `/`.
4. Every push to the main branch then redeploys the site.

**Afterwards**

- Add your domain under the project's Custom domains, then update the placeholder
  domain (see "Domain" above) and redeploy.
- Optionally, submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Notes

- The quotation form stores nothing. It checks the details, then opens WhatsApp or
  the visitor's email app with the request filled in. The visitor presses send.
- Opening hours (Monday to Sunday, 08:00 to 17:00) appear in two places: the footer
  in `index.html` and `openingHoursSpecification` in the structured
  data in `<head>`. If the hours change, update both.

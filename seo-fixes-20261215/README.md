# ICG public-site SEO fixes — ready for GPT (prepared by Muse, 2026-12-15)

Built from the LIVE pages fetched 2026-12-15 (~01:10 CT). The live public site
(theinsuranceclaimsguide.com) is served by Vercel from this repo's project, and
the deployed state is ahead of the local clone — so these files were corrected
from the live HTML itself. Drop each file over its counterpart in the Vercel
project (paths mirror the repo's `public/` layout; the homepage file is the
launching-soon page currently served at `/`), rebuild/redeploy, and the fixes
are live. Every change is confined to SEO elements: H1/headings, meta, canonical,
Open Graph, JSON-LD, sitemap. No layout or copy redesign — headline wording
changes are the H1 fixes themselves, and the old headline words are preserved
on the page (see per-file notes).

## Files and changes

1. **index.html** (serves `/`)
   - H1 was "Something New Is Launching Soon" — named neither the business nor
     the topic. Now: "The Insurance Claims Guide — Insurance Claim Help,
     Education & Books".
   - The old words moved into the tagline paragraph (same element, same class):
     "Something New Is Launching Soon — Be Prepared. Be Informed. Get Results."
   - Title, description, canonical, OG, Twitter and the Organization/WebSite
     JSON-LD were already correct — untouched.

2. **launching-soon-es.html** (serves `/launching-soon-es.html`)
   - Same fix in Spanish: H1 now "The Insurance Claims Guide — Ayuda y
     educación sobre reclamos de seguros"; tagline keeps "Algo nuevo llega muy
     pronto — …".

3. **books/index.html** (serves `/books/`)
   - The page had NO Open Graph, NO Twitter cards, NO JSON-LD. Added all three
     (mirrors the homepage's Organization/WebSite graph; og:image = the
     existing /icg-logo.png).
   - H1 was the slogan "Claim Knowledge You Can Keep on Your Shelf." The hero
     eyebrow above it already names the business + series, so the eyebrow
     became the H1 (its class styling is element-agnostic — rendered look
     unchanged) and the slogan became an H2 with a copied size rule
     (`.books-hero h2.h1look`, identical values to the `.books-hero h1` rule)
     so the headline renders at exactly the same size.

4. **ai-and-privacy.html** — live and public, but it had NO meta description,
   NO canonical, NO OG/Twitter. Added all of them after the `<title>`.
   H1 left as the article title ("AI & Privacy"); the business is in the
   title tag and the page eyebrow.

5. **should-i-get-a-public-adjuster.html** — same gaps, same fix. H1 left as
   the article title.

6. **sitemap.xml** — was 3 URLs; the two article pages above are live (200)
   but were missing. Added both (5 URLs total). Everything else unchanged.

## Also found (not in these files — your call)

- SiteSentinence live check on theinsuranceclaimsguide.com (2026-12-15,
  grade B): no Content-Security-Policy, no X-Frame-Options/frame-ancestors,
  no X-Content-Type-Options headers (warnings); no Referrer-Policy /
  Permissions-Policy (info). On Vercel these are one `headers` block in
  vercel.json. Security headers are outside the SEO pass scope, so they were
  not changed here — flagging for the ICG lane.
- The full technical-SEO audit in SiteSentinence is the signed-in flow; the
  checks above are its public live check plus Muse's page-detail crawl of
  every public page (titles, descriptions, H1s, heading order, canonicals,
  image alt text — all images on the five public pages carry alt text).

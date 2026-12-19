# Sudarshan B S — Digital Marketing Portfolio

A responsive, dependency-free static website. Content and profile photo are based on the two supplied portfolio archives. The layout is original, inspired by the reference site's section structure. No invented revenue, client reviews, or employment dates.

## Preview locally
Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and open http://localhost:8000.

## Publish using GitHub Pages
1. Create a public GitHub repository, e.g. `portfolio` (or `YOUR-USERNAME.github.io` for a root site).
2. Upload the contents of this folder, not the folder or ZIP itself. Keep `root directory` intact.
3. Commit the files to `main`.
4. Open repository Settings → Pages → Build and deployment → Deploy from a branch.
5. Choose `main` and `/ (root)`, then Save.
6. Open the live URL shown by GitHub Pages. For a project repository it normally follows `https://YOUR-USERNAME.github.io/portfolio/`.

## Customize
- `index.html`: copy, projects, links, metadata and structured data.
- `styles.css`: colors, layout and responsive breakpoints.
- `script.js`: navigation, project filters and mailto enquiry form.
- `root directoryprofile-photo.jpg`: original portrait.

The contact form opens the visitor's email app; it does not collect or send data from a backend. To receive submissions directly, integrate a form service and add an appropriate privacy notice. Before publishing, confirm contact details and permission to publicly show project associations. Add verified case studies, metrics and screenshots when available. Add a canonical URL and absolute Open Graph image URL once your domain is known. Project links and employment details were preserved from the supplied files, not independently verified.

## Skillfloor case study
Click the Skillfloor card to open skillfloor.html. All ten screenshots are in root directoryskillfloor/. Confirm permission to publish internal reporting screenshots before uploading to a public repository.

## V3 update
Upload all files and nested assets from this archive to the same GitHub Pages publishing directory. Ten evidence images use local descriptive JPG filenames. The header CTA opens LinkedIn. Project cards use domain favicons fetched by the browser from Google with brand-name fallback; these are not verified full logos.

## V4 image fix
The original portrait and all ten evidence thumbnails are embedded in the HTML as data URLs. The screenshot viewer also uses the embedded image. Original JPG files are retained for direct links and future editing. Upload index.html, skillfloor.html and case.js together with the remaining files.

## V5 update: brand logos and a case study for every project
- Every project card shows the brand's real logo (`root directorylogos/`) and opens its own case-study page:
  `skillfloor.html`, `eflot.html`, `rubixe.html`, `njgranite.html`, `nandi.html`, `samruddhi.html`.
- All case pages use the original Skillfloor page design: dark hero (now with the brand logo), section menu on the left, metric tiles, evidence screenshots with the full-size viewer, and a "Next project" link.
- Eflot and Rubixe pages include a Google Search Console snapshot (13 Sep – 12 Dec 2026), labelled as site-wide data, not attributed growth.
- WordPress project pages include desktop and mobile homepage screenshots captured in December 2026, the site structure and the conversion paths.
- Images are embedded in the HTML (like V4) and also kept as files under `root directory` for direct links.
- Each page ends with a "Results" section saying results will be added. Replace that text when you have reporting to show.
- Layout, colours and fonts of V4 are unchanged; new styles are appended at the end of `styles.css`.

## Add a Meta Ads campaign
1. Open meta-projects.js on GitHub and click the pencil. Copy the example from the opening brace through the closing brace and comma. Paste it directly below window.metaProjects = [ and above the /* comment. Leave the original example inside its comment for next time.
2. Replace the text inside the quotes. Use verified figures only. For highlight use a short label like "₹240 CPL" only if accurate. Leave image and link empty if unused.
3. For optional proof, upload a redacted screenshot to the repository root first. Set image to "campaign-01.webp" using the exact filename and extension. Use a public HTTPS link for an optional full case study. Check client permission and hide IDs, personal details and private budgets before uploading.
4. Commit changes to the published branch. The new cards appear first under All projects and Digital marketing. The Meta Ads filter appears automatically. Repeat for each campaign, keeping a comma after every closing brace.
5. Check the live site on mobile and desktop after deployment. If the cards disappear, check quotes and commas in meta-projects.js.

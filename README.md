# Kevin Dai — portfolio

Open `index.html` directly, or run `npm ci` followed by `npm run dev` for a preview at http://127.0.0.1:5173/. The site is static and can be served from the root of a GitHub Pages branch. The rendered site needs no API keys, server, or external fonts.

## Editing

Run `npm run build` after changing the source templates. The build regenerates the root HTML files and copies the finished site into `dist/`. Commit the generated HTML together with the source for branch-based GitHub Pages.

- `src/pages.js` defines the navigation, homepage, page layouts, and links.
- The `reels` list in `src/pages.js` sets the Instagram shortcodes and captions for “Outside the lab” on the homepage and About page. Each caption links to the original Reel if the Instagram player is unavailable.
- `src/projects.js` contains project summaries, results, and galleries.
- `src/experience.html`, `src/papers.html`, and `src/resume.html` supply the detailed text. Keep `assets/Kevin-Dai-Resume.pdf` in sync with the résumé.
- `site.js` handles gallery controls. `style.css` contains the shared screen and print styles.
- The ATOMS poster preview is rendered from Kevin’s original PDF. The Green Technology Lab poster and eight lab photos are the original JPEGs. Each research card links to the full-size poster.
- SocialEYES uses an original smart glasses illustration, the [Mentra miniapp icon](https://github.com/yukevindai/SocialEyes/blob/main/apps/mentra/icon.png), and the [team’s Devpost demo](https://devpost.com/software/socialeyes-lkw3nq).
- `assets/kevin.png` is the original Golden Gate Bridge photo. Other media includes Kevin’s event photos, a silent Chem-E-Car video excerpt, original research diagrams, [Vision OS hardware photos](https://github.com/yukevindai/VisionOS), and [Colattice screenshots](https://github.com/yukevindai/colattice).
- Kevin supplied the HackRice and NVIDIA Spark Hacks team photos and the [live CoFlow site](https://try-coflow.us/) screenshot. The [CoFlow demo](https://devpost.com/software/coflow-ckxe2h) supplies its video and code review still. Its mark comes from [the team repository](https://github.com/WoodyPython/hackrice-multiplayer-agents). Swarm uses Kevin’s bee logo, the [NVIDIA mark](https://github.com/simple-icons/simple-icons/blob/develop/icons/nvidia.svg), and [Team RouteWise’s Toronto map](https://github.com/zhechengyin/Nvidia_Spark_Hack) with data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

The layout takes inspiration from [Arnab Majumder’s portfolio](https://arnabmaj24.github.io/). Bebas Neue, Caveat, Space Grotesk, Inter, and JetBrains Mono are served locally with license notices in `assets/`.

## Marks

Expecta uses the [Cursor cube](https://cursor.com/en-US/brand) and Kevin’s four photos from the Toronto hackathon.

Local copies identify the relevant institutions, publications, and events. The three journal entries use the common ACS publisher emblem. Sources include [IESO](https://www.ieso.ca/), [UTCV](https://www.utcv.ca/), [ATOMS Laboratory](https://atoms.mie.utoronto.ca/), [University of Toronto](https://www.utoronto.ca/), [ACS](https://www.acs.org/), [Cal Hacks](https://calhacks.io/), [LA Hacks](https://lahacks.com/), [AIChE](https://www.aiche.org/), and [Colattice](https://github.com/yukevindai/colattice). The marks belong to their respective owners.

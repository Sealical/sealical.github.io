# sealical.github.io

Personal homepage of Tianyidan Xie at https://sealical.github.io/, plus the project pages for PhysCodeBench, PhysLayer, CineAGI, and EgoMonth.

The site is plain HTML with one shared stylesheet. It needs no build step and loads nothing from other domains.

## Preview

```bash
python3 -m http.server 8766
```

Open http://localhost:8766/.

## Layout

| Path | Content |
| --- | --- |
| `index.html` | Homepage: bio, news, publications, industry research, experience |
| `assets/site.css` | The only stylesheet, used by the homepage and every project page |
| `assets/site.js` | Copy button for BibTeX, hover playback for publication thumbnails, in-view playback for result clips |
| `assets/fonts/` | Source Sans 3 for all text, and LXGW WenKai cut down to the four characters of the Chinese name. Both are under the SIL Open Font License, see the `OFL-*.txt` files |
| `assets/clips/` | Short silent clips that play when a publication thumbnail is hovered |
| `personal-assets/images/` | Publication thumbnails |
| `physcodebench/`, `physlayer/`, `cineagi/`, `egomonth/` | One project page each, with its own `assets/` and maintenance notes in `README.md` |
| `moonlight/` | A separate standalone page with its own styles |
| `blog/`, `2018/`, `archives/`, `categories/`, `tags/`, `css/`, `js/`, `fonts/`, `img/` | The original 2018 blog, kept at its old URLs |

The LTE project page at `/st-mem/` is served from the separate `Sealical/st-mem` repository. It carries its own copy of `assets/site.css`, `assets/site.js`, and `assets/fonts/`. After changing those files here, copy them there as well.

## Common edits

**Add a news item.** Add an `<li>` at the top of the `news` list in `index.html`.

**Add a publication.** Copy an `<article class="pub">` block in `index.html`. Keep the full author list, wrap your own name in `<span class="me">`, and mark equal contribution with `*` and corresponding authors with `†`. A thumbnail of any shape works because it is fitted into a 16:10 box.

**Add a hover clip.** Put a short muted MP4 in `assets/clips/` and add a `<video>` after the thumbnail image, as the first two publications do. About 480 pixels wide and under 100 KB is enough.

**Add a portrait.** Save a square photo as `assets/portrait.jpg` and uncomment the `<img class="portrait">` line near the top of `index.html`.

**Add a project page.** Copy one of the existing project folders. Every page uses the same order: title, authors, venue, link buttons, teaser, abstract, method, results, citation. Section headings are plain nouns.

Update the Person JSON-LD in `index.html` when the bio changes, and the `citation_*` meta tags and JSON-LD of a project page when its authors or venue change.

## Hosting

GitHub Pages serves the `master` branch from the repository root. `.nojekyll` keeps it a plain static site.

## Image sources

Publication thumbnails come from the author's papers and project pages, resized and encoded as WebP. Ownership of the research figures remains with their original authors.

| Thumbnail | Source |
| --- | --- |
| LTE | https://sealical.github.io/st-mem/assets/st_mem_teaser.png |
| PhysCodeBench | Author-provided overview, full resolution in `personal-assets/images/physcodebench-overview.png` |
| PhysLayer | https://arxiv.org/html/2604.23574v1/teaser_image_v4.png |
| CineAGI | https://arxiv.org/html/2604.23579v1/qualitative.png |
| Anywhere | https://anywheremultiagent.github.io/static/documents/teaser.png |
| EgoMonth | https://arxiv.org/html/2608.13113v1/teaser.png |

The LTE hover clip is cut from the project film in the `st-mem` repository. The PhysCodeBench hover clip is the cloth simulation from `physcodebench/assets/videos/`.

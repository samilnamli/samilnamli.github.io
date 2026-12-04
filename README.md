# samilnamli.github.io

Personal research website of A. Samil Namli. It's a small Jekyll site built in the style of
[hkaraca.com](https://hkaraca.com), which is a customised version of the
[al-folio](https://github.com/alshedivat/al-folio) theme. GitHub Pages builds it automatically,
so you don't need GitHub Actions or any plugins.

## Where things live

| To change…                         | Edit                                   |
| ---------------------------------- | -------------------------------------- |
| Bio, callout box, contact lines    | `index.md`                             |
| Name, email, GitHub/LinkedIn/Scholar/ORCID | `_config.yml`                  |
| News & highlights                  | `_data/news.yml`                       |
| Publications (+ which are "selected") | `_data/publications.yml`            |
| Projects (currently unpublished)   | `_data/projects.yml`; to publish, delete `published: false` in `projects.html` |
| CV page (currently unpublished)    | `_data/cv.yml`; to publish it, follow the note at the top of `cv.html` |
| Hide/show a paper                  | `hidden: true` on its entry in `_data/publications.yml` |
| Colours / styles                   | `assets/css/main.css` (`--global-theme-color` etc. at the top) |
| Navigation order                   | `nav_order:` in `publications.html`, `projects.html`, `cv.html` |

### Add your photo
Save it as `assets/img/prof_pic.jpg` (a portrait about 600×800 works well), then uncomment
`image: /assets/img/prof_pic.jpg` in `index.md`.

### Add a publication
Copy an entry in `_data/publications.yml`. Fields:

- `id`: a unique key such as `namli2027foo`, also used as the BibTeX key
- `title`, `url` (where the title links to), `year`
- `authors`: a list of `{ name, url, me: true, equal: true }`. `me` underlines your name and
  `equal` adds the * equal-contribution marker.
- `venue` (published papers) and/or `note` (e.g. "Under review at …")
- `preview`: an image file in `assets/img/publication_preview/`. If there's no image, set `abbr`
  instead (e.g. `"ICML"`) to show a badge.
- `selected: true` lists it under "selected publications" on the about page
- `links`: a list of `{ type, label, url }`. `type` picks the icon and can be paper, code,
  project, slides, poster, video, doi, data, arxiv or link.
- `abstract`, `bibtex`: paste the text in as-is under `|-`, indented by four spaces

## Preview locally (optional)

```bash
bundle install
bundle exec jekyll serve      # then open http://localhost:4000
```

## Deploy on GitHub Pages

1. On GitHub, create a **public** repository named exactly `samilnamli.github.io`. Leave it
   empty, with no README or license.
2. Push this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial website"
   git remote add origin https://github.com/samilnamli/samilnamli.github.io.git
   git push -u origin main
   ```
3. In the repo, open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a
   branch**, then select branch **main** and folder **/ (root)**.
4. After a minute or two the site is live at <https://samilnamli.github.io>. Each later
   `git push` rebuilds it.

### Custom domain (optional)
1. Buy or claim a domain. The GitHub Student Developer Pack has included free first-year
   domains from partner registrars; check the current offers.
2. At your registrar, add four `A` records for the bare domain pointing to `185.199.108.153`,
   `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. Also add a `CNAME` record for
   `www` pointing to `samilnamli.github.io`.
3. In **Settings → Pages → Custom domain**, enter the domain and save. GitHub commits a `CNAME`
   file for you. Once the certificate is ready, tick **Enforce HTTPS**.
4. Set `url:` in `_config.yml` to the new domain.

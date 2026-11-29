# wmaminc.com — read before changing anything

`index.html` here is GENERATED. The real source of the website and the back office is `site/index.html` in the private
repo **CSI2026/wmam-server** (since 2026-11-29: the back office is private and no longer part of this public repo).

To change the site: edit `wmam-server/site/index.html`, run `node tools/build-site.js` there (it writes this
`index.html`), push wmam-server, then push this repo. Never put pay plans, payroll, contracts or any back-office code
directly into this repo — everything here is public on GitHub.

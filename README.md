# Robin Tapiru, portfolio

Static site: plain HTML, CSS and a little JavaScript. A GitHub Actions workflow deploys the `public/` folder on every push to `main`:
https://kuyaloy.github.io/robintapiru.com/

## Edit
- Projects, jobs and skills: `src/projects.mjs`; the longer list of other sites: `src/more.mjs`
- Home page: `src/home.mjs`; the other pages: `src/build.mjs`
- Look: `public/css/site.css` (colours, type and spacing are the variables at the top)

Then write the pages again, with Node 20 or newer and nothing to install:

```
node src/build.mjs
```

Commit `public/` too. The pages in it are built, so don't edit them by hand.

## Add a project
1. Take screenshots: `<slug>-home.png` and `<slug>-inner.png` at 1440 wide, `<slug>-phone.png` at 390 wide.
2. `python src/images.py <folder with the screenshots>` (needs Pillow)
3. Add one entry to `src/projects.mjs`. `page: true` gives it a page of its own; pick its colour in `TONES` in `src/build.mjs`.
4. `node src/build.mjs`

## Moving to a custom domain
1. In `src/build.mjs`, change `SITE`, then build.
2. Set the domain in the repo's Settings > Pages and add the DNS records GitHub shows.

Fonts: Archivo and Geist, both SIL Open Font License.

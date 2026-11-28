# Kalima Consulting practice site — rules for Claude

This is a plain static site: HTML + CSS + a little JS. No frameworks, no build step, no npm.
It is hosted on GitHub Pages from the `main` branch. Pushing to `main` publishes the site.

## Structure
- `index.html`: homepage. The "Latest" grid shows the 3 newest items.
- `about.html`: about page.
- `projects/index.html`: list of all projects as cards, newest first.
- `projects/<short-name>/index.html`: one folder per project.
- `projects/_template/`: copy this to start a new project. Never edit it for a real project.
- `notes/index.html`: notes, newest first, each an `<article>`.
- `assets/css/site.css`: the ONLY stylesheet. Brand colours live in `:root` variables.
- `assets/js/site.js`: draws the shared header + footer. The menu is the `NAV` list.
- `assets/img/`: logos and images.

## Rules
- Use the CSS variables (`--brand`, `--brand-dark`, `--brand-light`, etc.). Never hard-code new colours.
- Brand blue is `#01458E` with white. Font is Nunito.
- Every page must have `<div id="site-header"></div>`, `<div id="site-footer"></div>`, and the
  `site.js` script tag with the correct `data-root` (`""` at top level, `"../"` one folder deep,
  `"../../"` two folders deep). Asset paths must use the same prefix.
- Folder names: lowercase, hyphens, no spaces (e.g. `budget-calculator`).
- Every page needs a real `<title>` and `<meta name="description">`.
- Images need `alt` text (empty `alt=""` only for decorative images).
- Keep images under 300 KB; resize before adding.
- A project page may include its own `<style>`/`<script>` for that project only. Shared styles go in `site.css`.

## Adding a new project
1. Copy `projects/_template/` to `projects/<short-name>/`.
2. Replace `PROJECT_TITLE` and `PROJECT_SUMMARY`; delete the template comment; add the content.
3. Add a card at the top of the grid in `projects/index.html` (with month + year in `.meta`).
4. Add it to the homepage "Latest" grid; keep at most 3 cards there.
5. Check the links work, then commit with a short message like `Add project: budget calculator` and push.

## Adding a note
Add a new `<article>` at the top of `notes/index.html` (h2 title, date line, paragraphs).

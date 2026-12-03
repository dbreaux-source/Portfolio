# Dustin Breaux's Portfolio

A responsive, accessible portfolio website built with HTML, CSS and JavaScript for my web development class.

- **Live site:** https://dbreaux-source.github.io/Portfolio/
- **Repository:** https://github.com/dbreaux-source/Portfolio

## Pages

| Page | What it contains |
|---|---|
| `index.html` | Home page with an introduction and my featured skills |
| `projects.html` | My projects, each with a show/hide details button |
| `about.html` | About me, a contact form with validation, and a live GitHub profile card |
| `interactive.html` | JavaScript practice: a fact button, a live name preview, and an add/remove goals list |
| `form.html` | A feedback form with validation and an API call |

## Design

**Color palette** (defined once as CSS variables and used on every page):

| Use | Color |
|---|---|
| Page background | `#f5f6fa` |
| Cards | `#ffffff` |
| Text and dark header/footer | `#1f2430` |
| Links and skill chips | `#3b5bdb` |
| Accent (headings in header, buttons) | `#f59f00` |

**Fonts:** Poppins for headings and Inter for body text, loaded from Google Fonts.

**Spacing:** all spacing uses an 8px system (8, 16, 24, 32 and 48px) set as CSS variables.

### Gestalt principles
- **Proximity:** I used consistent 8px spacing to keep headings close to their own text and to separate unrelated groups.
- **Common region:** I put each section inside a white card with a shadow so related content reads as one unit.
- **Similarity:** I styled the skill chips and all buttons identically so users can recognize them as the same kind of element.

## Responsive layout

The layout is mobile-first and uses CSS Grid for the page and cards and Flexbox for the navigation and skill chips. I tested it at three widths:

- **320px (mobile):** one stacked column.
- **768px (tablet):** the header puts the navigation beside the title and the main content uses two columns.
- **1200px (desktop):** the home page uses a 2:1 layout, the projects page uses three columns, and the about page uses two.

## Accessibility

### Fixes
- Added a "Skip to main content" link at the top of every page so keyboard users can bypass the navigation.
- Added `id="main"` to `<main>` on every page after WAVE flagged a broken skip link on the home and projects pages.
- Added `aria-current="page"` and an orange underline to the current page's navigation link so users know where they are.
- Changed the keyboard focus outline to dark on light backgrounds so it meets the 3:1 contrast minimum.
- Linked every form field to a visible `<label for>` so screen readers announce each field correctly.
- Grouped related radio buttons in a `fieldset` with a `legend` on the contact form.
- Made error messages visible text that starts with "Error:", with a thicker border, so errors do not depend on color alone.
- Connected error messages to their fields with `aria-describedby` and `aria-invalid` so screen readers announce them.
- Moved keyboard focus to the first invalid field when a form is submitted with errors.
- Added `aria-expanded` and `aria-controls` to the show/hide buttons so screen readers know whether a section is open.
- Added alt text to the generated GitHub profile image.

### Color contrast
All text and background combinations meet WCAG AA (at least 4.5:1 for text). Ratios I calculated with the WCAG formula:

| Combination | Ratio |
|---|---|
| Body text on page background | 14.4:1 |
| Text on white cards | 15.5:1 |
| Links on white | 5.7:1 |
| White text on dark header/footer | 15.5:1 |
| Orange on dark header | 7.3:1 |
| Button text on orange | 7.3:1 |
| White text on blue skill chips | 5.7:1 |
| Error text `#b42318` on white | 6.6:1 |

### Testing
- Ran the WAVE accessibility checker on the live pages. The home, projects, about and interactive pages each report 0 errors, 0 contrast errors and 0 alerts.
- Tested with the keyboard only (Tab, Enter and Space) to confirm every button, link and form field can be reached and used.
- Tested layouts at 320px, 768px and 1200px with Chrome DevTools device emulation.

## JavaScript features

- **Show/hide project details (`projects.js`):** each button uses `querySelector` and `addEventListener` to open and close its details without reloading the page.
- **Contact form validation (`script.js`):** the form blocks submission when required fields are empty or the email is invalid, shows error messages in the page, and clears each error when the user fixes the field.
- **GitHub profile card (`script.js`):** a `fetch()` call to the GitHub API displays my profile picture, name and repository count, with a fallback message if the request fails.
- **Interactive page (`interactive.js`):** a button that cycles through facts, an input whose border color and message change as I type, and a goals list where items are added with `createElement` and `appendChild` and removed with a button.
- **Feedback form (`form-validation.js`):** validates empty fields, email format and phone number format, clears errors as the user starts correcting, and calls a free public API after a successful submit, with `response.ok` and `.catch()` error handling.

## File structure

```
index.html
projects.html
about.html
interactive.html
form.html
style.css
script.js
projects.js
interactive.js
form-validation.js
dustin-wireframe.png
README.md
```

## Known limitations

- The forms validate input but do not send it anywhere, because GitHub Pages is a static host and has no server.
- The GitHub API limits how many requests it accepts per hour, so the profile card or quote may show a fallback message if the site is refreshed many times.

## Tools used

HTML, CSS (Grid and Flexbox), JavaScript, Google Fonts, WAVE, Chrome DevTools, GitHub and GitHub Pages.

# Thilakar - Portfolio

Static site: HTML, CSS and vanilla JavaScript. No build step and no npm install.

## Run locally
    python3 -m http.server 8000
Open http://localhost:8000

## Customise
- `js/config.js` - profile, stats, skills, experience, education, links, form and GitHub settings.
- `js/projects.js` - project data (the `PROJECTS` array at the top).
- `css/style.css` - colour, type and spacing tokens in `:root`.
- `assets/resume.pdf` - replace to update the download.
- `assets/images/` - project art is illustrative; replace `map/lock/video/assets.svg` with approved screenshots
  (keep the names, or change the extension in `projects.js`).
- `index.html` - page title, meta/Open Graph tags, JSON-LD and fallback text are static, for SEO. Edit them too.

## Before publishing (checklist)
- [ ] Confirm the lines marked VERIFY in `config.js` (availability, location).
- [ ] Get approval to describe employer/customer projects; check the problem and solution wording.
- [ ] Add LinkedIn and GitHub URLs, and a photo.
- [ ] `assets/resume.pdf` contains your phone number. Remove it from the PDF if you do not want it public.

## GitHub section
Hidden until `github.username` is set. Repositories, stars, languages and events come from the public REST API
(unauthenticated limit: 60 requests per hour per visitor IP). The contribution graph uses the third-party
service github-contributions-api.jogruber.de; set `showContributions: false` to turn it off.

## Contact form
Until configured, the button opens a pre-filled draft in the visitor's email app.
- Formspree: `provider: "formspree"`, set `formspreeId`.
- EmailJS: `provider: "emailjs"`, set `serviceId`, `templateId`, `publicKey`.
  The template receives `name`, `email`, `subject`, `message`.
"Message sent" appears only after the service returns a success response.

## Deploy
- GitHub Pages: push the folder, then Settings > Pages > deploy from the branch root.
- Netlify: drag the folder onto the deploy area.
- Vercel: import the repository, framework preset "Other", no build command.

After deploying, add `canonical`, `og:url` and `og:image` with your domain, then run Lighthouse.

## Notes
- Libraries load from jsDelivr with pinned versions. If they fail, content still shows without the effects.
- `prefers-reduced-motion` disables the loader, smooth scroll, pinned showcase and animations.
- Page transitions: entrance curtain and view transition on theme change. There is no exit transition,
  as this is a single page.

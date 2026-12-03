# Suleman Shahzad Portfolio

A personal portfolio for my work in full stack development, UI/UX design, and cybersecurity.

**Live site:** <https://sum-suleman-portfolio.vercel.app>

## Sections

- Home and social profiles
- About and skills
- Projects and the Codebase Chat case study
- Certifications with PDF previews
- Journey and Events & Community
- Contact form

## Built with

Plain HTML, CSS, and JavaScript, hosted on Vercel as a static site. Google Fonts provides Inter, JetBrains Mono, and Space Grotesk. There is no framework, package manager, or build step.

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── vercel.json
├── robots.txt
├── sitemap.xml
├── favicon.ico
├── favicon-32.png
├── apple-touch-icon.png
└── assets/
    ├── cat-logo.png
    ├── profile.jpg
    ├── codebase-chat-thumbnail.jpg
    ├── certificates/
    │   ├── adobe-graphic-designer.pdf and preview
    │   ├── google-cybersecurity.pdf and preview
    │   └── linux-system-administration.pdf and preview
    └── events/
        └── canva-world-tour-lahore.jpg
```

## Run locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy on Vercel

Import this repository into Vercel and use the repository root as the project root. Choose the **Other** framework preset, leave the build command empty, and set the output directory to `.`. Vercel serves the static files directly. Connect the Git repository to get preview deployments for changes and production deployments from the configured production branch.

`vercel.json` sets security response headers and long lived immutable caching for files under `assets/`. Update the cache policy if you replace an asset while keeping the same filename. The site also includes a canonical URL, social preview metadata, a Person schema, `robots.txt`, and `sitemap.xml` for the live domain.

## Contact form setup

The form validates its fields in the browser and includes a hidden honeypot field. By default, it opens the visitor’s email application with a prepared message.

To send messages through a form provider, create a form with Formspree or Web3Forms, then set `FORM_ENDPOINT` at the top of `script.js` to that form’s submission endpoint. For Web3Forms, also set `FORM_ACCESS_KEY` to the access key from the provider. Leave these values empty to keep the email application behavior. The Vercel Content Security Policy permits connections to `formspree.io` and `api.web3forms.com`.

## Editing content

Edit page text, links, and metadata in `index.html`; styles, breakpoints, and motion in `styles.css`; and interactions in `script.js`. Keep local files inside `assets/` and use their relative paths. The CV link currently requests the CV by email. Add `assets/Suleman-Shahzad-CV.pdf` to enable direct download; the markup can then be switched to a download link.

Certificate PDFs and images in `assets/` are public on the deployed site.

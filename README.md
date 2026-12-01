# Suleman Shahzad Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript from the supplied Figma implementation. It includes a project case study, skills and education, certifications, an events section, and contact information.

## Project structure

```text
.
├── index.html                  # Portfolio and Codebase Chat case study markup
├── styles.css                  # Layout, colors, responsive styles, and animations
├── script.js                   # Navigation, reveal effects, case study routing, and form behavior
├── assets/
│   ├── profile.jpg             # Profile photo
│   ├── cat-logo.png            # Header and footer avatar
│   ├── codebase-chat-thumbnail.jpg
│   ├── certificates/
│   │   ├── adobe-graphic-designer.pdf
│   │   ├── adobe-preview.png
│   │   ├── google-cybersecurity.pdf
│   │   ├── google-preview.png
│   │   ├── linux-system-administration.pdf
│   │   └── linux-preview.png
│   └── events/
│       └── canva-world-tour-lahore.jpg
└── README.md
```

## Run locally

No dependencies or build step are needed. From the project folder, run:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. You can also open `index.html` directly, though a local server is closer to how the deployed site behaves.

## Push to GitHub

1. Create an empty repository on GitHub. Do not add a README or license there, since this project already has a README.
2. Open a terminal in this project folder and run:

```sh
git init
git branch -M main
git add index.html styles.css script.js assets README.md .gitignore
git commit -m "Add portfolio website"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with the GitHub account and repository name. If Git is already initialized or a remote already exists, keep the existing setup and use `git add`, `git commit`, and `git push` for your changes instead of repeating the initialization commands.

## Deploy on Vercel

This is a static site, so Vercel serves the files directly without a build command.

1. Sign in to Vercel and choose **Add New → Project**.
2. Import the GitHub repository. Authorize access to that repository if Vercel asks.
3. Set the **Root Directory** to `./` if prompted.
4. Set **Framework Preset** to **Other**.
5. Leave the **Build Command** blank. Set the **Output Directory** to `.` if it is not detected automatically.
6. Deploy. Vercel will provide a preview URL; use **Promote to Production** if the first deployment is only a preview.

After GitHub is connected to Vercel, pushes to the configured production branch create production deployments. Other branches and pull requests can receive preview deployments. See Vercel’s current guides for [static build settings](https://vercel.com/docs/builds) and [Git deployments](https://vercel.com/docs/git).

## Page behavior

- The portfolio is shown at `/`; the Codebase Chat case study uses the `#codebase-chat` hash route.
- Navigation links scroll between the Home, About, Projects, Skills, Journey, Events, and Contact sections.
- The page includes animated entrances, scroll reveals, hover movement, a mobile menu, and reduced-motion support.
- Certificate cards open their PDF files in a new tab and display first-page previews.
- The contact form opens the visitor’s email app with a prepared message. It has no server-side submission endpoint.
- The CV link currently opens an email request. Add a CV file and update the link in `index.html` if you want direct downloads.

## Before publishing

- Review your contact details, external links, event copy, project information, and certificate files.
- Keep the certificate PDFs in `assets/certificates/` if you want visitors to open them. Files in this directory are public on the deployed website.
- The site loads its typefaces from Google Fonts, so the custom fonts require an internet connection. System fonts are used as fallbacks.

## Updating content

Edit portfolio text and links in `index.html`, visual styles and breakpoints in `styles.css`, and interactions in `script.js`. Keep image and PDF paths relative to the project root and preserve the `assets/` folder structure.

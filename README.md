# Anil Kumar — Personal Developer Portfolio

A static, responsive React portfolio for Anil Kumar, an aspiring full stack
developer focused on the MERN stack. Portfolio copy and project data live
separately from the React components and CSS.

**Live site:** _Not deployed yet — add the published URL here._

## Features

- Responsive portfolio sections for About, Education, Skills, Projects, Journey,
  and Contact.
- React Router project detail pages with problem, solution/contribution, stack,
  screenshot slots, and optional source/demo links.
- Theme toggle with saved preference and reduced-motion-aware scroll reveals.
- Public GitHub repository list with loading and error states.
- Optional Formspree contact form; no custom backend or private API key.
- Open Graph/Twitter metadata, a generated social preview image, and Person
  structured data.
- Accessible navigation, keyboard focus styling, and missing-image fallbacks.

## Screenshot

_TODO: Add a current desktop and mobile screenshot here after replacing the
placeholder portfolio content._

## Tech stack

- React and React Router
- Vite
- Plain CSS
- Lucide React
- GitHub public REST API and optional Formspree endpoint

## Installation and local development

Requires Node.js 20.19+ (or 22.12+) and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Production build and preview:

```sh
npm run build
npm run preview
```

The build also creates `dist/404.html` for client-side route fallback on GitHub
Pages.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the site and create the SPA fallback page |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
.
├── .github/workflows/deploy.yml  # GitHub Pages deployment workflow
├── .env.example
├── .gitignore
├── public/
│   ├── _redirects                # Netlify SPA route fallback
│   ├── favicon.svg
│   ├── og-image.png              # 1200 x 630 social preview
│   └── profile.jpg               # Portfolio portrait
├── scripts/
│   └── copy-spa-fallback.mjs
├── src/
│   ├── data.js                   # Editable portfolio content
│   ├── main.jsx                  # App, routes, and components
│   └── styles.css
├── index.html                    # Document metadata and JSON-LD
├── package.json
├── package-lock.json
├── PORTFOLIO_DOCUMENTATION.md
├── vercel.json                   # Vercel SPA route fallback
└── vite.config.js
```

## Editing portfolio content

Edit `src/data.js`:

- Replace `[EMAIL]`, certification placeholders, and `[MY OTHER SKILLS]`.
  Verify the education details in `src/data.js` before publishing.
- `Contact Book`, `Aarogya Drishti`, `Leave Management System`, and
  `EcoWear Marketplace` now have source-based descriptions and exact
  repository URLs. Contact Book and Aarogya Drishti are marked as forks on
  GitHub; confirm and describe your own contributions accurately before
  presenting them as work you personally implemented. Contact Book, Aarogya
  Drishti, Leave Management System, and EcoWear Marketplace each have one
  supplied screenshot; additional screenshots and live demos are not
  configured. Empty image/link URLs intentionally show a fallback or hide the
  link.
- The supplied portrait is at `public/profile.jpg`; set `profile.resumePath` to
  `/resume.pdf` only after adding `public/resume.pdf`.
- Set the GitHub username in `portfolioContent.github.username` and add any
  repository names to hide from the list in
  `portfolioContent.github.hiddenRepositories`. Repository-specific fallback
  descriptions can be added in `portfolioContent.github.repositoryDescriptions`.
  The saved repository list in `portfolioContent.github.fallbackRepositories`
  is shown if GitHub's API is temporarily unavailable or rate-limited.

To enable the contact form, set `VITE_FORMSPREE_ENDPOINT` to your Formspree form
endpoint in your deployment environment (or local `.env.local`). Vite variables
are included in client-side output; never put private secrets in a `VITE_`
variable. The form stays disabled until configured.

Before publishing, replace the example domain in `index.html` in the canonical,
Open Graph, Twitter, and JSON-LD URLs. Use the deployed HTTPS URL and the correct
path if publishing under a GitHub repository subpath.

## Deployment

### Vercel

1. Push this project to a Git provider and import the repository in Vercel.
2. Select Vite if prompted; use build command `npm run build` and output
   directory `dist`.
3. Add `VITE_FORMSPREE_ENDPOINT` in Project Settings → Environment Variables if
   you want to enable the contact form. The default Vite base path is `/`.
4. Deploy, then test the homepage and refresh a `/projects/<slug>` page.
   `vercel.json` rewrites client-side routes to the app entry point.
5. To use a custom domain, open Project Settings → Domains, add the domain, and
   configure the DNS records Vercel displays (typically an A record for the
   apex and a CNAME for `www`). Wait for verification and HTTPS.

### Netlify

1. Choose **Add new site → Import an existing project** and connect the repo.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Add `VITE_FORMSPREE_ENDPOINT` under Site configuration → Environment
   variables if needed. The default Vite base path is `/`.
4. Deploy and test a direct project-detail URL. `public/_redirects` supplies the
   SPA fallback.
5. Under Domain management, add your custom domain and apply the DNS records
   Netlify provides (typically an A/ALIAS record for the apex and a CNAME for
   `www`). Enable HTTPS after verification.

### GitHub Pages

The included `.github/workflows/deploy.yml` builds and deploys `dist` when code
is pushed to `main`.

1. Push the repository to GitHub. If your default branch is not `main`, update
   the workflow trigger in `.github/workflows/deploy.yml`.
2. In repository Settings → Pages, choose **GitHub Actions** as the build and
   deployment source.
3. Push to `main` or run the workflow manually from the Actions tab. The
   workflow sets Vite's `base` to `/<repository-name>/` automatically, which is
   required for a project site such as `https://username.github.io/repository/`.
   The build creates `404.html` so React Router can render direct project URLs.
4. For a custom domain (or a user site named `username.github.io`), set the
   repository Actions variable `VITE_BASE_PATH` to `/` so assets and routes use
   the domain root. Add the domain in Settings → Pages. For an apex domain,
   configure the A/AAAA records GitHub documents; for `www`, configure a CNAME
   to `<username>.github.io`. Add a `public/CNAME` file containing the domain
   if you want it included in each deployment artifact.

For a local GitHub Pages-style build and preview, set `VITE_BASE_PATH` to
`/<repository-name>/` for both commands. In PowerShell:

```powershell
$env:VITE_BASE_PATH = "/<repository-name>/"
npm run build
npm run preview
```

In Bash:

```sh
VITE_BASE_PATH="/<repository-name>/" npm run build
VITE_BASE_PATH="/<repository-name>/" npm run preview
```

Vercel and Netlify should use `/`.

## Limitations

Project descriptions are based on repository contents and do not specify
Anil's individual contributions; verify those details before publishing.
Screenshots and live demos are not configured. Email, certifications, resume,
contact-form endpoint, and production domain are also placeholders or
unconfigured. See
[PORTFOLIO_DOCUMENTATION.md](./PORTFOLIO_DOCUMENTATION.md) for the current
limitations and remaining enhancements.

## License

No license has been selected and no `LICENSE` file is included. Treat the
project as not licensed for reuse unless a license is added.

# Portfolio Documentation

## Current implementation

The site is a static React/Vite portfolio with responsive sections, a theme
toggle, reduced-motion-aware reveal effects, a public GitHub repository list,
and an optional Formspree-powered contact form. React Router renders a detail
page for each project entry, including problem, solution/contribution, stack,
screenshots, and any configured links.

SEO/social metadata and Person JSON-LD are present in `index.html`. The social
preview image is `public/og-image.png`. Vercel and Netlify route fallbacks are
configured, and GitHub Pages builds include a `404.html` fallback.

## Limitations

- Contact Book, Aarogya Drishti, Leave Management System, and EcoWear
  Marketplace now have source-based descriptions, technology lists, and exact
  source URLs. Contact Book and Aarogya Drishti are marked as forks on GitHub.
  Verify and describe the user's individual contributions accurately before
  presenting these projects as personally implemented. Contact Book, Aarogya
  Drishti, Leave Management System, and EcoWear Marketplace each have one
  supplied screenshot; additional screenshots and live demos are not
  configured.
- The email address, certifications, and other remaining personal details must
  be reviewed and completed before applications are sent. Education now uses
  the degree, institution, year range, and CGPA supplied by the user; verify the
  institution's official spelling and CGPA scale before publishing.
- The resume button is hidden until a real `public/resume.pdf` is added and
  `profile.resumePath` is set.
- The contact form remains disabled until a Formspree endpoint is configured.
  Form submission relies on that external service.
- The GitHub repository list requires a network connection and uses GitHub's
  unauthenticated public API, which is rate-limited.
- Canonical, Open Graph, Twitter, and JSON-LD URLs still use an example domain;
  replace it with the final HTTPS deployment URL.
- GitHub Pages serves its SPA fallback as a 404 response even though React
  Router can render the requested client-side route. Use Vercel or Netlify when
  successful HTTP status codes for direct project-detail requests are required.
- There is no CMS, private server, analytics, or project database; content is
  maintained in `src/data.js`.

## Future Enhancements

The following items remain pending rather than implemented:

1. Replace all remaining personal placeholders with verified details.
2. Confirm individual contributions for the projects, and add screenshots/live
   demos if available.
3. Add the final resume and configure the Formspree endpoint.
4. Set the production domain in the SEO/social metadata and verify previews with
   platform validators.
5. Run a final accessibility, responsive, and Lighthouse review using the
   completed content and production deployment.

The earlier planned features for project-detail routing, GitHub repository
fetching, the optional contact form, theme preference, and social metadata are
implemented; their external configuration or final content is still pending.

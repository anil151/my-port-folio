import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Code2,
  Download,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Mail,
  Menu,
  Moon,
  Star,
  Sun,
  X,
} from "lucide-react";
import { portfolioContent } from "./data.js";
import "./styles.css";

const THEME_STORAGE_KEY = "anil-portfolio-theme";
const BASE_URL = import.meta.env.BASE_URL;

function withBaseUrl(path) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) {
    return path;
  }

  return `${BASE_URL}${path.replace(/^\/+/, "")}`;
}

function getInitialThemePreference() {
  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === "light" || storedTheme === "dark") {
      return { theme: storedTheme, userSelected: true };
    }
  } catch (error) {
    console.error("Could not read the saved theme preference:", error);
  }

  const prefersDark =
    window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false;
  return { theme: prefersDark ? "dark" : "light", userSelected: false };
}

function Navbar({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container navbar">
        <a
          className="brand"
          href={withBaseUrl("/#home")}
          onClick={() => setIsMenuOpen(false)}
          aria-label={`${portfolioContent.profile.name} — home`}
        >
          {portfolioContent.profile.name}
        </a>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            aria-pressed={theme === "light"}
            onClick={onToggleTheme}
          >
            {theme === "dark" ? (
              <Sun size={20} aria-hidden="true" />
            ) : (
              <Moon size={20} aria-hidden="true" />
            )}
          </button>
          <button
            className="nav-toggle"
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>

          <nav
            className={`site-nav${isMenuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {portfolioContent.navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={withBaseUrl(`/${href}`)}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { profile, contact } = portfolioContent;

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-title">
            Hi, I&apos;m <span>{profile.name}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-outline" href={`mailto:${contact.email}`}>
              <Mail size={18} aria-hidden="true" />
              Contact Me
            </a>
            {profile.resumePath.trim() && (
              <a
                className="btn btn-outline"
                href={withBaseUrl(profile.resumePath)}
                download
                aria-label={`Download ${profile.name}'s resume`}
              >
                <Download size={18} aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>

          <div className="hero-socials" role="group" aria-label="Social and contact links">
            <a
              className="hero-social-link"
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${profile.name} on GitHub`}
            >
              <Github size={20} aria-hidden="true" />
            </a>
            <a
              className="hero-social-link"
              href={`mailto:${contact.email}`}
              aria-label={`Email ${profile.name}`}
            >
              <Mail size={20} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-portrait">
            <img
              src={withBaseUrl(profile.photoPath)}
              alt={profile.photoAlt}
              width={480}
              height={480}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const { about } = portfolioContent;

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <h2 className="section-title" id="about-title">
          About
        </h2>
        <div className="about-layout">
          <div className="card about-panel">
            <h3>Profile</h3>
            <p>{about.paragraph}</p>
          </div>
          <div className="card about-panel">
            <h3>Development goals</h3>
            <ul className="goal-list">
              {about.developmentGoals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const { education } = portfolioContent;

  return (
    <section
      className="section education-section"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="container">
        <h2 className="section-title" id="education-title">
          Education &amp; Certifications
        </h2>
        <div className="education-grid">
          <article className="card education-card">
            <h3>{education.degree}</h3>
            <p>{education.college}</p>
            <dl className="education-details">
              <div>
                <dt>Year</dt>
                <dd>{education.year}</dd>
              </div>
              <div>
                <dt>CGPA</dt>
                <dd>{education.cgpa}</dd>
              </div>
            </dl>
          </article>
          <article className="card education-card">
            <h3>Certifications</h3>
            <ul className="certification-list">
              {education.certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section-title skills-title" id="skills-title">
          <Code2 size={30} aria-hidden="true" />
          Skills
        </h2>
        <ul className="skills-grid" aria-label="Technologies and tools">
          {portfolioContent.skills.map((skill) => (
            <li className="tag skill-chip" key={skill}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectPreview({ image, title }) {
  const [hasError, setHasError] = useState(false);

  if (!image.src || hasError) {
    return (
      <div
        className="project-preview-fallback"
        role="img"
        aria-label={`Preview unavailable for ${title}`}
      >
        <ImageIcon size={28} aria-hidden="true" />
        <span>Project preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      className="project-preview-image"
      src={withBaseUrl(image.src)}
      alt={image.alt}
      width={960}
      height={540}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
}

function ProjectLinkButtons({ project, detailPage = false }) {
  const availableLinks = project.links.filter(({ url }) => url.trim().length > 0);

  if (availableLinks.length === 0) {
    return null;
  }

  return (
    <div
      className={`project-links${detailPage ? " project-detail-links" : ""}`}
    >
      {availableLinks.map((link) => {
        const isGitHubLink = /github|repository/i.test(link.label);
        const LinkIcon = isGitHubLink ? Github : ExternalLink;
        const ariaLabel = isGitHubLink
          ? `View ${project.title} source on GitHub`
          : /demo/i.test(link.label)
            ? `View ${project.title} live demo`
            : `Open ${project.title}: ${link.label}`;

        return (
          <a
            className="btn btn-outline project-link"
            href={link.url}
            key={`${link.label}-${link.url}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
          >
            <LinkIcon size={17} aria-hidden="true" />
            {link.label}
          </a>
        );
      })}
    </div>
  );
}

function Projects() {
  return (
    <section
      className="section projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <h2 className="section-title" id="projects-title">
          Projects
        </h2>
        <div className="projects-grid">
          {portfolioContent.projects.map((project) => (
            <article className="card project-card" key={project.slug}>
              <div className="project-preview">
                <ProjectPreview image={project.image} title={project.title} />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul
                className="project-tags"
                aria-label={`${project.title} technologies`}
              >
                {project.tags.map((tag) => (
                  <li className="tag" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
              <Link
                className="btn btn-primary project-detail-link"
                to={`/projects/${project.slug}`}
                aria-label={`View details for ${project.title}`}
              >
                Project details
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <ProjectLinkButtons project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectDetailPage() {
  const { projectSlug } = useParams();
  const project = portfolioContent.projects.find(
    ({ slug }) => slug === projectSlug,
  );

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <main className="project-detail-page">
        <div className="container">
          <a
            className="project-back-link"
            href={withBaseUrl("/#projects")}
          >
            <ArrowLeft size={17} aria-hidden="true" />
            All projects
          </a>
          <header className="project-detail-header">
            <p className="project-detail-eyebrow">Project detail</p>
            <h1>{project.title}</h1>
            <p className="project-detail-description">{project.description}</p>
            <ul
              className="project-tags"
              aria-label={`${project.title} technologies`}
            >
              {project.tags.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
            <ProjectLinkButtons project={project} detailPage />
          </header>

          <div className="project-detail-sections">
            <section className="card project-detail-panel" aria-labelledby="project-problem">
              <h2 id="project-problem">Problem</h2>
              <p>{project.problem}</p>
            </section>
            <section className="card project-detail-panel" aria-labelledby="project-solution">
              <h2 id="project-solution">Solution overview</h2>
              <p>{project.solution}</p>
            </section>
            <section
              className="project-screenshots-section"
              aria-labelledby="project-screenshots-title"
            >
              <h2 className="section-title" id="project-screenshots-title">
                Screenshots
              </h2>
              <div className="project-screenshots-grid">
                {project.screenshots.map((screenshot, index) => (
                  <div className="project-preview" key={`${screenshot.alt}-${index}`}>
                    <ProjectPreview
                      image={screenshot}
                      title={`${project.title} screenshot ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </>
  );
}

async function fetchPublicRepositories(username, signal) {
  const repositories = [];
  let page = 1;

  while (true) {
    const query = new URLSearchParams({
      per_page: "100",
      page: String(page),
      sort: "updated",
    });
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?${query}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal,
      },
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("That GitHub username was not found.");
      }
      if (response.status === 403) {
        throw new Error("GitHub's unauthenticated API rate limit was reached. Try again later.");
      }
      throw new Error(`GitHub API request failed (HTTP ${response.status}).`);
    }

    const pageRepositories = await response.json();
    if (!Array.isArray(pageRepositories)) {
      throw new Error("GitHub returned an unexpected repository response.");
    }

    repositories.push(...pageRepositories);
    if (pageRepositories.length < 100) {
      return repositories;
    }
    page += 1;
  }
}

function getVisibleRepositories(repositories) {
  const hiddenRepositories = new Set(
    portfolioContent.github.hiddenRepositories.map((name) =>
      name.toLowerCase(),
    ),
  );
  return repositories.filter(
    ({ name }) => !hiddenRepositories.has(name.toLowerCase()),
  );
}

function GithubRepositories() {
  const username = portfolioContent.github.username.trim();
  const [retryCount, setRetryCount] = useState(0);
  const [result, setResult] = useState({
    status: username ? "loading" : "unconfigured",
    repositories: [],
    error: "",
  });

  useEffect(() => {
    if (!username) {
      setResult({ status: "unconfigured", repositories: [], error: "" });
      return undefined;
    }

    const controller = new AbortController();
    setResult({ status: "loading", repositories: [], error: "" });

    async function loadRepositories() {
      try {
        const repositories = await fetchPublicRepositories(
          username,
          controller.signal,
        );
        const visibleRepositories = getVisibleRepositories(repositories);
        setResult({
          status: visibleRepositories.length ? "success" : "empty",
          repositories: visibleRepositories,
          error: "",
        });
      } catch (error) {
        if (error?.name === "AbortError") {
          return;
        }
        console.error("Could not load GitHub repositories:", error);
        const fallbackRepositories = getVisibleRepositories(
          portfolioContent.github.fallbackRepositories,
        );
        if (fallbackRepositories.length) {
          setResult({
            status: "fallback",
            repositories: fallbackRepositories,
            error: error instanceof Error
              ? error.message
              : "An unexpected error occurred while loading repositories.",
          });
          return;
        }
        setResult({
          status: "error",
          repositories: [],
          error: error instanceof Error
            ? error.message
            : "An unexpected error occurred while loading repositories.",
        });
      }
    }

    loadRepositories();
    return () => controller.abort();
  }, [username, retryCount]);

  return (
    <section
      className="section github-repositories-section"
      aria-labelledby="github-repositories-title"
    >
      <div className="container">
        <h2 className="section-title" id="github-repositories-title">
          Public GitHub Repositories
        </h2>
        {result.status === "unconfigured" && (
          <p className="repo-status" role="status">
            Add your GitHub username in the portfolio data to load public repositories.
          </p>
        )}
        {result.status === "loading" && (
          <p className="repo-status" role="status" aria-live="polite">
            Loading public repositories...
          </p>
        )}
        {result.status === "error" && (
          <div className="repo-status repo-status-error" role="alert">
            <p>{result.error}</p>
            <button
              className="btn btn-outline repo-retry"
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Retry
            </button>
          </div>
        )}
        {result.status === "fallback" && (
          <div className="repo-status repo-status-fallback" role="status">
            <p>
              {result.error.toLowerCase().includes("rate limit")
                ? "GitHub's unauthenticated API limit is temporarily reached."
                : `Live GitHub refresh failed: ${result.error}`}
              {" "}Showing the saved public repositories instead.
            </p>
            <button
              className="btn btn-outline repo-retry"
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Retry
            </button>
          </div>
        )}
        {result.status === "empty" && (
          <p className="repo-status" role="status">
            No public repositories were found for @{username}.
          </p>
        )}
        {(result.status === "success" || result.status === "fallback") && (
          <div className="repo-grid">
            {result.repositories.map((repository) => {
              const projectDescription = portfolioContent.projects.find(
                ({ repositoryName, slug }) =>
                  (repositoryName || slug).toLowerCase() ===
                  repository.name.toLowerCase(),
              )?.description;
              const repositoryDescription =
                portfolioContent.github.repositoryDescriptions[
                  repository.name.toLowerCase()
                ];

              return (
                <article className="card repo-card" key={repository.id}>
                  <h3>
                    <a
                      href={repository.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${repository.name} repository on GitHub`}
                    >
                      {repository.name}
                    </a>
                  </h3>
                  <p>
                    {repository.description ||
                      repositoryDescription ||
                      projectDescription ||
                      "No description provided."}
                  </p>
                  <div className="repo-meta">
                    <span>{repository.language || "Language not specified"}</span>
                    <span className="repo-stars">
                      <Star size={16} aria-hidden="true" />
                      {new Intl.NumberFormat().format(repository.stargazers_count)} stars
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey-section" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <h2 className="section-title" id="journey-title">
          Journey
        </h2>
        <ul className="journey-list">
          {portfolioContent.journey.map((item) => (
            <li className="journey-item" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ContactForm() {
  const formEndpoint = portfolioContent.contact.formEndpoint.trim();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    for (const field of ["name", "email", "message"]) {
      const value = String(formData.get(field) || "").trim();
      if (!value) {
        setStatus({
          type: "error",
          message: `Please enter your ${field}.`,
        });
        form.elements.namedItem(field).focus();
        return;
      }
      formData.set(field, value);
    }

    if (!formEndpoint.startsWith("https://formspree.io/f/")) {
      setStatus({
        type: "error",
        message: "The contact form is not configured. Please use the email link instead.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Form service returned HTTP ${response.status}.`);
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Thanks for your message. It has been sent.",
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus({
        type: "error",
        message: "Your message could not be sent. Please try again or use the email link.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Name</label>
        <input
          autoComplete="name"
          id="contact-name"
          maxLength={100}
          name="name"
          required
          type="text"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-form-email">Email</label>
        <input
          autoComplete="email"
          id="contact-form-email"
          maxLength={254}
          name="email"
          required
          type="email"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          maxLength={5000}
          name="message"
          required
          rows={6}
        />
      </div>
      <button
        className="btn btn-primary"
        type="submit"
        disabled={isSubmitting || !formEndpoint}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
      {!formEndpoint && (
        <p className="form-setup-note" role="status">
          Configure the Formspree endpoint to enable the form. You can email me directly
          using the link above.
        </p>
      )}
      {status.message && (
        <p
          className={`form-status form-status-${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
          aria-live={status.type === "error" ? "assertive" : "polite"}
          aria-atomic="true"
        >
          {status.message}
        </p>
      )}
    </form>
  );
}

function Contact() {
  const { profile, contact } = portfolioContent;
  const subject = encodeURIComponent("Opportunity / Collaboration");

  return (
    <section
      className="section contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="card contact-card">
          <h2 className="section-title" id="contact-title">
            Let&apos;s connect
          </h2>
          <p className="contact-copy">
            Have an opportunity or collaboration in mind? I&apos;d be glad to hear
            from you.
          </p>
          <div className="contact-actions">
            <a
              className="btn btn-primary"
              href={`mailto:${contact.email}?subject=${subject}`}
              aria-label={`Email ${profile.name} about an opportunity or collaboration`}
            >
              <Mail size={18} aria-hidden="true" />
              Email Me
            </a>
            <a
              className="btn btn-outline"
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${profile.name}'s GitHub profile`}
            >
              <Github size={18} aria-hidden="true" />
              GitHub Profile
            </a>
          </div>
          <ContactForm />
          <p className="contact-email">
            <span>Email address:</span>
            <span className="contact-email-value">{contact.email}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {portfolioContent.profile.name}. All
          rights reserved.
        </p>
        <a className="back-to-top" href={withBaseUrl("/#home")}>
          <ArrowUp size={17} aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}

function ScrollReveal({ children }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return undefined;
    }

    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`scroll-reveal${isVisible ? " is-visible" : ""}`}
      ref={elementRef}
    >
      {children}
    </div>
  );
}

function PortfolioHomePage() {
  return (
    <>
      <main id="home">
        <ScrollReveal>
          <Hero />
        </ScrollReveal>
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Education />
        </ScrollReveal>
        <ScrollReveal>
          <Skills />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <GithubRepositories />
        </ScrollReveal>
        <ScrollReveal>
          <Journey />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <main className="section not-found-page">
        <div className="container">
          <h1>Page not found</h1>
          <p>The page or project you requested does not exist.</p>
          <a
            className="btn btn-primary"
            href={withBaseUrl("/#projects")}
          >
            Return to projects
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function App() {
  const [themePreference, setThemePreference] = useState(
    getInitialThemePreference,
  );
  const { theme, userSelected } = themePreference;

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!userSelected) {
      return;
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Could not save the theme preference:", error);
    }
  }, [theme, userSelected]);

  useEffect(() => {
    if (userSelected) {
      return undefined;
    }

    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mediaQuery) {
      return undefined;
    }

    const handlePreferenceChange = (event) => {
      setThemePreference((current) =>
        current.userSelected
          ? current
          : { theme: event.matches ? "dark" : "light", userSelected: false },
      );
    };

    mediaQuery.addEventListener("change", handlePreferenceChange);
    return () => mediaQuery.removeEventListener("change", handlePreferenceChange);
  }, [userSelected]);

  function toggleTheme() {
    setThemePreference((current) => ({
      theme: current.theme === "dark" ? "light" : "dark",
      userSelected: true,
    }));
  }

  return (
    <BrowserRouter basename={BASE_URL}>
      <RouteScrollManager />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<PortfolioHomePage />} />
        <Route
          path="/projects/:projectSlug"
          element={<ProjectDetailPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App />);

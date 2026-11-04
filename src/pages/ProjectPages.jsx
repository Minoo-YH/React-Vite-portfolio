import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { myProjects, projectCategories } from "../data/projects";

const pageClass =
  "relative mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8";
const detailPageClass =
  "relative mx-auto w-full max-w-5xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8";
const cardClass =
  "portfolio-card group flex h-full flex-col gap-5 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#a8b79c]/40 hover:bg-[#20211d] focus-within:border-[#a8b79c]/50 sm:p-6";
const linkClass =
  "inline-flex min-h-11 items-center gap-2 font-medium text-gray-300 underline-offset-4 transition hover:text-[#a8b79c] hover:underline";

const nonTechnologyTags = new Set([
  "ai-concept",
  "ascii ui",
  "abstract factory",
  "chain of responsibility",
  "composite pattern",
  "decorator pattern",
  "design patterns",
  "education",
  "factory method",
  "frontend",
  "functional-programming",
  "gradebook",
  "in progress",
  "lambda",
  "mobile",
  "oop",
  "sorting algorithms",
  "strategy pattern",
  "template method",
  "team project",
  "ui/ux",
  "university",
  "web development",
  "workshop",
]);

function usePageMetadata(title, description) {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionElement = document.querySelector(
      'meta[name="description"]',
    );
    const previousDescription = descriptionElement?.content;

    document.title = title;

    if (descriptionElement) {
      descriptionElement.content = description;
    }

    return () => {
      document.title = previousTitle;

      if (descriptionElement && previousDescription) {
        descriptionElement.content = previousDescription;
      }
    };
  }, [title, description]);
}

function Breadcrumbs({ category, current }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-400">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className={linkClass} to="/projects">
            Projects
          </Link>
        </li>
        {category && (
          <>
            <li aria-hidden="true">/</li>
            <li>
              <Link className={linkClass} to={`/projects/${category.slug}`}>
                {category.title}
              </Link>
            </li>
          </>
        )}
        {current && (
          <>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-300">
              {current}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

Breadcrumbs.propTypes = {
  category: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }),
  current: PropTypes.string,
};

function TechnologyList({ project, maxItems }) {
  const allTechnologies = project.technologies.filter(
    (tag) => !nonTechnologyTags.has(tag.toLowerCase()),
  );
  const technologies = maxItems
    ? allTechnologies.slice(0, maxItems)
    : allTechnologies;

  if (!technologies.length) {
    return <p className="text-sm text-gray-400">Technologies not listed.</p>;
  }

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Main technologies">
      {technologies.map((technology) => (
        <li
          key={technology}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-gray-300"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}

TechnologyList.propTypes = {
  project: PropTypes.shape({
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  maxItems: PropTypes.number,
};

function ProjectScreenshot({ src, alt, title, loading = "lazy" }) {
  const [failed, setFailed] = useState(false);
  const imageClass =
    "aspect-[16/10] w-full rounded-lg border border-white/10 bg-[#141511] object-contain";

  if (!src || failed) {
    return (
      <div
        aria-label={`Screenshot unavailable for ${title}`}
        className={`${imageClass} flex flex-col items-center justify-center gap-3 p-6 text-center`}
        role="img"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.16em] portfolio-accent">
          {failed ? "Screenshot could not be loaded" : "Screenshot unavailable"}
        </span>
        <span className="portfolio-display text-xl text-white sm:text-2xl">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={imageClass}
      onError={() => setFailed(true)}
    />
  );
}

ProjectScreenshot.propTypes = {
  alt: PropTypes.string.isRequired,
  loading: PropTypes.oneOf(["eager", "lazy"]),
  src: PropTypes.string,
  title: PropTypes.string.isRequired,
};

function ProjectVisual({ project, loading = "lazy" }) {
  return (
    <ProjectScreenshot
      src={project.imgPaths?.[0]}
      alt={project.imageAlt || `Screenshot of ${project.projectTitle}`}
      title={project.projectTitle}
      loading={loading}
    />
  );
}

ProjectVisual.propTypes = {
  loading: PropTypes.oneOf(["eager", "lazy"]),
  project: PropTypes.shape({
    imageAlt: PropTypes.string,
    imageAlts: PropTypes.arrayOf(PropTypes.string),
    imgPaths: PropTypes.arrayOf(PropTypes.string),
    projectTitle: PropTypes.string.isRequired,
  }).isRequired,
};

function ProjectCard({ project }) {
  return (
    <article className={`${cardClass} gap-5`}>
      <ProjectVisual project={project} />
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
        <h2 className="text-xl text-white sm:text-2xl">
          {project.projectTitle}
        </h2>
        <span className="shrink-0 rounded-sm border border-white/15 px-3 py-1 text-xs font-medium text-gray-300">
          {project.type}
        </span>
      </div>
      <p className="line-clamp-3 text-sm leading-6 text-gray-300">
        {project.subtitle || project.description}
      </p>
      <dl className="grid gap-4 text-sm">
        <div>
          <dt className="mb-2 font-semibold text-gray-200">Key technologies</dt>
          <dd>
            <TechnologyList project={project} maxItems={5} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-gray-200">My contribution</dt>
          <dd className="mt-1 text-gray-400">{project.role}</dd>
        </div>
      </dl>
      <Link
        className="portfolio-button-secondary mt-auto w-full"
        to={`/projects/details/${project.slug}`}
      >
        View Project <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

const projectPropType = PropTypes.shape({
  category: PropTypes.arrayOf(PropTypes.string).isRequired,
  description: PropTypes.string.isRequired,
  imgPaths: PropTypes.arrayOf(PropTypes.string),
  projectTitle: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
  slug: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  type: PropTypes.string.isRequired,
  technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
});

ProjectCard.propTypes = {
  project: projectPropType.isRequired,
};

export function CategoryProjectsPage() {
  const { categorySlug } = useParams();
  const category = projectCategories.find(
    (item) => item.slug === categorySlug,
  );
  const projects = category
    ? myProjects.filter((project) => project.categorySlug === category.slug)
    : [];
  const title = category
    ? `${category.title} | Minoo Yaghoubi`
    : "Category Not Found | Minoo Yaghoubi";

  usePageMetadata(
    title,
    category
      ? `${category.description} Browse ${projects.length} projects by Minoo Yaghoubi.`
      : "The requested project category could not be found.",
  );

  if (!category) {
    return (
      <main className={pageClass}>
        <h1 className="text-4xl font-bold text-white">Category not found</h1>
        <p className="mt-4 max-w-2xl text-gray-300">
          This project category does not exist.
        </p>
        <Link className={`${linkClass} mt-6`} to="/projects">
          Back to all project categories
        </Link>
      </main>
    );
  }

  return (
    <main className={pageClass}>
      <Breadcrumbs category={category} />
      <Link className="mb-6 inline-flex min-h-11 items-center text-sm text-gray-400 underline-offset-4 hover:text-white hover:underline" to="/projects">
        ← All project categories
      </Link>
      <header className="mb-10">
        <p className="portfolio-eyebrow">
          Project category
        </p>
        <h1 className="portfolio-display mt-3 text-5xl sm:text-6xl">
          {category.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-gray-300">
          {category.description}
        </p>
        <p className="mt-4 text-sm text-gray-400">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
      </header>

      {projects.length ? (
        <div className="grid auto-rows-fr gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-gray-300">There are no projects in this category yet.</p>
      )}
    </main>
  );
}

function ProjectLinks({ project }) {
  const links = [
    [
      project.githubLinkLabel || "GitHub repository",
      project.githubLink,
      project.githubLinkStatus !== "unavailable",
    ],
    ["Project organization", project.organizationLink],
    ["Live demo", project.demoLink],
    ["Figma design", project.figmaLink],
    ["Project documentation", project.documentationLink],
    ["Test evidence", project.evidenceLink],
  ].filter(([, href, available = true]) => Boolean(href) && available);

  return (
    <nav aria-label="Project links" className="mt-6">
      {links.length ? (
        <ul className="flex flex-wrap gap-3">
          {links.map(([label, href]) => (
            <li key={label}>
              <a
                className="portfolio-button-secondary"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {project.githubLinkStatus === "unavailable" && (
        <p className="mt-3 text-sm text-gray-400">
          The listed GitHub repository returned 404 during link verification.
        </p>
      )}
      {!links.length && project.isPrivate ? (
        <p className="mt-3 text-gray-400">
          Repository details are private and are not available here.
        </p>
      ) : !links.length && project.githubLinkStatus !== "unavailable" ? (
        <p className="text-sm text-gray-400">
          No public repository, demo, or design link is listed.
        </p>
      ) : null}
    </nav>
  );
}

ProjectLinks.propTypes = {
  project: PropTypes.shape({
    demoLink: PropTypes.string,
    documentationLink: PropTypes.string,
    evidenceLink: PropTypes.string,
    figmaLink: PropTypes.string,
    githubLink: PropTypes.string,
    githubLinkLabel: PropTypes.string,
    githubLinkStatus: PropTypes.oneOf(["unavailable"]),
    isPrivate: PropTypes.bool,
    organizationLink: PropTypes.string,
  }).isRequired,
};

export function ProjectDetailsPage() {
  const { projectSlug } = useParams();
  const project = myProjects.find((item) => item.slug === projectSlug);
  const category = projectCategories.find(
    (item) => item.slug === project?.categorySlug,
  );

  usePageMetadata(
    project
      ? `${project.projectTitle} | Minoo Yaghoubi`
      : "Project Not Found | Minoo Yaghoubi",
    project?.description ||
      "The requested project could not be found in this portfolio.",
  );

  if (!project || !category) {
    return (
      <main className={pageClass}>
        <h1 className="text-4xl font-bold text-white">Project not found</h1>
        <p className="mt-4 max-w-2xl text-gray-300">
          This project does not exist in the portfolio.
        </p>
        <Link className={`${linkClass} mt-6`} to="/projects">
          Back to all project categories
        </Link>
      </main>
    );
  }

  const contributions =
    project.responsibilities ===
    "Individual responsibilities are not specified in the project notes."
      ? "Individual contributions are not documented in the available project notes."
      : project.responsibilities;

  return (
    <main className={detailPageClass}>
      <Breadcrumbs category={category} current={project.projectTitle} />
      <Link
        className={`${linkClass} mb-6`}
        to={`/projects/${category.slug}`}
      >
        ← Back to {category.title}
      </Link>
      <article>
        <header className="border-b border-white/10 pb-7">
          <p className="portfolio-eyebrow">
            {category.title}
          </p>
          <h1 className="portfolio-display mt-3 break-words text-5xl sm:text-6xl lg:text-7xl">
            {project.projectTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-300 sm:text-lg">
            {project.subtitle || project.description}
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
                Project type
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-200">
                {project.type}
              </dd>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
                My role
              </dt>
              <dd className="mt-1 text-sm font-medium text-gray-200">
                {project.role}
              </dd>
            </div>
          </dl>
          <ProjectLinks project={project} />
        </header>

        <div className="mt-7">
          <ProjectVisual project={project} loading="eager" />
        </div>

        <section aria-labelledby="overview-heading" className="mt-9">
          <h2 id="overview-heading" className="text-2xl text-white">
            Overview
          </h2>
          <p className="mt-3 max-w-4xl whitespace-pre-line text-base leading-7 text-gray-300">
            {project.description}
          </p>
        </section>

        {project.caseStudy?.heading && project.caseStudy.paragraphs?.length > 0 && (
          <section aria-labelledby="case-study-heading" className="mt-8">
            <h2 id="case-study-heading" className="text-2xl text-white">
              {project.caseStudy.heading}
            </h2>
            <div className="mt-3 max-w-4xl space-y-4">
              {project.caseStudy.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-7 text-gray-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="contributions-heading" className="mt-8">
          <h2 id="contributions-heading" className="text-2xl text-white">
            My contributions
          </h2>
          <p className="mt-3 max-w-4xl text-base leading-7 text-gray-300">
            {contributions}
          </p>
        </section>

        {project.features.length > 0 && (
          <section aria-labelledby="features-heading" className="mt-8">
          <h2 id="features-heading" className="text-2xl text-white">
            Key features
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="rounded-xl border border-white/10 bg-[#111411] p-4 text-sm leading-6 text-gray-300"
              >
                {feature}
              </li>
            ))}
          </ul>
          </section>
        )}

        {project.architecture?.length > 0 && (
          <section aria-labelledby="architecture-heading" className="mt-8">
            <h2 id="architecture-heading" className="text-2xl text-white">
              Architecture
            </h2>
            <dl className="mt-3 divide-y divide-white/10">
              {project.architecture.map(({ component, details }) => (
                <div
                  key={component}
                  className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-medium text-gray-200">
                    {component}
                  </dt>
                  <dd className="text-sm leading-6 text-gray-400">{details}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {project.engineeringEvidence?.length > 0 && (
          <section aria-labelledby="engineering-evidence-heading" className="mt-8">
            <h2
              id="engineering-evidence-heading"
              className="text-2xl text-white"
            >
              Engineering evidence
            </h2>
            <dl className="mt-3 divide-y divide-white/10">
              {project.engineeringEvidence.map(({ area, details }) => (
                <div
                  key={area}
                  className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-medium text-gray-200">{area}</dt>
                  <dd className="text-sm leading-6 text-gray-400">{details}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section aria-labelledby="technologies-heading" className="mt-8">
          <h2 id="technologies-heading" className="mb-4 text-xl font-semibold text-white">
            Technologies used
          </h2>
          <TechnologyList project={project} />
        </section>

        {project.imgPaths?.length > 1 && (
          <section aria-labelledby="screenshots-heading" className="mt-8">
            <h2 id="screenshots-heading" className="text-xl font-semibold text-white">
              Additional screenshots
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {project.imgPaths.slice(1).map((image, index) => (
                <ProjectScreenshot
                  key={image}
                  alt={
                    project.imageAlts?.[index + 1] ||
                    `${project.projectTitle} screenshot ${index + 2}`
                  }
                  title={project.projectTitle}
                  src={image}
                  loading="lazy"
                />
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}

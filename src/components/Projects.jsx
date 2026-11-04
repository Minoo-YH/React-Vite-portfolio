import PropTypes from "prop-types";
import {
  FaBriefcase,
  FaCheckCircle,
  FaCode,
  FaDesktop,
  FaMobileAlt,
  FaRobot,
  FaServer,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { myProjects, projectCategories } from "../data/projects";

const categoryIcons = {
  "full-stack-backend": FaServer,
  "frontend-ui-ux": FaDesktop,
  "mobile-development": FaMobileAlt,
  "ai-automation": FaRobot,
  "devops-testing": FaCheckCircle,
  "java-software-engineering": FaCode,
  "professional-work": FaBriefcase,
};

export default function Projects({ isPage = false }) {
  const Container = isPage ? "main" : "section";
  const Heading = isPage ? "h1" : "h2";

  return (
    <Container
      id={isPage ? undefined : "projects"}
      className="relative py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <header className="mb-10 max-w-3xl sm:mb-12">
          <p className="portfolio-eyebrow">
            Project portfolio
          </p>
          <Heading className="portfolio-display mt-3 break-words text-5xl sm:text-6xl lg:text-7xl">
            Projects
          </Heading>
          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-300">
            Browse projects by discipline, from full-stack applications to
            software engineering coursework.
          </p>
        </header>

        <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projectCategories.map((category) => {
            const count = myProjects.filter(
              (project) => project.categorySlug === category.slug,
            ).length;
            const CategoryIcon = categoryIcons[category.slug] || FaCode;

            return (
              <li key={category.slug}>
                <Link
                  aria-label={`Explore ${category.title}: ${count} ${
                    count === 1 ? "project" : "projects"
                  }`}
                  className="group block h-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8b79c]"
                  to={`/projects/${category.slug}`}
                >
                  <article className="portfolio-card flex h-full flex-col p-5 transition duration-200 group-hover:-translate-y-0.5 group-hover:border-[#a8b79c]/40 group-hover:bg-[#20211d] group-focus-visible:border-[#a8b79c]/60 sm:p-6">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#a8b79c]/20 text-lg portfolio-accent">
                        <CategoryIcon aria-hidden="true" />
                      </span>
                      <span className="text-xs uppercase tracking-[0.12em] text-gray-400">
                        {count} {count === 1 ? "project" : "projects"}
                      </span>
                    </div>
                    <h2 className="text-xl leading-snug text-white sm:text-2xl">
                      {category.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-6 text-gray-400">
                      {category.description}
                    </p>
                    <span className="mt-5 inline-flex min-h-11 items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold uppercase tracking-[0.12em] portfolio-accent">
                      Explore Projects <span aria-hidden="true">↗</span>
                    </span>
                  </article>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Container>
  );
}

Projects.propTypes = {
  isPage: PropTypes.bool,
};

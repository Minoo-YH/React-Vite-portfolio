import { useEffect } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Hobby from "./pages/Hobby";
import {
  CategoryProjectsPage,
  ProjectDetailsPage,
} from "./pages/ProjectPages";
import {
  ExperiencePage,
  HomePage,
} from "./pages/PortfolioPages";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import ScrollToTop from "./components/ScrollToTop";

const pageMetadata = {
  "/": {
    title: "Minoo Yaghoubi | Full-Stack Software Developer",
    description:
      "Portfolio of Minoo Yaghoubi, a Full-Stack Software Developer building web and mobile applications.",
  },
  "/about": {
    title: "About | Minoo Yaghoubi",
    description:
      "Learn about Minoo Yaghoubi's software engineering studies, development approach, and experience.",
  },
  "/skills": {
    title: "Technical Skills | Minoo Yaghoubi",
    description:
      "Explore the programming languages, frameworks, and engineering practices represented in Minoo Yaghoubi's portfolio.",
  },
  "/services": {
    title: "Services | Minoo Yaghoubi",
    description:
      "Software development capabilities in frontend, backend, mobile development, testing, and DevOps.",
  },
  "/projects": {
    title: "Projects | Minoo Yaghoubi",
    description:
      "Browse Minoo Yaghoubi's software projects by development category.",
  },
  "/experience": {
    title: "Experience | Minoo Yaghoubi",
    description:
      "Explore Minoo Yaghoubi's entrepreneurship and software development internship experience.",
  },
  "/contact": {
    title: "Contact | Minoo Yaghoubi",
    description:
      "Contact Minoo Yaghoubi about software development projects and opportunities.",
  },
  "/hobby": {
    title: "Hobbies | Minoo Yaghoubi",
    description: "A few personal interests and activities from Minoo Yaghoubi.",
  },
  "/privacy": {
    title: "Privacy Policy | Minoo Yaghoubi",
    description: "Privacy information for Minoo Yaghoubi's portfolio website.",
  },
  "/terms": {
    title: "Terms of Use | Minoo Yaghoubi",
    description: "Terms of use for Minoo Yaghoubi's portfolio website.",
  },
};

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = pathname.replace(/\/+$/, "") || "/";
    const isProjectPage =
      /^\/projects\/[^/]+$/.test(route) ||
      /^\/projects\/details\/[^/]+$/.test(route);

    if (isProjectPage) {
      return;
    }

    const metadata = pageMetadata[route] || {
      title: "Page Not Found | Minoo Yaghoubi",
      description: "The requested page could not be found.",
    };

    document.title = metadata.title;
    const description = document.querySelector('meta[name="description"]');

    if (description) {
      description.content = metadata.description;
    }
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <main className="portfolio-page min-h-[60vh]">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">Page not found</h1>
      <p className="mt-3 text-gray-300">
        The page you requested does not exist.
      </p>
      <Link
        to="/"
        className="portfolio-button-secondary mt-5"
      >
        Return home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <div className="relative z-10 min-h-screen bg-[var(--portfolio-page)] text-white">
      <Navbar />
      <ScrollToTop />
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/about"
          element={
            <main>
              <About />
            </main>
          }
        />
        <Route path="/skills" element={<Skills />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects isPage />} />
        <Route
          path="/projects/details/:projectSlug"
          element={<ProjectDetailsPage />}
        />
        <Route
          path="/projects/:categorySlug"
          element={<CategoryProjectsPage />}
        />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route
          path="/contact"
          element={
            <main>
              <Contact />
            </main>
          }
        />
        <Route path="/hobby" element={<Hobby />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

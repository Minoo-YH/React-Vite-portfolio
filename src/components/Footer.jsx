import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[var(--portfolio-page)] py-8 text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <div>
          <h2 className="text-lg font-semibold">Minoo Yaghoubi</h2>
          <p className="mt-1 text-sm text-gray-400">
            Full-Stack Software Developer · Helsinki, Finland
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          <Link to="/contact" className="text-sm text-gray-400 hover:text-[#a8b79c]">
            Contact
          </Link>
          <Link to="/privacy" className="text-sm text-gray-400 hover:text-[#a8b79c]">
            Privacy
          </Link>
          <Link to="/terms" className="text-sm text-gray-400 hover:text-[#a8b79c]">
            Terms
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/minoo-yaghoubi-692b42182/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-gray-400 transition hover:text-[#a8b79c]"
          >
            <FaLinkedin aria-hidden="true" />
          </a>
          <a
            href="https://github.com/Minoo-YH"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-gray-400 transition hover:text-[#a8b79c]"
          >
            <FaGithub aria-hidden="true" />
          </a>
        </div>

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Minoo Yaghoubi
        </p>
      </div>
    </footer>
  );
}

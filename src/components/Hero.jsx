import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import HeroImg from "../assets/minoo_03_standing.png";
import ResumeFile from "../assets/Minoo_Yaghoubi_Resume_Master.pdf";

const Hero = () => (
  <section
    aria-labelledby="hero-title"
    className="relative flex min-h-[calc(100svh-4rem)] items-center px-5 pb-10 pt-24 sm:px-8 sm:pb-12 lg:px-12"
  >
    <div className="mx-auto grid w-full max-w-7xl items-center gap-8 sm:gap-10 lg:grid-cols-[1.08fr_0.72fr] lg:gap-16 xl:gap-20">
      <div className="order-2 min-w-0 lg:order-1">
        <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mb-8">
          <p className="portfolio-eyebrow">Helsinki, Finland</p>
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-[#a8b79c]/50 sm:block"
          />
          <p className="text-xs uppercase tracking-[0.12em] text-white/55">Portfolio</p>
        </div>

        <h1
          id="hero-title"
          className="portfolio-display max-w-3xl text-[clamp(3.25rem,8vw,7rem)]"
        >
          Minoo
          <br />
          <span className="text-[#a8b79c]">Yaghoubi</span>
        </h1>

        <div className="mt-6 border-t border-white/15 pt-5 sm:mt-8 sm:pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85 sm:text-sm">
            Full-Stack Software Developer
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            I build web and mobile applications, from responsive interfaces to
            APIs and databases, using React, TypeScript, Node.js, and ASP.NET
            Core.
          </p>
          <ul
            aria-label="Core technologies and areas"
            className="mt-5 flex max-w-2xl flex-wrap gap-2"
          >
            {[
              "React",
              "TypeScript",
              "ASP.NET Core",
              "Node.js",
              "React Native",
              "AI Automation",
            ].map((technology) => (
              <li
                key={technology}
                className="rounded-sm border border-white/15 px-2.5 py-1 text-xs tracking-wide text-white/75"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
          <Link to="/projects" className="portfolio-button w-full sm:w-auto">
            Explore projects
            <FaArrowRight aria-hidden="true" />
          </Link>
          <a
            href={ResumeFile}
            download="Minoo_Yaghoubi_Resume.pdf"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[0.4rem] border border-white/15 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-[#a8b79c]/50 hover:text-white sm:w-auto"
          >
            <FaDownload aria-hidden="true" />
            Download resume
          </a>
          <Link
            to="/contact"
            className="portfolio-button-light w-full sm:w-auto"
          >
            Contact me
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
          <p className="portfolio-eyebrow mr-1">Connect</p>
          <a
            href="https://github.com/Minoo-YH"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="text-white/60 transition hover:text-[#a8b79c]"
          >
            <FaGithub size={19} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/minoo-yaghoubi-692b42182/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="text-white/60 transition hover:text-[#a8b79c]"
          >
            <FaLinkedin size={19} aria-hidden="true" />
          </a>
        </div>
      </div>

      <figure className="order-1 mx-auto w-full max-w-[25rem] lg:order-2 lg:max-w-none">
        <div className="relative border border-white/15 p-2 sm:p-2.5">
          <img
            src={HeroImg}
            alt="Portrait of Minoo Yaghoubi outdoors"
            width="543"
            height="724"
            loading="eager"
            className="aspect-[4/5] w-full object-cover object-[center_45%]"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 h-16 w-16 border-b border-r border-[#a8b79c]/70 sm:-bottom-4 sm:-right-4 sm:h-24 sm:w-24"
          />
        </div>
      </figure>
    </div>
  </section>
);

export default Hero;

import {
  FaBrain,
  FaRobot,
  FaCode,
  FaUsers,
  FaRocket,
  FaShieldAlt,
} from "react-icons/fa";

const values = [
  {
    icon: FaBrain,
    title: "Fast Learner",
    description:
      "I quickly adapt to new technologies, frameworks, and development environments. Continuous learning is part of how I grow as a software engineer.",
  },
  {
    icon: FaRobot,
    title: "AI-Assisted Development",
    description:
      "I use AI tools to accelerate development, improve testing, debug applications, generate documentation, and enhance code quality while validating every solution.",
  },
  {
    icon: FaCode,
    title: "Engineering Quality",
    description:
      "I focus on clean architecture, maintainable code, scalable APIs, and software engineering best practices to build reliable applications.",
  },
  {
    icon: FaUsers,
    title: "Agile Collaboration",
    description:
      "Comfortable working in Agile teams, participating in sprint planning, code reviews, and collaborating to continuously improve development processes.",
  },
  {
    icon: FaRocket,
    title: "Product Mindset",
    description:
      "I enjoy building software that solves real-world problems and creates meaningful value for users rather than simply implementing features.",
  },
  {
    icon: FaShieldAlt,
    title: "Quality & Testing",
    description:
      "I value reliable software and use testing, debugging, and modern development practices to ensure applications remain stable and maintainable.",
  },
];

const capabilities = [
  {
    title: "Frontend Engineering",
    label: "Interfaces & experiences",
    description:
      "Creating responsive, accessible and modern web and mobile interfaces using React, React Native, TypeScript and modern UI development practices.",
  },
  {
    title: "Backend Engineering",
    label: "Systems & APIs",
    description:
      "Designing REST APIs and backend applications using ASP.NET Core, Node.js, Java, Python and SQL technologies while applying structured software architecture.",
  },
  {
    title: "DevOps & Quality",
    label: "Reliability & delivery",
    description:
      "Developing software with testing, automation, Git workflows, Docker, CI/CD and cloud technologies while focusing on reliability and maintainability.",
  },
];

export default function Services() {
  return (
    <main id="services" className="portfolio-page text-[#eeeae0]">
      <div className="mx-auto w-full max-w-6xl pb-16 sm:pb-24">
        <header className="grid gap-5 border-b border-[#a8b79c]/20 pb-10 sm:pb-12 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-16">
          <div>
            <p className="portfolio-eyebrow mb-5">03 / What I bring</p>
            <h1 className="portfolio-display text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">
              What I <span className="italic text-[#a8b79c]">do.</span>
            </h1>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#b9bbb3] sm:text-base sm:leading-8 lg:pb-1">
            Thoughtful digital experiences, built with curiosity, clear thinking,
            and care for the details. These are the areas where I can contribute.
          </p>
        </header>

        <section aria-labelledby="capabilities-title" className="pt-10 sm:pt-14">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 sm:mb-9">
            <h2 id="capabilities-title" className="text-xl font-medium tracking-tight sm:text-2xl">
              Areas of expertise
            </h2>
            <span className="text-xs uppercase tracking-[0.2em] text-[#a8b79c]">
              Selected disciplines / 03
            </span>
          </div>

          <div className="grid gap-px overflow-hidden rounded-sm border border-[#a8b79c]/20 bg-[#a8b79c]/20 md:grid-cols-3">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                className="group flex min-w-0 flex-col bg-[#151713] px-6 py-7 transition-colors duration-300 hover:bg-[#1d211a] sm:px-7 sm:py-9"
              >
                <div className="mb-9 flex items-center justify-between text-xs tracking-[0.16em] text-[#a8b79c] sm:mb-12">
                  <span>0{index + 1}</span>
                  <span aria-hidden="true" className="text-lg transition-transform duration-300 group-hover:translate-x-1">↗</span>
                </div>
                <p className="mb-3 text-xs uppercase tracking-[0.15em] text-[#a8b79c]">
                  {item.label}
                </p>
                <h3 className="mb-4 text-2xl leading-tight tracking-tight text-[#f0ecdf] sm:text-[1.65rem]">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-[#b5b8ae]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="working-style-title" className="pt-16 sm:pt-24">
          <div className="mb-8 grid gap-4 sm:mb-10 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-12">
            <div>
              <p className="portfolio-eyebrow mb-4">Beyond the code</p>
              <h2 id="working-style-title" className="portfolio-display text-4xl leading-tight sm:text-5xl">
                How I <span className="italic text-[#a8b79c]">work.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#b9bbb3] sm:text-base">
              The habits and principles behind my approach to building software.
            </p>
          </div>

          <div className="grid border-t border-[#a8b79c]/20 md:grid-cols-2 md:gap-x-12">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group flex gap-4 border-b border-[#a8b79c]/20 py-6 sm:gap-5 sm:py-8"
                >
                  <div className="flex w-11 shrink-0 flex-col items-start gap-3 sm:w-12">
                    <span className="text-xs tracking-[0.14em] text-[#a8b79c]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon aria-hidden="true" className="text-lg text-[#a8b79c]/75 transition-colors group-hover:text-[#c2cbb9]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-2 text-lg font-medium tracking-tight text-[#f0ecdf] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="max-w-lg text-sm leading-7 text-[#b5b8ae]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#a8b79c]/20 pt-6 sm:mt-20">
          <p className="text-sm italic text-[#c8d0be]">Curiosity meets craftsmanship.</p>
          <span className="text-xs uppercase tracking-[0.16em] text-[#929b8d]">Design · Build · Improve</span>
        </footer>
      </div>
    </main>
  );
}
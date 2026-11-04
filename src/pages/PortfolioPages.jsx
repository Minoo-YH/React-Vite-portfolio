import { Link } from "react-router-dom";
import { myProjects } from "../data/projects";
import Hero from "../components/Hero";

export function HomePage() {
  return <main><Hero /></main>;
}

const experience = [
  {
    slug: "apua-help-support-mobile-app",
    company: "APUA",
    role: "Founder, CEO & Developer",
    label: "01 / STARTUP & ENTREPRENEURSHIP",
    status: "MVP in development",
    lead: "It began with a question: how could I help an elderly neighbour living alone?",
    story: [
      "I wanted to find a practical way for someone living alone to get trustworthy, affordable help with everyday needs. As a software engineering student, turning that question into something real felt important to me.",
      "I introduced the idea at university, where our team built HelpConnect as a full-stack web project. It was an encouraging first test: the project received the highest grade that term.",
      "I decided not to stop at the course project. I founded APUA, formed a three-person team and continued developing the idea as a mobile app. I have worked on the React Native, TypeScript and Expo frontend, while also leading product direction and business development. Our MVP is still in development.",
    ],
    highlights: ["Idea & founding", "React Native frontend", "Product direction", "Three-person team"],
    github: "https://github.com/ProjectHelpConnect",
  },
  {
    slug: "vesko-mobile-app-internship",
    company: "Vesko",
    role: "React Native Frontend Developer Intern",
    label: "02 / INTERNSHIP",
    lead: "I earned the opportunity through design — then learned a new framework on the job.",
    story: [
      "When I applied, I had not yet worked with React Native. I demonstrated my potential through strong UI design work and earned a place on the frontend team.",
      "I learned React Native quickly, collaborated with the team and implemented notification functionality alongside interface and visual improvements.",
      "The internship ended with an evaluation of 5/5 — an experience that strengthened my confidence in learning through real product work.",
    ],
    highlights: ["Rapid learning", "UI design", "Notifications", "Evaluation: 5/5"],
  },
  {
    slug: "coreorient-oy-website",
    company: "CoReorient OY",
    role: "Web Developer Intern",
    label: "03 / INTERNSHIP",
    lead: "Improving an existing product meant solving the problems behind the interface.",
    story: [
      "I worked with WordPress and plugins to maintain and improve the company's website. To avoid unnecessary costs, I also developed custom PHP solutions where appropriate instead of relying on paid plugins.",
      "I investigated and fixed long-standing bugs, worked on website security and spam-related problems, and contributed to SEO and site improvements.",
      "This experience taught me to look beyond a feature request and find solutions that are useful, maintainable and cost-conscious.",
    ],
    highlights: ["WordPress", "Custom PHP", "Bug fixing", "Security & SEO"],
    github: "https://github.com/Minoo-YH/Coreorient-website",
  },
];

export function ExperiencePage() {
  return (
    <main className="portfolio-page" id="experience">
      <header className="max-w-4xl pb-10 sm:pb-14">
        <p className="portfolio-eyebrow">03 / MY JOURNEY</p>
        <h1 className="portfolio-display mt-4 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
          Experience<span className="block italic text-[#a8b79c]">& the stories behind it.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#c6c7bd]">
          Ideas, challenges and people have shaped the way I build software. Here are three experiences that taught me the most.
        </p>
      </header>

      <div className="border-t border-white/15">
        {experience.map((item) => {
          const project = myProjects.find((p) => p.slug === item.slug);
          const image = project?.imgPaths?.[0];
          const github = item.github || project?.githubLink;
          return (
            <article key={item.slug} className="grid gap-7 border-b border-white/15 py-10 sm:py-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
              <div className="min-w-0">
                <p className="text-xs tracking-[0.2em] text-[#a8b79c]">{item.label}</p>
                <h2 className="mt-4 text-4xl leading-tight text-[#f2ebdf] sm:text-5xl" style={{ fontFamily: "Georgia, serif" }}>
                  {item.company}
                </h2>
                <p className="mt-3 text-lg text-[#d5d5cb]">{item.role}</p>
                {item.status && <p className="mt-3 text-sm text-[#a8b79c]">{item.status}</p>}
                {image && (
                  <div className="mt-7 overflow-hidden rounded-sm border border-white/10 bg-[#1b1d19]">
                    <img src={image} alt={`${item.company} project preview`} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-contain" />
                  </div>
                )}
              </div>

              <div className="min-w-0 lg:pt-7">
                <h3 className="max-w-2xl text-2xl leading-snug text-[#f2ebdf] sm:text-3xl" style={{ fontFamily: "Georgia, serif" }}>
                  {item.lead}
                </h3>
                <div className="mt-6 space-y-4">
                  {item.story.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-[#b9bbb2] sm:text-base sm:leading-8">{paragraph}</p>
                  ))}
                </div>
                <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2" aria-label={`${item.company} highlights`}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="text-xs tracking-wide text-[#a8b79c]">• {highlight}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
                  {project && (
                    <Link to={`/projects/details/${project.slug}`} className="border-b border-[#a8b79c] pb-1 text-[#f2ebdf] transition-colors hover:text-[#a8b79c]">
                      View project details ↗
                    </Link>
                  )}
                  {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer" className="border-b border-white/30 pb-1 text-[#c7c9bf] transition-colors hover:text-[#f2ebdf]">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="py-12 text-center sm:py-16">
        <p className="text-xl italic text-[#a8b79c] sm:text-2xl" style={{ fontFamily: "Georgia, serif" }}>
          “Every project starts with curiosity.”
        </p>
        <Link to="/projects" className="mt-5 inline-block border-b border-white/40 pb-1 text-sm text-[#f2ebdf] hover:border-[#a8b79c]">Explore my projects ↗</Link>
      </div>
    </main>
  );
}

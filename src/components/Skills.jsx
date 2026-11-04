import { skillGroups } from "../data/skills";

const slugify = (value) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Skills() {
  return (
    <main className="portfolio-page">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-9 max-w-3xl sm:mb-12">
          <p className="portfolio-eyebrow mb-3">MY TOOLKIT / 02</p>
          <h1 className="portfolio-display text-4xl leading-tight text-[#f1eadf] sm:text-5xl lg:text-6xl">
            Skills <span className="italic text-[#a8b79c]">&amp; craft</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#b7b9b1] sm:text-base">
            The tools and practices I use to design, build, and improve digital experiences.
          </p>
        </header>

        <div className="grid gap-x-12 gap-y-0 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const headingId = `skills-${index}-${slugify(group.title)}`;
            return (
              <section
                key={`${group.title}-${index}`}
                aria-labelledby={headingId}
                className="min-w-0 border-t border-[#a8b79c]/20 py-6 sm:py-7"
              >
                <div className="mb-3 flex items-baseline gap-3">
                  <span className="shrink-0 font-mono text-[11px] tracking-widest text-[#a8b79c]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 id={headingId} className="text-xl leading-snug text-[#f1eadf] sm:text-2xl">
                    {group.title}
                  </h2>
                </div>
                <ul className="flex flex-wrap gap-x-2 gap-y-1 pl-8 text-sm leading-7 text-[#c3c6bd] sm:text-[15px]">
                  {group.items.map((skill, skillIndex) => (
                    <li key={`${skill}-${skillIndex}`} className="flex items-center gap-2">
                      <span>{skill}</span>
                      {skillIndex < group.items.length - 1 && (
                        <span aria-hidden="true" className="text-[#a8b79c]/55">·</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        <p className="mt-7 border-t border-[#a8b79c]/20 pt-5 text-sm italic text-[#a8b79c]">
          Always learning, always creating.
        </p>
      </div>
    </main>
  );
}
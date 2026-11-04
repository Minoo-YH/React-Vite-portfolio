import { Link } from "react-router-dom";
import aboutPortrait from "../assets/about-portrait.png";

const expertise = [
  { number: "01", title: "Design with intention", description: "I care about the details that make digital experiences feel intuitive, thoughtful, and human." },
  { number: "02", title: "Build with purpose", description: "I work across frontend, mobile, and backend development, turning ideas into useful, maintainable software." },
  { number: "03", title: "Keep learning", description: "Testing, automation, software design, and teamwork are part of how I grow as an engineer." },
];

const journey = [
  { label: "NOW", title: "APUA", role: "Founder, CEO & Developer", description: "I originated the idea for a help-and-support mobile platform. With a three-person team, I contribute to the React Native frontend, UI/UX, and product direction. Our MVP is in development." },
  { label: "EXPERIENCE", title: "Vesko", role: "React Native Frontend Developer Intern", description: "I contributed to the mobile interface, including a notification feature and UI improvements." },
  { label: "EXPERIENCE", title: "CoReorient OY", role: "Web Developer Intern", description: "I worked on WordPress website renewal, security, SEO, and PHP development." },
  { label: "EDUCATION", title: "Metropolia University of Applied Sciences", role: "Software Engineering", description: "I study software development through hands-on individual and team projects, from design to testing and deployment." },
];

export default function About() {
  return (
    <main id="about" className="about-page min-h-screen overflow-x-hidden bg-[#151714] text-[#F1EBDD]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">
        <div className="mb-9 flex items-center justify-between border-b border-[#F1EBDD]/15 pb-4 text-[10px] uppercase tracking-[0.25em] text-[#A8B79C] sm:text-xs">
          <span>01 / A little about me</span>
          <span>Design · Code · Curiosity</span>
        </div>

        <header className="mb-10 max-w-5xl sm:mb-14">
          <h1 className="font-serif text-[clamp(3.8rem,10vw,9rem)] font-normal leading-[0.92] tracking-[-0.055em]">
            Beyond <span className="italic text-[#A8B79C]">the code.</span>
          </h1>
        </header>

        <section aria-label="Introduction" className="grid items-center gap-9 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14 lg:gap-24">
          <figure className="relative m-0 max-w-[560px]">
            <div className="aspect-[4/5] overflow-hidden bg-[#292b26]">
              <img src={aboutPortrait} alt="Portrait of Minoo Yaghoubi" className="h-full w-full object-cover object-[center_35%]" loading="eager" />
            </div>
            <figcaption className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.2em] text-[#B7B8AE]">
              <span>Minoo Yaghoubi</span><span>Finland</span>
            </figcaption>
          </figure>

          <div className="max-w-xl md:py-8">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#A8B79C]">Hello, I&apos;m Minoo.</p>
            <h2 className="font-serif text-[clamp(2rem,4vw,4rem)] leading-[1.13] tracking-[-0.035em]">
              I build with logic, <span className="italic text-[#A8B79C]">but create with curiosity.</span>
            </h2>
            <div className="mt-7 space-y-4 text-base leading-8 text-[#C5C6BE] sm:text-lg">
              <p>I&apos;m a Software Engineering student at Metropolia University of Applied Sciences and a developer who loves the meeting point of creativity and technology.</p>
              <p>I enjoy creating thoughtful interfaces, solving real problems, and learning how good ideas become reliable software. My work spans web and mobile development, software design, testing, and automation.</p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/projects" className="inline-flex min-h-11 items-center justify-center bg-[#A8B79C] px-6 py-3 text-sm font-medium text-[#151714] transition-colors hover:bg-[#C0CFB5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8B79C]">Explore my work <span aria-hidden="true" className="ml-3">↗</span></Link>
              <Link to="/contact" className="inline-flex min-h-11 items-center justify-center border border-[#F1EBDD]/30 px-6 py-3 text-sm text-[#F1EBDD] transition-colors hover:border-[#A8B79C] hover:text-[#A8B79C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8B79C]">Get in touch</Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="what-i-do" className="mt-28 border-t border-[#F1EBDD]/15 pt-8 sm:mt-36">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#A8B79C]">02 / What I do</p>
              <h2 id="what-i-do" className="mt-5 font-serif text-5xl leading-tight tracking-[-0.04em] sm:text-6xl">Thoughtful by <em className="text-[#A8B79C]">design.</em></h2>
            </div>
            <div className="divide-y divide-[#F1EBDD]/15">
              {expertise.map((item) => (
                <article key={item.number} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6 first:pt-0 sm:gap-7">
                  <span className="pt-1 text-xs tracking-[0.15em] text-[#A8B79C]">{item.number}</span>
                  <div><h3 className="font-serif text-2xl sm:text-3xl">{item.title}</h3><p className="mt-2 max-w-lg text-sm leading-7 text-[#B7B8AE] sm:text-base">{item.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="my-journey" className="mt-28 border-t border-[#F1EBDD]/15 pt-8 sm:mt-36">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#A8B79C]">03 / My journey</p>
              <h2 id="my-journey" className="mt-5 font-serif text-5xl leading-tight tracking-[-0.04em] sm:text-6xl">Always <em className="text-[#A8B79C]">becoming.</em></h2>
              <p className="mt-5 max-w-sm leading-7 text-[#B7B8AE]">A few meaningful steps in the journey so far — from learning and internships to building something of my own.</p>
            </div>
            <div className="divide-y divide-[#F1EBDD]/15 border-t border-[#F1EBDD]/15">
              {journey.map((item) => (
                <article key={item.title} className="grid gap-2 py-6 sm:grid-cols-[6.5rem_1fr] sm:gap-5">
                  <span className="pt-1 text-[10px] uppercase tracking-[0.2em] text-[#A8B79C]">{item.label}</span>
                  <div><h3 className="font-serif text-2xl sm:text-3xl">{item.title}</h3><p className="mt-1 text-sm font-medium text-[#D7DDCF]">{item.role}</p><p className="mt-3 max-w-lg text-sm leading-7 text-[#B7B8AE] sm:text-base">{item.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <footer className="mt-28 border-t border-[#F1EBDD]/15 pt-9 text-center sm:mt-36">
          <p className="font-serif text-3xl italic text-[#A8B79C] sm:text-5xl">Let&apos;s make something meaningful.</p>
          <Link to="/contact" className="mt-6 inline-flex min-h-11 items-center text-sm underline decoration-[#A8B79C] underline-offset-8 transition-colors hover:text-[#A8B79C]">Say hello ↗</Link>
        </footer>
      </div>
    </main>
  );
}
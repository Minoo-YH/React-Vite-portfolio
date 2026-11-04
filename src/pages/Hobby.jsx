import { Link } from "react-router-dom";
import HobbyImg from "../assets/hobby-photo.jpeg";
import JourneyImg from "../assets/f.jpeg";

const interests = [
  {
    number: "01",
    title: "Nature & movement",
    text: "Winter days on the slopes, summer cycling, and long walks through Finnish forests help me find balance and see things from a fresh perspective.",
  },
  {
    number: "02",
    title: "Photography & travel",
    text: "I love noticing the quiet details of a place — light, texture, architecture, and everyday moments. Photography gives me a way to remember them.",
  },
  {
    number: "03",
    title: "Making things",
    text: "Curiosity often starts with a simple question: what if this existed? I enjoy exploring ideas and turning them into something useful, one small step at a time.",
  },
];

export default function Hobby() {
  return (
    <main className="portfolio-page overflow-hidden">
      <header className="grid items-center gap-8 border-b border-white/10 pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-16 lg:pb-20">
        <div className="min-w-0">
          <p className="portfolio-eyebrow">A little more personal / 01</p>
          <h1 className="portfolio-display mt-5 max-w-3xl text-[clamp(2.8rem,7vw,6.5rem)] leading-[1.05] tracking-tight">
            Beyond <span className="portfolio-accent italic">the code.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
            I love building software, but inspiration often finds me somewhere
            else on a mountain, behind a camera, or in a place I have never
            visited before.
          </p>
          <p className="mt-7 text-xs uppercase tracking-[0.2em] text-[#a8b79c]">
            Nature · Photography · Curiosity
          </p>
        </div>
        <figure className="relative mx-auto w-full max-w-[25rem] lg:ml-auto">
          <div className="overflow-hidden rounded-sm bg-[#24251f]">
            <img
              src={HobbyImg}
              alt="A personal moment outdoors in winter"
              loading="eager"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex justify-between gap-3 text-[0.65rem] uppercase tracking-[0.16em] text-white/45">
            <span>Life outside the screen</span>
            <span>01 / 02</span>
          </figcaption>
        </figure>
      </header>

      <section
        className="py-12 sm:py-16 lg:py-20"
        aria-labelledby="little-things-title"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
          <div>
            <p className="portfolio-eyebrow">What keeps me inspired / 02</p>
            <h2
              id="little-things-title"
              className="portfolio-display mt-3 text-3xl sm:text-4xl lg:text-5xl"
            >
              The little things.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-white/50">
            A few things I always make time for.
          </p>
        </div>
        <div className="grid gap-0 lg:grid-cols-3 lg:gap-10">
          {interests.map((item) => (
            <article
              key={item.number}
              className="border-t border-white/15 py-7 lg:py-8"
            >
              <span className="text-xs tracking-[0.18em] text-[#a8b79c]">
                {item.number}
              </span>
              <h3 className="mt-4 text-xl font-medium text-[#f2ebdd] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/65 sm:text-base">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="grid items-center gap-9 border-t border-white/10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20"
        aria-labelledby="journey-title"
      >
        <figure className="order-2 w-full max-w-[32rem] lg:order-1">
          <div className="overflow-hidden rounded-sm bg-[#24251f]">
            <img
              src={JourneyImg}
              alt="A moment from my earlier professional journey"
              loading="lazy"
              decoding="async"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex justify-between gap-3 text-[0.65rem] uppercase tracking-[0.16em] text-white/45">
            <span>Every path has a beginning</span>
            <span>02 / 02</span>
          </figcaption>
        </figure>
        <div className="order-1 lg:order-2">
          <p className="portfolio-eyebrow">A different starting point / 03</p>
          <h2
            id="journey-title"
            className="portfolio-display mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            A journey shaped by{" "}
            <span className="portfolio-accent italic">curiosity.</span>
          </h2>
          <p className="mt-6 text-sm leading-8 text-white/70 sm:text-base">
            Before software development, I worked in tourism management,
            including at the National Museum and in the travel industry. Those
            experiences taught me to listen, communicate, and find practical
            solutions for people.
          </p>
          <p className="mt-4 text-sm leading-8 text-white/65 sm:text-base">
            Changing careers brought together two things I enjoy most: creative
            thinking and solving real problems. That same curiosity later
            inspired APUA an idea rooted in helping someone in my own
            community, which I chose to keep developing beyond university.
          </p>
          <Link
            to="/projects/details/apua-help-support-mobile-app"
            className="mt-7 inline-flex items-center gap-2 border-b border-[#a8b79c]/60 pb-2 text-sm font-medium text-[#c2cbb9] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8b79c]"
          >
            Explore the APUA project <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <footer className="flex flex-col gap-6 border-t border-white/10 py-10 sm:py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="portfolio-eyebrow">Until next time</p>
          <h2 className="portfolio-display mt-3 text-3xl sm:text-4xl">
            Thanks for being here.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-7 text-white/60">
            There is always more to learn, explore, and create.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/projects" className="portfolio-button">
            View projects
          </Link>
          <Link to="/contact" className="portfolio-button-secondary">
            Get in touch
          </Link>
        </div>
      </footer>
    </main>
  );
}

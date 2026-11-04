import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

const linkClass = ({ isActive }) =>
  `group relative whitespace-nowrap py-2 text-[0.7rem] font-medium uppercase tracking-[0.1em] transition ${
    isActive ? "portfolio-accent" : "text-white/75 hover:text-white"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav
      aria-label="Main navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenu();
        }
      }}
      className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#11120f]/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={closeMenu}
            className="shrink-0 font-serif text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Minoo Yaghoubi
          </Link>

          <div className="hidden items-center gap-3 lg:flex xl:gap-5">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={linkClass}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-1 left-0 h-px bg-[#a8b79c] transition-all ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <NavLink to="/hobby" className={linkClass}>
              {({ isActive }) => (
                <>
                  Hobby
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1 left-0 h-px bg-[#a8b79c] transition-all ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          </div>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((isOpen) => !isOpen)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-lg text-white transition hover:border-[#a8b79c]/40 hover:text-[#a8b79c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8b79c] lg:hidden"
          >
            {open ? "×" : "☰"}
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`absolute left-0 right-0 top-full ${
            open ? "flex" : "hidden"
          } max-h-[calc(100svh-5rem)] flex-col gap-1 overflow-y-auto border-b border-white/10 bg-[#11120f] p-4 shadow-xl lg:hidden`}
        >
            {[...links, { label: "Hobby", to: "/hobby" }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-lg border-b border-white/[0.06] px-3 py-3 text-sm font-medium uppercase tracking-[0.08em] transition ${
                    isActive
                      ? "text-[#a8b79c]"
                      : "text-white/75 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </div>
    </nav>
  );
};

export default Navbar;

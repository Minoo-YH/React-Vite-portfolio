import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xanevzbo";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("Failed to send your message. Please try again.");
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact-page relative overflow-hidden px-4 pb-16 pt-28 text-white sm:px-6 sm:pb-20 sm:pt-32 lg:px-8"
    >
      <div
        className="
          relative
          mx-auto
          w-full
          max-w-7xl
        "
      >
        {/* ===================================================
            HEADING
        =================================================== */}

        <div
          className="
            mx-auto
            mb-12
            max-w-4xl
            text-left
            sm:mb-14
          "
        >
          <p
            className="
              portfolio-eyebrow
            "
          >
            Get In Touch
          </p>

          <h1
            className="
              portfolio-display
              mt-3
              break-words
              text-5xl
              sm:text-6xl
              lg:text-7xl
            "
          >
            <span
              className="portfolio-accent"
            >
              Let&apos;s Work Together
            </span>
          </h1>

          <p
            className="
              mt-6
              max-w-2xl
              text-sm
              leading-7
              text-gray-400
              sm:mt-5
              sm:text-base
              sm:leading-7
            "
          >
            I&apos;m always interested in exciting projects, full-time
            opportunities, freelance work and collaborations where I can build
            modern, scalable and user-focused software.
          </p>
        </div>

        {/* ===================================================
            CONTACT GRID
        =================================================== */}

        <div
          className="
            grid
            grid-cols-1
            items-stretch
            gap-6
            sm:gap-8
            lg:grid-cols-2
            lg:gap-10
            xl:gap-12
          "
        >
          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div
            className="portfolio-card p-5 sm:p-7 lg:p-8"
          >
            <div>
              <p
                className="
                  mb-3
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  portfolio-accent
                  sm:text-sm
                "
              >
                Contact Information
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  leading-tight
                  sm:text-3xl
                "
              >
                Let&apos;s Talk
              </h2>

              <p
                className="
                  mt-5
                  text-sm
                  leading-7
                  text-gray-300
                  sm:mt-6
                  sm:text-base
                  sm:leading-8
                  md:text-lg
                "
              >
                Whether you&apos;re looking for a Full-Stack Developer, React
                Native Developer, or someone who enjoys solving real-world
                software challenges, I&apos;d love to hear about your project.
              </p>

              {/* Availability */}

              <div
                className="
                  mt-7
                  inline-flex
                  max-w-full
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-[#a8b79c]/20
                  bg-[#a8b79c]/[0.08]
                  px-4
                  py-2.5
                  sm:mt-8
                  sm:px-5
                  sm:py-3
                  lg:mt-10
                "
              >
                <span
                  className="
                    h-2.5
                    w-2.5
                    shrink-0
                    rounded-full
                    bg-[#a8b79c]
                  "
                />

                <span
                  className="
                    text-xs
                    font-medium
                    portfolio-accent
                    sm:text-sm
                    md:text-base
                  "
                >
                  Available for Full-time & Freelance
                </span>
              </div>

              {/* =============================================
                  CONTACT DETAILS
              ============================================= */}

              <div
                className="
                  mt-9
                  space-y-7
                  sm:mt-10
                  sm:space-y-8
                  lg:mt-12
                "
              >
                {/* EMAIL */}

                <div
                  className="
                    group/item
                    flex
                    items-start
                    gap-4
                    sm:gap-5
                  "
                >
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      transition-transform
                      duration-300
                      sm:h-14
                      sm:w-14
                      sm:rounded-2xl
                      md:group-hover/item:scale-110
                    "
                  >
                    <FaEnvelope
                      className="
                        text-lg
                        portfolio-accent
                        sm:text-2xl
                      "
                    />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="
                        mb-1
                        text-xs
                        text-gray-500
                        sm:text-sm
                      "
                    >
                      Email
                    </p>

                    <a
                      href="mailto:minoo.yaghoubi@gmail.com"
                      className="
                        block
                        break-all
                        text-sm
                        text-white
                        transition-colors
                        duration-300
                        hover:text-[#a8b79c]
                        sm:text-base
                        md:text-lg
                      "
                    >
                      minoo.yaghoubi@gmail.com
                    </a>
                  </div>
                </div>

                {/* PHONE */}

                <div
                  className="
                    group/item
                    flex
                    items-start
                    gap-4
                    sm:gap-5
                  "
                >
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      transition-transform
                      duration-300
                      sm:h-14
                      sm:w-14
                      sm:rounded-2xl
                      md:group-hover/item:scale-110
                    "
                  >
                    <FaPhone
                      className="
                        text-lg
                        portfolio-accent
                        sm:text-2xl
                      "
                    />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="
                        mb-1
                        text-xs
                        text-gray-500
                        sm:text-sm
                      "
                    >
                      Phone
                    </p>

                    <a
                      href="tel:+358401801786"
                      className="
                        text-sm
                        text-white
                        transition-colors
                        duration-300
                        hover:text-[#a8b79c]
                        sm:text-base
                        md:text-lg
                      "
                    >
                      +358 40 180 1786
                    </a>
                  </div>
                </div>

                {/* LOCATION */}

                <div
                  className="
                    group/item
                    flex
                    items-start
                    gap-4
                    sm:gap-5
                  "
                >
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      transition-transform
                      duration-300
                      sm:h-14
                      sm:w-14
                      sm:rounded-2xl
                      md:group-hover/item:scale-110
                    "
                  >
                    <FaMapMarkerAlt
                      className="
                        text-lg
                        portfolio-accent
                        sm:text-2xl
                      "
                    />
                  </div>

                  <div>
                    <p
                      className="
                        mb-1
                        text-xs
                        text-gray-500
                        sm:text-sm
                      "
                    >
                      Location
                    </p>

                    <p
                      className="
                        text-sm
                        text-white
                        sm:text-base
                        md:text-lg
                      "
                    >
                      Finland
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT SIDE / FORM
          ================================================= */}

          <div
            className="portfolio-card p-5 sm:p-6 lg:p-8"
          >
            <div>
              <p
                className="
                  mb-3
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  portfolio-accent
                  sm:text-sm
                "
              >
                Send A Message
              </p>

              <h2
                className="
                  mb-7
                  text-2xl
                  font-bold
                  leading-tight
                  sm:text-3xl
                  lg:mb-7
                "
              >
                Tell Me About Your Project
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                {/* NAME */}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="
                      mb-2
                      block
                      text-sm
                      text-gray-300
                      sm:mb-3
                      sm:text-base
                    "
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-white/10
                      bg-black/50
                      px-4
                      py-3.5
                      text-sm
                      text-white
                      outline-none
                      transition-all
                      duration-300
                      placeholder:text-gray-600
                      hover:border-white/20
                      focus:border-[#a8b79c]/60
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#a8b79c]
                      sm:rounded-2xl
                      sm:px-5
                      sm:py-4
                      sm:text-base
                    "
                  />
                </div>

                {/* EMAIL */}

                <div>
                  <label
                    htmlFor="contact-email"
                    className="
                      mb-2
                      block
                      text-sm
                      text-gray-300
                      sm:mb-3
                      sm:text-base
                    "
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@email.com"
                    className="
                      w-full
                      rounded-xl
                      border
                      border-white/10
                      bg-black/50
                      px-4
                      py-3.5
                      text-sm
                      text-white
                      outline-none
                      transition-all
                      duration-300
                      placeholder:text-gray-600
                      hover:border-white/20
                      focus:border-[#a8b79c]/60
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#a8b79c]
                      sm:rounded-2xl
                      sm:px-5
                      sm:py-4
                      sm:text-base
                    "
                  />
                </div>

                {/* MESSAGE */}

                <div>
                  <label
                    htmlFor="contact-message"
                    className="
                      mb-2
                      block
                      text-sm
                      text-gray-300
                      sm:mb-3
                      sm:text-base
                    "
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    rows={6}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="
                      w-full
                      resize-none
                      rounded-xl
                      border
                      border-white/10
                      bg-black/50
                      px-4
                      py-3.5
                      text-sm
                      text-white
                      outline-none
                      transition-all
                      duration-300
                      placeholder:text-gray-600
                      hover:border-white/20
                      focus:border-[#a8b79c]/60
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#a8b79c]
                      sm:rounded-2xl
                      sm:px-5
                      sm:py-4
                      sm:text-base
                    "
                  />
                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  disabled={loading}
                  className="portfolio-button w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

                {/* STATUS */}

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`
                      rounded-xl
                      border
                      px-4
                      py-3
                      text-sm
                      sm:rounded-2xl
                      sm:px-5
                      sm:py-4
                      sm:text-base
                      ${
                        status.includes("success")
                          ? "border-[#a8b79c]/20 bg-[#a8b79c]/[0.08] text-[#a8b79c]"
                          : "border-red-400/20 bg-red-400/10 text-red-300"
                      }
                    `}
                  >
                    {status}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

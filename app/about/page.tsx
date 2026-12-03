const values = [
  {
    title: "Balance",
    description:
      "options that fit your lifestyle — from lighter to indulgent.",
    icon: (
      <>
        <path d="M12 3v18M5 21h14M3 7h18" />
        <path d="m6 7-4 8h8L6 7ZM18 7l-4 8h8l-4-8Z" />
      </>
    ),
  },
  {
    title: "Community",
    description:
      "friendly faces, good vibes, and a place to recharge.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    title: "Quality",
    description:
      "ingredients and recipes we’re proud to serve every day.",
    icon: (
      <>
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
      </>
    ),
  },
];

const highlights = [
  {
    label: "Protein-forward",
    title: "Fuel that tastes like a treat",
    description:
      "High-protein options that keep you full and satisfied — without feeling heavy.",
    icon: (
      <>
        <path d="M6 3h12l-2 18H8L6 3Z" />
        <path d="M7 9h10M10 3l3-2" />
        <path d="M10 13h4" />
      </>
    ),
  },
  {
    label: "Energy + refresh",
    title: "Bright, refreshing sips",
    description:
      "Teas and refreshers that hit the spot — perfect for mornings, afternoons, and everything in between.",
    icon: (
      <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />
    ),
  },
  {
    label: "Good vibes",
    title: "A café that feels like a reset",
    description:
      "A welcoming space where you can come as you are and leave feeling a little better.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14a4 4 0 0 0 8 0M9 9h.01M15 9h.01" />
      </>
    ),
  },
];

const hours = [
  {
    days: "Monday – Friday",
    time: "7:00 AM – 5:00 PM",
  },
  {
    days: "Saturday – Sunday",
    time: "8:00 AM – 4:00 PM",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">

     {/* =================================
    PAGE HEADER
================================= */}

<section className="relative isolate overflow-hidden bg-gradient-to-br from-purple-800 via-purple-700 to-purple-900 px-6 py-14 text-white sm:py-16">

  {/* Animated Purple Glow */}
  <div
    aria-hidden="true"
    className="crave-glow pointer-events-none absolute -left-32 -top-40 -z-10 h-96 w-96 rounded-full bg-purple-400/30 blur-[100px]"
  />

  {/* Animated Green Glow */}
  <div
    aria-hidden="true"
    className="crave-glow pointer-events-none absolute -bottom-40 -right-20 -z-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-[100px]"
  />

  {/* Decorative Circles */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-20 -top-24 -z-10 hidden h-96 w-96 rounded-full border border-purple-200/15 sm:block"
  />

  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-8 -top-12 -z-10 hidden h-72 w-72 rounded-full border border-emerald-300/20 sm:block"
  />

  <div
    aria-hidden="true"
    className="pointer-events-none absolute right-4 top-0 -z-10 hidden h-48 w-48 rounded-full border border-purple-200/10 sm:block"
  />

  {/* Header Content */}
  <div className="relative mx-auto max-w-5xl">

    {/* Page Label */}
    <div className="crave-enter inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-1.5">

      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-emerald-400"
      />

      <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
        About Crave
      </p>

    </div>

    {/* Heading */}
    <h1 className="crave-enter crave-delay-1 mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
      A feel-good café built for
      <span className="block bg-gradient-to-r from-emerald-200 to-emerald-400 bg-clip-text text-transparent">
        real life.
      </span>
    </h1>

    {/* Description */}
    <p className="crave-enter crave-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-purple-100 sm:text-lg">
      We’re here for the busy mornings, the post-work reset, and the
      “I’m trying to be healthier but still want something delicious”
      moments.
    </p>

  </div>

  {/* Bottom Accent Line */}
  <div
    aria-hidden="true"
    className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 via-purple-300 to-emerald-400"
  />

</section> 

      {/* =================================
          OUR STORY
      ================================= */}

      <section className="relative isolate overflow-hidden px-6 py-14 sm:py-20">

        {/* Background Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-emerald-300/15 blur-[100px]"
        />

        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-start">

          {/* Story Content */}
          <div className="crave-enter">

            <h2 className="crave-heading text-3xl sm:text-4xl">
              Our story
            </h2>

            <div
              aria-hidden="true"
              className="crave-divider mt-4"
            />

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">

              <p>
                Crave is a Nutrition & Health Drink Café in El Dorado Hills
                built around one simple idea: healthy choices should feel
                easy — and taste amazing.
              </p>

              <p>
                From protein-packed shakes and energizing teas to feel-good
                treats, everything we serve is designed to support your
                goals without sacrificing flavor.
              </p>

              <p>
                Whether you’re stopping in after the gym, grabbing a quick
                pick-me-up, or treating yourself with friends, we want Crave
                to feel like your favorite spot — warm, welcoming, and
                uplifting.
              </p>

            </div>

          </div>

          {/* =================================
              VALUES CARD
          ================================= */}

          <div className="crave-enter crave-delay-1">

            <div className="relative isolate overflow-hidden rounded-[28px] border border-purple-400/30 bg-gradient-to-br from-[#e9dcf8] to-[#d8c4ed] p-6 shadow-[0_8px_30px_rgba(88,28,135,0.1)] sm:p-8">

              {/* Decorative Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl"
              />

              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-emerald-400"
              />

              <h3 className="text-2xl font-extrabold tracking-tight text-purple-950">
                What we’re about
              </h3>

              {/* Individual Values */}
              <ul className="mt-6 space-y-3">

                {values.map((value) => (
                  <li
                    key={value.title}
                    className="group flex items-start gap-4 rounded-2xl border border-purple-300/40 bg-purple-100/60 p-4 transition-all duration-300 hover:border-emerald-400/60 hover:bg-emerald-100/80 motion-safe:hover:translate-x-1"
                  >

                    {/* Value Icon */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-200 text-emerald-800 transition-all duration-300 group-hover:bg-emerald-300 motion-safe:group-hover:scale-110">

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {value.icon}
                      </svg>

                    </div>

                    {/* Value Text */}
                    <p className="text-sm leading-6 text-slate-700">

                      <span className="font-extrabold text-purple-950 transition-colors duration-300 group-hover:text-emerald-900">
                        {value.title}:
                      </span>{" "}

                      {value.description}

                    </p>

                  </li>
                ))}

              </ul>

              {/* Fan Favorites */}
              <div className="mt-6 rounded-2xl border border-emerald-300/60 bg-gradient-to-br from-emerald-100 to-emerald-200/70 p-5">

                <div className="flex items-center gap-2">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-emerald-700"
                    aria-hidden="true"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                  </svg>

                  <p className="text-sm font-extrabold text-emerald-900">
                    Fan favorites
                  </p>

                </div>

                <p className="mt-3 text-sm leading-7 text-emerald-950/80">
                  Protein shakes • Energizing teas • Protein coffees •
                  Waffles • Bowls • Treats
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =================================
          CRAVE HIGHLIGHTS
      ================================= */}

      <section className="relative isolate overflow-hidden border-y border-purple-300/40 bg-gradient-to-br from-purple-200/60 via-[#e8dcf7] to-purple-200/50 px-6 py-14 sm:py-16">

        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -bottom-40 -right-24 -z-10 h-96 w-96 rounded-full bg-emerald-300/25 blur-[100px]"
        />

        <div className="mx-auto max-w-5xl">

          {/* Section Heading */}
          <div className="crave-enter">

            <h2 className="crave-heading text-3xl sm:text-4xl">
              What you’ll find at Crave
            </h2>

            <div
              aria-hidden="true"
              className="crave-divider mt-4"
            />

          </div>

          {/* Highlight Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">

            {highlights.map((highlight, index) => (
              <div
                key={highlight.title}
                className="crave-enter"
                style={{
                  animationDelay: `${150 + index * 120}ms`,
                }}
              >

                <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[26px] border border-purple-300/70 bg-[#f0e5fa] p-6 shadow-[0_5px_20px_rgba(88,28,135,0.07)] transition-all duration-500 hover:border-emerald-400 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] motion-safe:hover:-translate-y-2">

                  {/* Green Hover Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-emerald-50 to-emerald-200/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                  />

                  {/* Animated Top Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-emerald-600 to-emerald-300 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                  {/* Highlight Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/50 bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-800 transition-all duration-300 group-hover:bg-emerald-300 motion-safe:group-hover:rotate-6 motion-safe:group-hover:scale-110">

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {highlight.icon}
                    </svg>

                  </div>

                  {/* Label */}
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    {highlight.label}
                  </p>

                  {/* Title */}
                  <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-purple-950 transition-colors duration-300 group-hover:text-emerald-950">
                    {highlight.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
                    {highlight.description}
                  </p>

                </article>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =================================
          VISIT AND MENU
      ================================= */}

      <section className="px-6 py-14 sm:py-20">

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">

          {/* =================================
              HOURS OF OPERATION
          ================================= */}

          <div className="crave-enter">

            <article className="relative isolate h-full overflow-hidden rounded-[28px] border border-emerald-400/40 bg-gradient-to-br from-emerald-100 via-[#d9f0e5] to-emerald-200/70 p-6 shadow-[0_8px_30px_rgba(16,185,129,0.1)] sm:p-8">

              {/* Decorative Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-emerald-400/25 blur-3xl"
              />

              {/* Header */}
              <div className="flex items-center gap-4">

                {/* Floating Clock */}
                <div className="crave-float flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-300/70 text-emerald-900">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>

                </div>

                <div>

                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                    Visit us
                  </p>

                  <h3 className="mt-1 text-xl font-extrabold text-purple-950 sm:text-2xl">
                    Hours of Operation
                  </h3>

                </div>
              </div>

              {/* Hours Rows */}
              <div className="mt-6 space-y-3">

                {hours.map((hour) => (
                  <div
                    key={hour.days}
                    className="group flex flex-col gap-2 rounded-2xl border border-purple-300/40 bg-[#eee3f9] p-4 transition-all duration-300 hover:border-emerald-500/50 hover:bg-emerald-200/80 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
                  >

                    <span className="text-sm font-bold text-purple-950 transition-colors duration-300 group-hover:text-emerald-950">
                      {hour.days}
                    </span>

                    <span className="whitespace-nowrap text-sm font-extrabold text-emerald-800">
                      {hour.time}
                    </span>

                  </div>
                ))}

              </div>

              <p className="mt-5 text-sm leading-relaxed text-emerald-950/80">
                Swing by for a morning boost or an afternoon pick-me-up.
              </p>

            </article>

          </div>

          {/* =================================
              MENU CTA
          ================================= */}

          <div className="crave-enter crave-delay-1">

            <article className="relative isolate flex h-full flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] border border-purple-400/40 bg-gradient-to-br from-[#7951a6] via-[#9066bd] to-[#69438f] p-6 text-white shadow-[0_8px_30px_rgba(88,28,135,0.15)] sm:p-8">

              {/* Animated Green Glow */}
              <div
                aria-hidden="true"
                className="crave-glow pointer-events-none absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full bg-emerald-300/30 blur-[80px]"
              />

              {/* Decorative Circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full border border-purple-100/20"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 -z-10 h-32 w-32 rounded-full border border-emerald-200/30"
              />

              <div>

                {/* Menu Icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200/30 bg-emerald-200/20 text-emerald-100">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8h8M8 12h8M8 16h5" />
                  </svg>

                </div>

                <h3 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                  Ready to explore the menu?
                </h3>

                <p className="mt-4 leading-relaxed text-purple-50">
                  Find your next favorite shake, tea, or treat.
                </p>

              </div>

              {/* Menu Button */}
              <a
                href="/menu"
                className="crave-shimmer group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-400 px-7 py-3.5 text-sm font-extrabold text-purple-950 shadow-[0_6px_25px_rgba(52,211,153,0.25)] transition-all duration-300 hover:brightness-110 motion-safe:hover:-translate-y-1"
              >

                View Menu

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>

              </a>

            </article>

          </div>

        </div>
      </section>

    </div>
  );
}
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

export default function ContactPage() {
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
              Contact
            </p>

          </div>

          {/* Heading */}
          <h1 className="crave-enter crave-delay-1 mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Let’s get you
            <span className="block bg-gradient-to-r from-emerald-200 to-emerald-400 bg-clip-text text-transparent">
              taken care of.
            </span>
          </h1>

          {/* Description */}
          <p className="crave-enter crave-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-purple-100 sm:text-lg">
            The easiest way to reach us is on Instagram. Follow us for updates,
            specials, and to send us a message.
          </p>

        </div>

        {/* Bottom Accent Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 via-purple-300 to-emerald-400"
        />

      </section>

      {/* =================================
          CONTACT CONTENT
      ================================= */}

      <section className="relative isolate overflow-hidden px-6 py-14 sm:py-20">

        {/* Background Decorations */}
        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-purple-400/15 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-emerald-300/20 blur-[100px]"
        />

        <div className="mx-auto max-w-5xl">

          {/* =================================
              SECTION INTRODUCTION
          ================================= */}

          <div className="crave-enter mb-10">

            <h2 className="crave-heading text-3xl sm:text-4xl">
              Get in touch
            </h2>

            <div
              aria-hidden="true"
              className="crave-divider mt-4"
            />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Questions, orders, or just want to say hi? Instagram is the best
              way to connect with us.
            </p>

          </div>

          {/* =================================
              CONTACT GRID
          ================================= */}

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">

            {/* =================================
                LEFT COLUMN
            ================================= */}

            <div className="flex flex-col gap-6">

              {/* =================================
                  INSTAGRAM CARD
              ================================= */}

              <div className="crave-enter crave-delay-1">

                <article className="group relative isolate overflow-hidden rounded-[28px] border border-purple-400/30 bg-gradient-to-br from-[#eee3fa] to-[#dcc9ef] p-6 shadow-[0_8px_30px_rgba(88,28,135,0.1)] transition-all duration-500 hover:border-emerald-400/60 hover:shadow-[0_12px_35px_rgba(16,185,129,0.12)] sm:p-8">

                  {/* Decorative Green Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-emerald-300/30 blur-3xl"
                  />

                  {/* Green Hover Background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-[#e2f3e9] to-emerald-200/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Top Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-emerald-400"
                  />

                  {/* Instagram Header */}
                  <div className="flex items-center gap-4">

                    {/* Instagram Icon */}
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-purple-300/40 bg-gradient-to-br from-purple-600 to-purple-800 text-white shadow-md transition-all duration-300 group-hover:from-emerald-500 group-hover:to-emerald-700 motion-safe:group-hover:rotate-6 motion-safe:group-hover:scale-105">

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
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <path d="M17.5 6.5h.01" />
                      </svg>

                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                        Instagram
                      </p>

                      <h3 className="mt-1 break-words text-lg font-extrabold tracking-tight text-purple-950 sm:text-xl">
                        @CRAVENUTRITION_EDH
                      </h3>

                    </div>

                  </div>

                  <p className="mt-5 text-base leading-relaxed text-slate-700">
                    Send us a DM anytime — we’re happy to help with questions,
                    orders, or catering inquiries.
                  </p>

                  {/* Instagram Button */}
                  <a
                    href="https://www.instagram.com/cravenutrition_edh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/button mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-400 px-7 py-3.5 text-sm font-extrabold text-purple-950 shadow-[0_6px_20px_rgba(16,185,129,0.2)] transition-all duration-300 hover:brightness-110 motion-safe:hover:-translate-y-1 sm:w-auto"
                  >

                    Open Instagram

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 motion-safe:group-hover/button:-translate-y-0.5 motion-safe:group-hover/button:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M13 5h6v6M19 5l-9 9" />
                      <path d="M19 13v6H5V5h6" />
                    </svg>

                  </a>

                </article>

              </div>

              {/* =================================
                  HOURS CARD
              ================================= */}

              <div className="crave-enter crave-delay-2">

                <article className="relative isolate overflow-hidden rounded-[28px] border border-emerald-400/40 bg-gradient-to-br from-emerald-100 via-[#d9f0e5] to-emerald-200/70 p-6 shadow-[0_8px_30px_rgba(16,185,129,0.1)] sm:p-8">

                  {/* Decorative Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-emerald-400/25 blur-3xl"
                  />

                  {/* Hours Header */}
                  <div className="flex items-center gap-4">

                    {/* Animated Clock */}
                    <div className="crave-float flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-300/70 text-emerald-900">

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
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>

                    </div>

                    <h3 className="text-xl font-extrabold tracking-tight text-purple-950 sm:text-2xl">
                      Hours of Operation
                    </h3>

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
                    Messages are typically answered during business hours.
                  </p>

                  {/* Text to Order Button */}
                  <a
                    href="sms:+19165382378?&body=Hi! I’d like to place an order."
                    className="group/button mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-7 py-3.5 text-sm font-extrabold text-purple-950 shadow-[0_6px_20px_rgba(16,185,129,0.2)] transition-all duration-300 hover:brightness-110 motion-safe:hover:-translate-y-1 sm:w-auto"
                  >

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 motion-safe:group-hover/button:scale-110"
                      aria-hidden="true"
                    >
                      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                    </svg>

                    Text to Order

                  </a>

                </article>

              </div>

            </div>

            {/* =================================
                LOCATION AND MAP CARD
            ================================= */}

            <div className="crave-enter crave-delay-3">

              <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border border-purple-400/30 bg-gradient-to-br from-[#eee3fa] via-[#e4d4f4] to-[#d8c3ed] p-5 shadow-[0_8px_30px_rgba(88,28,135,0.1)] sm:p-8">

                {/* Decorative Green Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl"
                />

                {/* Top Accent */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-purple-400 to-emerald-400"
                />

                {/* Location Header */}
                <div className="flex items-start gap-4">

                  {/* Location Icon */}
                  <div className="crave-float flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/50 bg-gradient-to-br from-emerald-100 to-emerald-300 text-emerald-800 shadow-sm">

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
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>

                  </div>

                  <div>

                    <h3 className="text-2xl font-extrabold tracking-tight text-purple-950">
                      Visit Crave
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                      3941 Park Dr Ste 60, El Dorado Hills, CA 95762
                    </p>

                  </div>

                </div>

                {/* Decorative Divider */}
                <div
                  aria-hidden="true"
                  className="mt-6 h-px w-full bg-gradient-to-r from-purple-400/60 via-emerald-400/60 to-transparent"
                />

                {/* Google Maps Embed */}
                <div className="mt-6 flex min-h-[360px] flex-1 overflow-hidden rounded-[22px] border-2 border-purple-300/60 bg-purple-200 shadow-[0_4px_20px_rgba(88,28,135,0.1)] transition-colors duration-300 hover:border-emerald-400 lg:min-h-[460px]">

                  <iframe
                    title="Crave Nutrition EDH Location"
                    src="https://www.google.com/maps?q=3941+Park+Dr+Ste+60+El+Dorado+Hills+CA+95762&output=embed"
                    className="min-h-[360px] w-full flex-1 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                </div>

                {/* Google Maps Button */}
                <a
                  href="https://www.google.com/maps/place/3941+Park+Dr+Ste+60,+El+Dorado+Hills,+CA+95762"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/button mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-400 px-7 py-3.5 text-sm font-extrabold text-purple-950 shadow-[0_6px_20px_rgba(16,185,129,0.2)] transition-all duration-300 hover:brightness-110 motion-safe:hover:-translate-y-1"
                >

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 motion-safe:group-hover/button:rotate-12"
                    aria-hidden="true"
                  >
                    <path d="m3 11 19-9-9 19-2-8-8-2Z" />
                  </svg>

                  Open in Google Maps

                </a>

              </article>

            </div>

          </div>

          {/* Decorative Bottom Detail */}
          <div
            aria-hidden="true"
            className="mt-12 flex items-center justify-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500/50" />
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500/50" />
          </div>

        </div>
      </section>

    </div>
  );
}
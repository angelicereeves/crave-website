import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">

      {/* =================================
          HERO
      ================================= */}

      <section className="relative overflow-hidden px-6 py-24 text-white">

        {/* Background Image */}
        <Image
          src="/cravecover.jpeg"
          alt="Crave Nutrition & Health Drink Cafe background"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-purple-950/75" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">

          {/* Big Logo */}
          <Image
            src="/cravelogo.png"
            alt="Crave Nutrition & Health Drink Cafe logo"
            width={300}
            height={300}
            priority
            className="mb-8 drop-shadow-xl"
          />

          <p className="text-sm font-semibold tracking-wide text-emerald-300">
            Nutrition & Health Drink Cafe
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
            Healthy habits
            <span className="block text-emerald-400">start here.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-7 text-purple-100">
            Protein shakes, energizing teas, and feel-good treats crafted to
            fuel your day — without sacrificing flavor.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="/menu"
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-7 py-3 text-sm font-semibold text-purple-900 shadow-lg transition hover:bg-emerald-400"
            >
              View Menu
            </a>

            <a
              href="sms:+19165382378?&body=Hi! I’d like to place an order."
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-7 py-3 text-sm font-semibold text-purple-900 shadow-lg transition hover:bg-emerald-400"
            >
              Text to Order
            </a>

          </div>
        </div>
      </section>

      {/* =================================
          ALLERGEN NOTICE
      ================================= */}

      <section
        aria-labelledby="home-allergen-heading"
        className="border-y border-purple-400/30 bg-purple-100 px-6 py-6"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">

          {/* Warning Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-300 bg-amber-100 text-amber-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>

          {/* Allergen Information */}
          <div>
            <h2
              id="home-allergen-heading"
              className="text-sm font-extrabold uppercase tracking-wider text-purple-950"
            >
              Allergen Notice
            </h2>

            <p className="mt-1 text-sm leading-relaxed text-purple-900 sm:text-base">
              Our products are made using ingredients that include{" "}
              <strong className="font-extrabold">
                eggs, nuts, and soy.
              </strong>{" "}
              If you have a food allergy or dietary sensitivity, please inform
              our staff before placing your order.
            </p>
          </div>

        </div>
      </section>

      {/* =================================
          HOURS OF OPERATION
      ================================= */}

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#c5addf] via-[#e4d5f5] to-[#cbb5e5] px-6 py-16 sm:py-20">

        {/* Animated Purple Background Glow */}
        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px]"
        />

        {/* Animated Green Background Glow */}
        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -bottom-40 -right-24 -z-10 h-96 w-96 rounded-full bg-emerald-400/30 blur-[100px]"
        />

        {/* Decorative Background Circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-16 -z-10 h-64 w-64 rounded-full border border-purple-500/15"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 top-28 -z-10 h-40 w-40 rounded-full border border-purple-500/15"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-20 -z-10 h-72 w-72 rounded-full border border-emerald-600/20"
        />

        {/* Top Accent Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-emerald-400 to-purple-500"
        />

        <div className="mx-auto max-w-4xl">

          {/* =================================
              SECTION HEADING
          ================================= */}

          <div className="crave-enter flex flex-col items-center text-center">

            {/* Floating Clock Icon */}
            <div className="crave-float mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300 bg-gradient-to-br from-emerald-100 to-emerald-300 text-emerald-800 shadow-[0_8px_25px_rgba(16,185,129,0.2)]">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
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

            <h2 className="text-3xl font-extrabold tracking-tight text-purple-950 sm:text-4xl">
              Hours of Operation
            </h2>

            {/* Decorative Underline */}
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-purple-600 to-emerald-500"
            />

          </div>

          {/* =================================
              HOURS CARDS
          ================================= */}

          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">

            {/* =================================
                WEEKDAY CARD
            ================================= */}

            <div className="crave-enter crave-delay-1">

              <article className="group relative isolate flex h-full flex-col items-center overflow-hidden rounded-[26px] border border-purple-400/40 bg-[#eee2fa] px-6 py-8 text-center shadow-[0_8px_25px_rgba(88,28,135,0.1)] transition-all duration-500 hover:border-emerald-400 hover:shadow-[0_12px_35px_rgba(16,185,129,0.2)] motion-safe:hover:-translate-y-2 sm:py-10">

                {/* Green Hover Background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-emerald-50 to-emerald-200 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                />

                {/* Top Accent */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-purple-400 transition-colors duration-500 group-hover:bg-emerald-500"
                />

                {/* Calendar Icon */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-200 text-purple-800 transition-all duration-500 group-hover:bg-emerald-200 group-hover:text-emerald-800 motion-safe:group-hover:rotate-6 motion-safe:group-hover:scale-110">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="27"
                    height="27"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                    <path d="M8 14h2M14 14h2M8 17h2" />
                  </svg>

                </div>

                {/* Days */}
                <h3 className="text-lg font-bold text-purple-950 transition-colors duration-300 group-hover:text-emerald-950 sm:text-xl">
                  Monday – Friday
                </h3>

                {/* Divider */}
                <div
                  aria-hidden="true"
                  className="my-5 h-px w-16 bg-purple-300 transition-all duration-500 group-hover:w-24 group-hover:bg-emerald-400"
                />

                {/* Hours */}
                <p className="text-2xl font-extrabold tracking-tight text-emerald-700 sm:text-3xl">
                  7:00 AM – 5:00 PM
                </p>

              </article>
            </div>

            {/* =================================
                WEEKEND CARD
            ================================= */}

            <div className="crave-enter crave-delay-2">

              <article className="group relative isolate flex h-full flex-col items-center overflow-hidden rounded-[26px] border border-purple-400/40 bg-[#eee2fa] px-6 py-8 text-center shadow-[0_8px_25px_rgba(88,28,135,0.1)] transition-all duration-500 hover:border-emerald-400 hover:shadow-[0_12px_35px_rgba(16,185,129,0.2)] motion-safe:hover:-translate-y-2 sm:py-10">

                {/* Green Hover Background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-100 via-emerald-50 to-emerald-200 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                />

                {/* Top Accent */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-purple-400 transition-colors duration-500 group-hover:bg-emerald-500"
                />

                {/* Weekend Sun Icon */}
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-200 text-purple-800 transition-all duration-500 group-hover:bg-emerald-200 group-hover:text-emerald-800 motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-110">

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
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2" />
                    <path d="m4.93 4.93 1.42 1.42" />
                    <path d="m17.65 17.65 1.42 1.42" />
                    <path d="M2 12h2M20 12h2" />
                    <path d="m4.93 19.07 1.42-1.42" />
                    <path d="m17.65 6.35 1.42-1.42" />
                  </svg>

                </div>

                {/* Days */}
                <h3 className="text-lg font-bold text-purple-950 transition-colors duration-300 group-hover:text-emerald-950 sm:text-xl">
                  Saturday – Sunday
                </h3>

                {/* Divider */}
                <div
                  aria-hidden="true"
                  className="my-5 h-px w-16 bg-purple-300 transition-all duration-500 group-hover:w-24 group-hover:bg-emerald-400"
                />

                {/* Hours */}
                <p className="text-2xl font-extrabold tracking-tight text-emerald-700 sm:text-3xl">
                  8:00 AM – 4:00 PM
                </p>

              </article>
            </div>

          </div>

          {/* Decorative Bottom Detail */}
          <div
            aria-hidden="true"
            className="mt-10 flex items-center justify-center gap-2"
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
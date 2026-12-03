import Image from "next/image";

type GalleryImage = {
  src: string;
  alt: string;
};

const galleryImages: GalleryImage[] = [
  { src: "/gallery/crave1.png", alt: "Crave" },
  { src: "/gallery/crave2.jpeg", alt: "Crave" },
  { src: "/gallery/crave3.jpeg", alt: "Crave" },
  { src: "/gallery/crave4.jpeg", alt: "Crave" },
  { src: "/gallery/crave5.jpeg", alt: "Crave" },
  { src: "/gallery/crave6.jpeg", alt: "Crave" },
  { src: "/gallery/crave7.jpeg", alt: "Crave" },
  { src: "/gallery/crave8.jpeg", alt: "Crave" },
  { src: "/gallery/crave9.jpeg", alt: "Crave" },
  { src: "/gallery/crave10.jpeg", alt: "Crave" },
  { src: "/gallery/crave11.jpeg", alt: "Crave" },
  { src: "/gallery/crave12.jpeg", alt: "Crave" },
  { src: "/gallery/crave13.jpeg", alt: "Crave" },
  { src: "/gallery/crave14.jpeg", alt: "Crave" },
  { src: "/cravecover.jpeg", alt: "Crave" },
  { src: "/gallery/crave15.jpg", alt: "Crave" },
  { src: "/gallery/crave16.jpg", alt: "Crave" },
  { src: "/gallery/crave17.jpg", alt: "Crave" },
  { src: "/gallery/crave18.jpg", alt: "Crave" },
  //{ src: "/gallery/crave19.jpg", alt: "Crave" },
  //{ src: "/gallery/crave20.jpg", alt: "Crave" },
];

export default function GalleryPage() {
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
              Gallery
            </p>

          </div>

          {/* Heading */}
          <h1 className="crave-enter crave-delay-1 mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            The Crave{" "}
            <span className="bg-gradient-to-r from-emerald-200 to-emerald-400 bg-clip-text text-transparent">
              vibe.
            </span>
          </h1>

          {/* Description */}
          <p className="crave-enter crave-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-purple-100 sm:text-lg">
            Drinks, treats, and behind-the-counter moments.
          </p>

        </div>

        {/* Bottom Accent Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 via-purple-300 to-emerald-400"
        />

      </section>

      {/* =================================
          GALLERY SECTION
      ================================= */}

      <section className="relative isolate overflow-hidden px-5 py-12 sm:px-6 sm:py-16">

        {/* Background Purple Glow */}
        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-purple-400/20 blur-[100px]"
        />

        {/* Background Green Glow */}
        <div
          aria-hidden="true"
          className="crave-glow pointer-events-none absolute -right-40 top-[30%] -z-10 h-96 w-96 rounded-full bg-emerald-300/25 blur-[100px]"
        />

        {/* Lower Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-32 -z-10 h-96 w-96 rounded-full bg-purple-400/15 blur-[100px]"
        />

        <div className="mx-auto max-w-5xl">

          {/* =================================
              IMAGE GRID
          ================================= */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

            {galleryImages.map((img, index) => (
              <div
                key={img.src}
                className="crave-enter"
                style={{
                  animationDelay: `${Math.min(index, 8) * 80}ms`,
                }}
              >

                {/* Image Card */}
                <div className="group relative isolate overflow-hidden rounded-[26px] border border-purple-400/40 bg-[#dfcef2] p-1.5 shadow-[0_6px_20px_rgba(88,28,135,0.1)] transition-all duration-500 hover:border-emerald-400 hover:bg-emerald-300 hover:shadow-[0_12px_35px_rgba(16,185,129,0.22)] motion-safe:hover:-translate-y-2">

                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-purple-200">

                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 340px"
                    />

                    {/* Subtle Hover Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-950/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Decorative Corner Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 translate-y-2 rounded-br-xl border-b-2 border-r-2 border-emerald-300 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transform-none"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-4 h-8 w-8 -translate-y-2 rounded-tl-xl border-l-2 border-t-2 border-emerald-300 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transform-none"
                    />

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* =================================
              DECORATIVE DIVIDER
          ================================= */}

          <div
            aria-hidden="true"
            className="my-12 flex items-center justify-center gap-4 sm:my-16"
          >

            <div className="h-px w-20 bg-gradient-to-r from-transparent to-purple-400/60 sm:w-32" />

            <div className="flex items-center gap-2">

              <span className="h-1.5 w-1.5 rounded-full bg-purple-500/50" />

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="h-1.5 w-1.5 rounded-full bg-purple-500/50" />

            </div>

            <div className="h-px w-20 bg-gradient-to-l from-transparent to-purple-400/60 sm:w-32" />

          </div>

          {/* =================================
              INSTAGRAM CTA
          ================================= */}

          <div className="crave-enter">

            <section className="relative isolate overflow-hidden rounded-[30px] border border-purple-500/30 bg-gradient-to-br from-purple-800 via-purple-700 to-purple-900 px-6 py-10 text-white shadow-[0_12px_40px_rgba(88,28,135,0.18)] sm:px-10 sm:py-12">

              {/* Animated Purple Glow */}
              <div
                aria-hidden="true"
                className="crave-glow pointer-events-none absolute -left-24 -top-32 -z-10 h-80 w-80 rounded-full bg-purple-400/30 blur-[80px]"
              />

              {/* Animated Green Glow */}
              <div
                aria-hidden="true"
                className="crave-glow pointer-events-none absolute -bottom-32 -right-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/25 blur-[80px]"
              />

              {/* Decorative Circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full border border-purple-200/20"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-12 -z-10 h-48 w-48 rounded-full border border-emerald-300/25"
              />

              {/* Top Accent Line */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-400 via-emerald-400 to-purple-400"
              />

              <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">

                {/* Instagram Icon and Content */}
                <div className="flex flex-col items-center gap-5 md:flex-row md:items-center">

                  {/* Floating Instagram Icon */}
                  <div className="crave-float flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/40 bg-gradient-to-br from-emerald-300 to-emerald-400 text-purple-950 shadow-[0_8px_25px_rgba(52,211,153,0.25)]">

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
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                      />
                      <circle cx="12" cy="12" r="4" />
                      <path d="M17.5 6.5h.01" />
                    </svg>

                  </div>

                  <div>

                    <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                      Want to see{" "}
                      <span className="bg-gradient-to-r from-emerald-200 to-emerald-400 bg-clip-text text-transparent">
                        more?
                      </span>
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-purple-100 sm:text-base">
                      Follow us on Instagram for daily specials and new drops.
                    </p>

                  </div>

                </div>

                {/* Instagram Button */}
                <a
                  href="https://www.instagram.com/cravenutrition_edh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crave-shimmer group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-400 px-7 py-3.5 text-sm font-extrabold text-purple-950 shadow-[0_6px_25px_rgba(52,211,153,0.25)] transition-all duration-300 hover:brightness-110 motion-safe:hover:-translate-y-1 sm:w-auto"
                >

                  Open Instagram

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

              </div>

            </section>

          </div>

        </div>
      </section>

    </div>
  );
}
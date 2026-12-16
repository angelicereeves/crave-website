import type { MenuCategory } from "@/lib/menu";

/* =================================
   TAG COLOR SYSTEM
================================= */

function getTagStyles(tag: string) {
  switch (tag.trim().toLowerCase()) {
    /* =================================
       DRINK TYPES
    ================================= */

    case "tea":
      return "border-green-300 bg-green-100 text-green-800";

    case "refresher":
      return "border-cyan-300 bg-cyan-100 text-cyan-800";

    case "shake":
      return "border-violet-300 bg-violet-100 text-violet-800";

    /* =================================
       HOLIDAY SPECIALS
    ================================= */

    case "cravemas":
    case "christmas":
      return "border-red-300 bg-red-100 text-red-800";

    /* =================================
       SEASONAL SPECIALS
    ================================= */

    case "winter":
      return "border-sky-300 bg-sky-100 text-sky-800";

    case "spring":
      return "border-pink-300 bg-pink-100 text-pink-800";

    case "summer":
      return "border-yellow-300 bg-yellow-100 text-yellow-800";

    case "fall":
    case "autumn":
      return "border-orange-300 bg-orange-100 text-orange-800";

    /* =================================
       MONTHLY SPECIALS
    ================================= */

    case "january":
      return "border-blue-300 bg-blue-100 text-blue-800";

    case "february":
      return "border-rose-300 bg-rose-100 text-rose-800";

    case "march":
      return "border-emerald-300 bg-emerald-100 text-emerald-800";

    case "april":
      return "border-fuchsia-300 bg-fuchsia-100 text-fuchsia-800";

    case "may":
      return "border-lime-300 bg-lime-100 text-lime-800";

    case "june":
      return "border-teal-300 bg-teal-100 text-teal-800";

    case "july":
      return "border-red-300 bg-red-100 text-red-800";

    case "august":
      return "border-yellow-300 bg-yellow-100 text-yellow-800";

    case "september":
      return "border-orange-300 bg-orange-100 text-orange-800";

    case "october":
      return "border-purple-300 bg-purple-100 text-purple-800";

    case "november":
      return "border-stone-300 bg-stone-200 text-stone-800";

    case "december":
      return "border-amber-300 bg-amber-100 text-amber-800";

    /* =================================
       SHAKE CATEGORIES
    ================================= */

    case "chocolate":
      return "border-pink-300 bg-pink-100 text-pink-800";

    case "fruity":
      return "border-orange-300 bg-orange-100 text-orange-800";

    case "peanut butter":
      return "border-blue-300 bg-blue-100 text-blue-800";

    case "vanilla":
      return "border-amber-300 bg-amber-100 text-amber-800";

    case "coffee":
      return "border-stone-300 bg-stone-200 text-stone-800";

    /* =================================
       LOADED REFRESHER B12 FLAVORS
    ================================= */

    case "tropical b12":
      return "border-teal-300 bg-teal-100 text-teal-800";

    case "orange b12":
      return "border-orange-300 bg-orange-100 text-orange-800";

    case "pomegranate b12":
    case "pomegranete b12":
      return "border-rose-300 bg-rose-100 text-rose-800";

    case "lemon lime b12":
    case "lemon-lime b12":
      return "border-lime-300 bg-lime-100 text-lime-800";

    case "lemon b12":
      return "border-yellow-300 bg-yellow-100 text-yellow-800";

    /* =================================
       DEFAULT TAG
    ================================= */

    default:
      return "border-purple-300/60 bg-purple-100 text-purple-800";
  }
}

/* =================================
   TAG DISPLAY LABELS
================================= */

function getTagLabel(tag: string) {
  switch (tag.trim().toLowerCase()) {
    case "pomegranete b12":
      return "Pomegranate B12";

    default:
      return tag;
  }
}

export default function MenuSection({
  category,
}: {
  category: MenuCategory;
}) {
  return (
    <section className="relative">

      {/* =================================
          CATEGORY CONTAINER
      ================================= */}

      <div className="overflow-hidden rounded-[28px] border border-purple-300/60 bg-purple-200/40 shadow-[0_8px_35px_rgba(88,28,135,0.08)]">

        {/* =================================
            CATEGORY HEADER
        ================================= */}

        <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#9066bd] via-[#a17acb] to-[#8960b5] px-6 py-7 text-white sm:px-8 sm:py-9">

          {/* Subtle Animated Glow */}
          <div
            aria-hidden="true"
            className="crave-glow pointer-events-none absolute -right-20 -top-32 -z-10 h-72 w-72 rounded-full bg-purple-200/25 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-12 -z-10 h-56 w-56 rounded-full bg-emerald-300/20 blur-3xl"
          />

          {/* Decorative Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 -z-10 hidden h-56 w-56 rounded-full border border-purple-100/20 sm:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-4 -z-10 hidden h-32 w-32 rounded-full border border-emerald-200/30 sm:block"
          />

          {/* Category Information */}
          <div className="relative">

            <h2 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl">
              {category.title}
            </h2>

            {/* Green Accent */}
            <div
              aria-hidden="true"
              className="mt-3 h-1 w-14 rounded-full bg-emerald-300"
            />

            {/* Category Subtitle */}
            {category.subtitle ? (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white sm:text-base">
                {category.subtitle}
              </p>
            ) : null}

            {/* Available Sizes */}
            {category.sizes?.length ? (
              <div className="mt-5 flex flex-wrap gap-2.5">

                {category.sizes.map((size) => (
                  <span
                    key={size.label}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-900 shadow-sm sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-600"
                    />

                    {size.label} · {size.volume}
                  </span>
                ))}

              </div>
            ) : null}

          </div>

          {/* Bottom Accent */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-purple-300 via-emerald-300 to-purple-300"
          />

        </div>

        {/* =================================
            MENU ITEMS
        ================================= */}

        <div className="bg-gradient-to-br from-purple-200/60 via-purple-100/70 to-purple-200/50 p-4 sm:p-6 lg:p-7">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">

            {category.items.map((item, index) => {
              const isNew = item.tags?.some(
                (tag) => tag.trim().toLowerCase() === "new"
              );

              const regularTags = item.tags?.filter(
                (tag) => tag.trim().toLowerCase() !== "new"
              );

              return (
                <div
                  key={item.name}
                  className="crave-enter"
                  style={{
                    animationDelay: `${Math.min(index, 8) * 45}ms`,
                  }}
                >

                  {/* =================================
                      INDIVIDUAL MENU CARD
                  ================================= */}

                  <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[22px] border border-purple-300/60 bg-[#f4ecfc] p-5 shadow-[0_4px_15px_rgba(88,28,135,0.05)] transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-[0_8px_25px_rgba(16,185,129,0.15)] motion-safe:hover:-translate-y-1 sm:p-6">

                    {/* Animated Green Background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-100/80 via-emerald-50 to-green-100/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Animated Green Accent Line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-emerald-500 to-emerald-300 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
                    />

                    {/* =================================
                        ITEM NAME AND NEW BADGE
                    ================================= */}

                    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">

                      <h3 className="text-lg font-extrabold leading-snug tracking-tight text-purple-950 transition-colors duration-300 group-hover:text-emerald-900 sm:text-xl">
                        {item.name}
                      </h3>

                      {/* NEW Badge */}
                      {isNew ? (
                        <span className="crave-shimmer inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-gradient-to-r from-emerald-400 to-emerald-300 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-purple-950 shadow-sm">

                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
                          </svg>

                          New

                        </span>
                      ) : null}

                    </div>

                    {/* =================================
                        ITEM DESCRIPTION
                    ================================= */}

                    {item.description ? (
                      <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">
                        {item.description}
                      </p>
                    ) : null}

                    {/* =================================
                        COLOR-CODED ITEM TAGS
                    ================================= */}

                    {regularTags?.length ? (
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-purple-300/40 pt-4 transition-colors duration-300 group-hover:border-emerald-300/60">

                        {regularTags.map((tag) => (
                          <span
                            key={tag}
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold ${getTagStyles(
                              tag
                            )}`}
                          >
                            {getTagLabel(tag)}
                          </span>
                        ))}

                      </div>
                    ) : null}

                  </article>

                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
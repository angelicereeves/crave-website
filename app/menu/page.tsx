"use client";

import { useEffect, useMemo, useState } from "react";
import MenuSection from "@/components/MenuSection";
import { menuCategories } from "@/lib/menu";

const orderLink =
  "sms:+19165382378?&body=Hi! I’d like to place an order.";

export default function MenuPage() {
  const defaultId = menuCategories[0]?.id ?? "loaded-refreshers";

  const [activeId, setActiveId] = useState<string>(defaultId);

  const activeCategory = useMemo(
    () =>
      menuCategories.find((category) => category.id === activeId) ??
      menuCategories[0],
    [activeId]
  );

  /* =================================
     CATEGORY URL HANDLING
  ================================= */

  useEffect(() => {
    function syncCategoryFromHash() {
      const hash = window.location.hash.slice(1);

      if (!hash) {
        setActiveId(defaultId);
        return;
      }

      const matchingCategory = menuCategories.find(
        (category) => category.id === hash
      );

      if (matchingCategory) {
        setActiveId(matchingCategory.id);
      }
    }

    syncCategoryFromHash();

    window.addEventListener("hashchange", syncCategoryFromHash);

    return () => {
      window.removeEventListener("hashchange", syncCategoryFromHash);
    };
  }, [defaultId]);

  function handleCategoryChange(categoryId: string) {
    setActiveId(categoryId);

    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}#${categoryId}`
    );
  }

  return (
    <div className="min-h-screen" id="top">

      {/* =================================
          MENU HEADER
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

          {/* Menu Label */}
          <div className="crave-enter inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-1.5">

            <span className="h-2 w-2 rounded-full bg-emerald-400" />

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
              Menu
            </p>

          </div>

          {/* Original Heading */}
          <h1 className="crave-enter crave-delay-1 mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Find your next{" "}
            <span className="bg-gradient-to-r from-emerald-200 to-emerald-400 bg-clip-text text-transparent">
              favorite.
            </span>
          </h1>

          {/* Original Description */}
          <p className="crave-enter crave-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-purple-100 sm:text-lg">
            Browse by category — click a section below to view items.
          </p>

          {/* Order Button */}
          <div className="crave-enter crave-delay-3 mt-7">

            <a
              href={orderLink}
              className="crave-shimmer inline-flex items-center justify-center gap-3 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-extrabold text-purple-950 shadow-[0_6px_25px_rgba(52,211,153,0.25)] transition duration-300 hover:bg-emerald-300 motion-safe:hover:-translate-y-1"
            >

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
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
              </svg>

              Text to Order

            </a>

          </div>
        </div>

        {/* Bottom Accent Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 via-purple-300 to-emerald-400"
        />

      </section>

      {/* =================================
          CATEGORY SELECTOR
      ================================= */}

      <section className="px-4 pb-8 pt-8 sm:px-6 sm:pt-12">

        <div className="crave-enter mx-auto max-w-5xl">

          {/* Allergen Notice */}
          <aside
            aria-labelledby="allergen-heading"
            className="mb-6 flex items-start gap-4 rounded-2xl border border-purple-400/40 bg-purple-100 px-5 py-4 shadow-sm sm:px-6 sm:py-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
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

            <div>
              <h2
                id="allergen-heading"
                className="text-sm font-extrabold uppercase tracking-wider text-purple-950"
              >
                Allergen Notice
              </h2>

              <p className="mt-1.5 text-sm leading-relaxed text-purple-900 sm:text-base">
                Our products are made using ingredients that include{" "}
                <strong className="font-extrabold">
                  eggs, nuts, and soy.
                </strong>{" "}
                If you have a food allergy or dietary sensitivity, please inform
                our staff before placing your order.
              </p>
            </div>
          </aside>


          <div className="relative isolate overflow-hidden rounded-[28px] border border-purple-400/30 bg-gradient-to-br from-purple-300 via-purple-200 to-purple-300 p-5 shadow-[0_8px_30px_rgba(88,28,135,0.12)] sm:p-7">

            {/* Decorative Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-purple-400/25 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-56 w-56 rounded-full bg-emerald-300/20 blur-3xl"
            />

            {/* Category Heading */}
            <div className="flex items-center gap-3">

              {/* Category Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-700 text-purple-100 shadow-sm">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>

              </div>

              <h2
                id="category-heading"
                className="text-base font-extrabold text-purple-950 sm:text-lg"
              >
                Choose a category
              </h2>

            </div>

            {/* Category Buttons */}
            <div
              role="group"
              aria-labelledby="category-heading"
              className="mt-6 flex flex-wrap gap-2.5 sm:gap-3"
            >

              {menuCategories.map((category) => {
                const isActive = category.id === activeId;

                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="active-menu-category"
                    onClick={() => handleCategoryChange(category.id)}
                    className={`relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition duration-300 motion-safe:hover:-translate-y-0.5 sm:px-5 ${
                      isActive
                        ? "border-emerald-500/50 bg-gradient-to-r from-emerald-400 to-emerald-300 text-purple-950 shadow-[0_4px_15px_rgba(16,185,129,0.25)]"
                        : "border-purple-400/40 bg-purple-100/80 text-purple-900 shadow-sm hover:border-emerald-500/50 hover:bg-emerald-100 hover:text-emerald-800"
                    }`}
                  >

                    {/* Active Category Indicator */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-purple-800"
                      />
                    )}

                    {category.title}

                  </button>
                );
              })}

            </div>

          </div>
        </div>
      </section>

      {/* =================================
          ACTIVE MENU SECTION
      ================================= */}

      <section className="px-4 pb-20 sm:px-6 sm:pb-24">

        <div className="mx-auto max-w-5xl">

          {activeCategory && (
            <div id="active-menu-category">

              {/* Animated Category Content */}
              <div
                key={activeCategory.id}
                id={activeCategory.id}
                className="crave-fade-up"
              >

                <MenuSection category={activeCategory} />

              </div>

            </div>
          )}

        </div>
      </section>

    </div>
  );
}
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import ChristmasSurprise from "@/components/ChristmasSurprise";

export const metadata: Metadata = {
  title: "Crave | Nutrition & Health Drink Cafe",
  description:
    "Protein shakes, loaded teas, specialty teas, and protein treats in El Dorado Hills, CA.",
};

const navigation = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const orderLink =
  "sms:+19165382378?&body=Hi! I’d like to place an order.";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">

        {/* Seasonal Christmas Animation */}
        <ChristmasSurprise />

        {/* =================================
            NAVBAR
        ================================= */}

        <header className="crave-navbar sticky top-0 z-50">

          {/* Decorative Top Accent */}
          <div
            aria-hidden="true"
            className="h-0.5 w-full bg-gradient-to-r from-purple-500 via-purple-300 to-emerald-400"
          />

          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5 sm:px-8">

            {/* Logo */}
            <Link
              href="/"
              className="flex shrink-0 items-center transition-transform duration-300 motion-safe:hover:scale-105"
            >
              <Image
                src="/cravelogo.png"
                alt="Crave Nutrition & Health Drink Cafe logo"
                width={60}
                height={60}
                priority
                className="h-[52px] w-[52px] object-contain drop-shadow-md sm:h-[60px] sm:w-[60px]"
              />
            </Link>

            {/* =================================
                DESKTOP NAVIGATION
            ================================= */}

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-7 text-sm font-semibold md:flex lg:gap-9 lg:text-base"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="crave-nav-link"
                >
                  {item.label}
                </Link>
              ))}

              {/* Text to Order Button */}
              <a
                href={orderLink}
                className="crave-button-green ml-2 whitespace-nowrap"
              >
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
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
                </svg>

                Text to Order
              </a>
            </nav>

            {/* =================================
                MOBILE NAVIGATION
            ================================= */}

            <div className="flex items-center gap-3 md:hidden">

              {/* Mobile Order Button */}
              <a
                href={orderLink}
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-purple-950 shadow-md transition hover:bg-emerald-300"
              >
                Text to Order
              </a>

              {/* Hamburger Menu */}
              <details className="group relative">

                <summary
                  aria-label="Toggle navigation menu"
                  className="flex h-11 w-11 list-none items-center justify-center rounded-xl border border-purple-700/20 bg-purple-200/30 text-purple-950 transition hover:border-emerald-700/50 hover:bg-purple-200/50 hover:text-emerald-800"
                >

                  {/* Hamburger Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="group-open:hidden"
                    aria-hidden="true"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>

                  {/* Close Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="hidden group-open:block"
                    aria-hidden="true"
                  >
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>

                </summary>

                {/* Mobile Dropdown */}
                <div className="crave-mobile-menu absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl p-2">

                  <nav
                    aria-label="Mobile navigation"
                    className="flex flex-col gap-1 text-sm"
                  >
                    {navigation.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="crave-mobile-link"
                      >
                        {item.label}
                      </Link>
                    ))}

                    {/* Divider */}
                    <div className="my-2 h-px bg-purple-300/20" />

                    {/* Mobile Order Link */}
                    <a
                      href={orderLink}
                      className="flex items-center justify-between rounded-xl bg-emerald-400/15 px-4 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-400/25"
                    >
                      Text to Order
                      <span aria-hidden="true">→</span>
                    </a>

                  </nav>
                </div>
              </details>
            </div>
          </div>
        </header>

        {/* =================================
            MAIN CONTENT
        ================================= */}

        <main className="crave-background flex-1">
          {children}
        </main>

        {/* =================================
            FOOTER
        ================================= */}

        <footer className="crave-footer">

          {/* Decorative Accent Line */}
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-purple-500 via-purple-300 to-emerald-400"
          />

          <div className="mx-auto max-w-6xl px-6 py-10 text-center">

            {/* Allergen Notice */}
            <div className="mx-auto mb-7 max-w-2xl rounded-xl border border-purple-400/30 bg-purple-400/10 px-5 py-4">
              <div className="mb-2 flex items-center justify-center gap-2 text-amber-300">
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
                  aria-hidden="true"
                >
                  <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>

                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Allergen Notice
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-purple-100">
                Our products are made using ingredients that include{" "}
                <strong className="font-bold text-white">
                  eggs, nuts, and soy.
                </strong>{" "}
                If you have a food allergy or dietary sensitivity, please inform
                our staff before placing your order.
              </p>
            </div>

            {/* Original Footer Information */}
            <p className="text-sm font-semibold leading-relaxed text-purple-100">
              © {new Date().getFullYear()} Crave Nutrition & Health
              Drink Cafe
              <span className="mx-2 text-emerald-400">·</span>
              El Dorado Hills, CA
            </p>

            {/* Decorative Detail */}
            <div
              aria-hidden="true"
              className="mt-5 flex items-center justify-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            </div>

          </div>
        </footer>
      </body>
    </html>
  );
}
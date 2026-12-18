import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLang, type Lang } from "../lib/i18n";

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5">
          <img
            src="/cbe-loans-logo.jpg"
            alt={t("brandName")}
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-sm font-extrabold tracking-tight text-primary sm:text-base">
            {t("brandName")}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link to="/apply" className="hover:text-primary">
            {t("navApply")}
          </Link>
          <Link to="/loan-policy" className="hover:text-primary">
            {t("navLoanPolicy")}
          </Link>
          <Link to="/testimonials" className="hover:text-primary">
            {t("navTestimonials")}
          </Link>
          <Link to="/terms" className="hover:text-primary">
            {t("navTerms")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <select
            aria-label={t("langLabel")}
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground outline-none focus:border-primary"
          >
            <option value="en">English</option>
            <option value="am">አማርኛ</option>
            <option value="om">Afaan Oromoo</option>
          </select>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={t("navMenuToggle")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-muted md:hidden"
          >
            {menuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown navigation */}
      {menuOpen && (
        <nav className="border-t border-border bg-card px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link
              to="/apply"
              onClick={closeMenu}
              className="rounded-md px-2 py-1.5 hover:bg-muted hover:text-primary"
            >
              {t("navApply")}
            </Link>
            <Link
              to="/loan-policy"
              onClick={closeMenu}
              className="rounded-md px-2 py-1.5 hover:bg-muted hover:text-primary"
            >
              {t("navLoanPolicy")}
            </Link>
            <Link
              to="/testimonials"
              onClick={closeMenu}
              className="rounded-md px-2 py-1.5 hover:bg-muted hover:text-primary"
            >
              {t("navTestimonials")}
            </Link>
            <Link
              to="/terms"
              onClick={closeMenu}
              className="rounded-md px-2 py-1.5 hover:bg-muted hover:text-primary"
            >
              {t("navTerms")}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
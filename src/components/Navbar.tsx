import { Link } from "@tanstack/react-router";
import { useLang, type Lang } from "../lib/i18n";

export function Navbar() {
  const { lang, setLang } = useLang();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/cbe-loans-logo.jpg" alt="CBE LOANS CREDIT" className="h-9 w-9 rounded-lg object-cover" />
          <span className="text-sm font-extrabold tracking-tight text-primary sm:text-base">
            CBE LOANS CREDIT
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link to="/apply" className="hover:text-primary">Apply</Link>
          <Link to="/loan-policy" className="hover:text-primary">Loan Policy</Link>
          <Link to="/testimonials" className="hover:text-primary">Testimonials</Link>
          <Link to="/terms" className="hover:text-primary">Terms</Link>
          <Link to="/_authenticated/admin" className="text-foreground/60 hover:text-primary">Admin</Link>
        </nav>

        <select
          aria-label="Language"
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-foreground outline-none focus:border-primary"
        >
          <option value="en">English</option>
          <option value="am">አማርኛ</option>
          <option value="om">Afaan Oromoo</option>
        </select>
      </div>
    </header>
  );
}
import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { useLang, type Lang } from "../lib/i18n";

export function LanguageGate() {
  const { setLang } = useLang();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith("/admin")) return;
    if (!localStorage.getItem("cbe-language")) {
      setOpen(true);
      document.body.style.overflow = "hidden";
    }
    return () => { document.body.style.overflow = ""; };
  }, [location.pathname]);

  if (!open) return null;

  const choose = (l: Lang) => {
    setLang(l);
    setOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-card p-6 text-center shadow-2xl">
        <img src="/cbe-loans-logo.jpg" alt="CBE LOANS CREDIT" className="mx-auto mb-4 h-16 w-16 rounded-xl object-cover" />
        <h2 className="text-xl font-bold text-foreground">CBE LOANS CREDIT</h2>
        <p className="mt-1 mb-5 text-sm text-foreground/70">Select your language / ቋንቋ ይምረጡ / Afaan filadhaa</p>
        <div className="space-y-2.5">
          {[
            { code: "en" as Lang, label: "English" },
            { code: "am" as Lang, label: "አማርኛ (Amharic)" },
            { code: "om" as Lang, label: "Afaan Oromoo (Oromo)" }
          ].map((opt) => (
            <button
              key={opt.code}
              onClick={() => choose(opt.code)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
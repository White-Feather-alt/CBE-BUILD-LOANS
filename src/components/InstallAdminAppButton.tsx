import { useState } from "react";
import { CheckCircle2, Download, Info } from "lucide-react";
import { useAdminPwaInstall } from "../hooks/useAdminPwaInstall";

export function InstallAdminAppButton() {
  const { canInstall, isInstalled, isIosSafari, swRegistered, installAdminApp } =
    useAdminPwaInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground/80">
        <CheckCircle2 className="h-4 w-4 text-primary" />
        Admin App Installed
      </span>
    );
  }

  const handleClick = async () => {
    if (canInstall) {
      await installAdminApp();
      return;
    }
    setShowGuide((prev) => !prev);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition hover:opacity-95"
      >
        {canInstall ? (
          <Download className="h-4 w-4" />
        ) : (
          <Info className="h-4 w-4" />
        )}
        Install Admin App
      </button>

      {showGuide && !canInstall && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-border bg-popover p-3.5 text-xs text-popover-foreground shadow-lg">
          {isIosSafari ? (
            <p>
              Tap <strong>Share</strong> in Safari, then choose{" "}
              <strong>Add to Home Screen</strong>.
            </p>
          ) : (
            <div className="space-y-1.5">
              <p className="font-semibold">
                Browser install prompt is not ready yet.
              </p>
              <p className="text-foreground/70">
                Service worker ({swRegistered ? "registered" : "pending"}): open
                the browser menu (⋮) and select{" "}
                <strong>Install app</strong> / <strong>Add to Home screen</strong>.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
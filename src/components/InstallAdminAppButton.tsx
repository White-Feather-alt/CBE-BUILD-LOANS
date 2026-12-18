import { useState } from "react";
import { Download, CheckCircle2 } from "lucide-react";
import { useAdminPwaInstall } from "../hooks/useAdminPwaInstall";

export function InstallAdminAppButton() {
  const { canInstall, isInstalled, isIosSafari, installAdminApp } =
    useAdminPwaInstall();
  const [showIosHint, setShowIosHint] = useState(false);

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground/80">
        <CheckCircle2 className="h-4 w-4 text-primary" />
        Admin App Installed
      </span>
    );
  }

  if (!canInstall && !isIosSafari) {
    return null;
  }

  const handleClick = async () => {
    if (canInstall) {
      await installAdminApp();
    } else if (isIosSafari) {
      setShowIosHint((prev) => !prev);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition hover:opacity-95"
      >
        <Download className="h-4 w-4" />
        Install Admin App
      </button>

      {showIosHint && (
        <div className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-border bg-card p-3 text-xs text-foreground shadow-lg">
          Tap <strong>Share</strong> in Safari, then choose{" "}
          <strong>Add to Home Screen</strong>.
        </div>
      )}
    </div>
  );
}
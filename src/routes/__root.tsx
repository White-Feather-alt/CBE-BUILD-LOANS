import { useEffect } from "react";
import {
  Outlet,
  createRootRoute,
  useRouterState,
} from "@tanstack/react-router";
import { Toaster } from "sonner";
import { I18nProvider } from "../lib/i18n";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootShell() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  useEffect(() => {
    if (typeof document === "undefined") return;

    const manifestHref = isAdminRoute ? "/admin.webmanifest" : "";
    let manifestLink = document.querySelector<HTMLLinkElement>(
      'link[rel="manifest"]'
    );

    if (manifestHref) {
      if (!manifestLink) {
        manifestLink = document.createElement("link");
        manifestLink.rel = "manifest";
        document.head.appendChild(manifestLink);
      }
      manifestLink.href = manifestHref;
    } else if (manifestLink) {
      manifestLink.remove();
    }

    let themeMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    if (!themeMeta) {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      document.head.appendChild(themeMeta);
    }
    themeMeta.content = isAdminRoute ? "#9c098d" : "#ffffff";
  }, [isAdminRoute]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {!isAdminRoute && <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isAdminRoute && <Footer />}
      <Toaster richColors position="top-center" />
    </div>
  );
}

function RootComponent() {
  return (
    <I18nProvider>
      <RootShell />
    </I18nProvider>
  );
}
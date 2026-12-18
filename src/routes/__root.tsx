import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { I18nProvider } from "../lib/i18n";
import { LanguageGate } from "../components/LanguageGate";
import { Navbar } from "../components/Navbar";

const queryClient = new QueryClient();

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "CBE LOANS CREDIT — Digital Loan Origination (Ethiopia)" },
      { property: "og:title", content: "CBE LOANS CREDIT" },
      { property: "og:description", content: "Fast digital loans in ETB integrated with CbeBirr Plus." },
      { property: "og:image", content: "/og-cbe-loans.jpg" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      }
    ]
  }),
  component: RootLayout
});

<link rel="manifest" href="/admin.webmanifest" />


function RootLayout() {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/admin.webmanifest" />
        <meta name="theme-color" content="#0f5132" />
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <QueryClientProvider client={queryClient}>
          <I18nProvider>
            <LanguageGate />
            <Navbar />
            <main>
              <Outlet />
            </main>
            <Toaster richColors position="top-center" />
          </I18nProvider>
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
import { Link, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { setLanguage } from "@/i18n";

export function Layout() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const nav = [
    { to: "/", label: t("nav.home") },
    { to: "/analyse", label: t("nav.analyse") },
    { to: "/about", label: t("nav.about") },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-black/5">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link to="/" className="font-semibold text-primary text-lg">
            {t("appName")}
          </Link>
          <nav className="hidden sm:flex gap-4 text-sm">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={
                  location.pathname === item.to
                    ? "text-primary font-medium"
                    : "text-muted hover:text-ink"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-1 text-sm" role="group" aria-label="Language">
            {(["en", "hi", "kn"] as const).map((lng) => (
              <button
                key={lng}
                type="button"
                onClick={() => setLanguage(lng)}
                className={`touch-target px-2 rounded-lg ${
                  i18n.language === lng
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-black/5"
                }`}
              >
                {lng === "en" ? "EN" : lng === "hi" ? "हिन्दी" : "ಕನ್ನಡ"}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-black/5 py-4 px-4 text-sm text-muted text-center">
        {t("footer.disclaimer")}
      </footer>
    </div>
  );
}

import { Link } from "@tanstack/react-router";

import { footerNav } from "@/content/navigation";
import { localisedTo, navLabel, ui, useLocale } from "@/lib/i18n";

export function SiteFooter() {
  const locale = useLocale();
  const t = ui(locale);
  return (
    <footer className="border-t border-border px-6 pt-16 pb-10 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Link
            to={localisedTo("/", locale)}
            className="font-display text-xl tracking-[0.18em] uppercase"
          >
            {t.brand}
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t.footerAbout}
          </p>
        </div>
        {footerNav.map((group) => (
          <nav key={group.heading} aria-label={navLabel(group.heading, locale)}>
            <p className="text-xs font-medium tracking-[0.24em] text-primary uppercase">
              {navLabel(group.heading, locale)}
            </p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={localisedTo(link.to, locale)}
                    className="text-foreground/80 hover:text-primary"
                  >
                    {navLabel(link.label, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
        <span>{t.footerStorage}</span>
        {t.footerLanguage && <span>{t.footerLanguage}</span>}
        <span>{t.footerMap}</span>
      </div>
    </footer>
  );
}

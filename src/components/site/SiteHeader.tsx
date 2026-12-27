import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BookHeart,
  ChevronDown,
  Languages,
  LogIn,
  LogOut,
  Menu,
  Search,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav, type NavItem } from "@/content/navigation";
import { localisedTo, navLabel, otherLanguagePath, ui, useLocale, type Locale } from "@/lib/i18n";
import { auth, useCurrentProfile, useHydrated } from "@/lib/journal";
import { cn } from "@/lib/utils";

import type { SearchDialog as SearchDialogType } from "./SearchDialog";
import { BharatMark } from "./BharatMark";

// Search reads the whole catalogue of places, festivals and food, so it loads on first use
// instead of on every page.
const loadSearch = () => import("./SearchDialog");

function isActive(pathname: string, item: NavItem) {
  const path = pathname.replace(/^\/hi(?=\/|$)/, "") || "/";
  if (item.to === "/") return path === "/";
  const prefixes = item.match ?? [item.to];
  return prefixes.some((p) => path === p || path.startsWith(p + "/"));
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [SearchDialog, setSearchDialog] = useState<typeof SearchDialogType | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = useLocale();
  const t = ui(locale);

  const { searchFailed } = t;
  const openSearch = useCallback(async () => {
    try {
      const mod = await loadSearch();
      setSearchDialog(() => mod.SearchDialog);
      setSearchOpen(true);
    } catch {
      toast.error(searchFailed);
    }
  }, [searchFailed]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (searchOpen) setSearchOpen(false);
        else void openSearch();
      }
      if (
        e.key === "/" &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        void openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch, searchOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const solid = scrolled || (pathname !== "/" && pathname !== "/hi");

  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground focus:translate-y-0"
      >
        {t.skipToContent}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          solid ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-4 px-4 md:h-[4.5rem] md:px-8">
          <Link
            to={localisedTo("/", locale)}
            className="flex shrink-0 items-center gap-2 font-display text-lg tracking-[0.18em] uppercase md:text-xl"
          >
            <BharatMark className="h-9 w-9 shrink-0" />
            {t.brand}
          </Link>

          <nav aria-label="Main" className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <NavDropdown item={item} active={isActive(pathname, item)} locale={locale} />
                  ) : (
                    <NavLink item={item} active={isActive(pathname, item)} locale={locale} />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 xl:ml-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 rounded-full text-foreground/90"
              onClick={() => void openSearch()}
              onPointerEnter={() => void loadSearch().catch(() => undefined)}
              aria-label={t.search}
            >
              <Search aria-hidden="true" />
              <kbd className="hidden rounded border border-border px-1.5 text-[10px] text-muted-foreground 2xl:inline">
                ⌘K
              </kbd>
            </Button>
            <LanguageSwitch pathname={pathname} locale={locale} />
            <ProfileMenu />
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full xl:hidden"
                  aria-label={t.openMenu}
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88vw] max-w-sm overflow-y-auto bg-background"
              >
                <SheetHeader>
                  <SheetTitle className="font-display text-xl tracking-[0.14em] uppercase">
                    {t.brand}
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="mt-2 px-4 pb-8">
                  <ul className="grid gap-1">
                    {mainNav.map((item) => (
                      <li key={item.label} className="border-b border-border py-2">
                        <Link
                          to={localisedTo(item.to, locale)}
                          className={cn(
                            "block py-1.5 font-display text-xl",
                            isActive(pathname, item) && "text-primary",
                          )}
                        >
                          {navLabel(item.label, locale)}
                        </Link>
                        {item.children && (
                          <ul className="mt-1 mb-1 grid gap-1 border-l border-border pl-3">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <Link
                                  to={localisedTo(child.to, locale)}
                                  className={cn(
                                    "block py-1 text-sm text-foreground/80 hover:text-primary",
                                    pathname === localisedTo(child.to, locale) && "text-primary",
                                  )}
                                >
                                  {navLabel(child.label, locale)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      {SearchDialog && <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />}
    </>
  );
}

const linkClass = (active: boolean) =>
  cn(
    "relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] whitespace-nowrap transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none 2xl:text-sm",
    active
      ? "text-primary after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-primary"
      : "text-foreground/85",
  );

type NavProps = { item: NavItem; active: boolean; locale: Locale };

function NavLink({ item, active, locale }: NavProps) {
  return (
    <Link
      to={localisedTo(item.to, locale)}
      className={linkClass(active)}
      aria-current={active ? "page" : undefined}
    >
      {navLabel(item.label, locale)}
    </Link>
  );
}

/** Link to this page in the other language (or that language's home page). */
function LanguageSwitch({ pathname, locale }: { pathname: string; locale: Locale }) {
  const t = ui(locale);
  const other = locale === "hi" ? "en" : "hi";
  return (
    <Button asChild variant="ghost" size="sm" className="rounded-full text-foreground/90">
      <a
        href={otherLanguagePath(pathname)}
        hrefLang={other}
        lang={other}
        aria-label={t.otherLanguageLabel}
      >
        <Languages aria-hidden="true" />
        <span className="hidden sm:inline">{t.otherLanguage}</span>
      </a>
    </Button>
  );
}

function NavDropdown({ item, active, locale }: NavProps) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={cn(linkClass(active), "data-[state=open]:text-primary")}>
        {navLabel(item.label, locale)}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={10}
        className="w-80 border-border bg-popover/95 p-2 backdrop-blur-md"
      >
        {item.children!.map((child) => (
          <DropdownMenuItem
            key={child.label}
            asChild
            className="cursor-pointer rounded-md p-3 focus:bg-secondary"
          >
            <Link to={localisedTo(child.to, locale)} className="flex flex-col items-start gap-0.5">
              <span className="font-display text-base">{navLabel(child.label, locale)}</span>
              <span className="text-xs text-muted-foreground">
                {navLabel(child.description, locale)}
              </span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ProfileMenu() {
  const profile = useCurrentProfile();
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const locale = useLocale();
  const t = ui(locale);

  if (!hydrated || !profile) {
    return (
      <Button
        asChild
        variant="outline"
        size="sm"
        className="rounded-full border-foreground/30 bg-transparent"
      >
        <Link to="/login">
          <LogIn aria-hidden="true" />
          <span className="hidden sm:inline">{t.signIn}</span>
        </Link>
      </Button>
    );
  }

  const initials = profile.name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className="grid size-9 place-items-center rounded-full bg-primary font-semibold text-primary-foreground text-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        aria-label={t.accountMenu(profile.name)}
      >
        {initials || <UserRound className="size-4" aria-hidden="true" />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-56">
        <DropdownMenuLabel>
          <span className="block truncate">{profile.name}</span>
          <span className="block truncate text-xs font-normal text-muted-foreground">
            {profile.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/journal">
            <BookHeart aria-hidden="true" /> {t.myJournal}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            void auth.signOut().then(() => {
              toast(t.signedOut);
              void navigate({ to: localisedTo("/", locale) });
            });
          }}
        >
          <LogOut aria-hidden="true" /> {t.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

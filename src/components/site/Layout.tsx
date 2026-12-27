import { Link } from "@tanstack/react-router";
import { ChevronRight, SearchX } from "lucide-react";
import type { ReactNode } from "react";

import { Photo } from "./Photo";
import type { Photo as PhotoData } from "@/lib/photo";
import { cn } from "@/lib/utils";
import { localisedTo, ui, useLocale } from "@/lib/i18n";

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-xs font-medium tracking-[0.32em] uppercase opacity-80">{eyebrow}</p>
      <Tag className="mt-4 font-display text-4xl leading-tight text-balance md:text-5xl">
        {title}
      </Tag>
      {text && <p className="mt-5 text-base leading-relaxed opacity-80 md:text-lg">{text}</p>}
    </div>
  );
}

export type Crumb = { label: string; to?: string; params?: Record<string, string> };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const locale = useLocale();
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-foreground/70">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link to={localisedTo("/", locale)} className="hover:text-primary">
            {ui(locale).breadcrumbHome}
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight className="size-3" aria-hidden="true" />
            {item.to ? (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <Link to={item.to as any} params={item.params as any} className="hover:text-primary">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Top-of-page banner used by every section page. */
export function PageHeader({
  eyebrow,
  title,
  text,
  photo,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string | undefined;
  photo?: PhotoData | undefined;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-border pt-28 pb-14 md:pt-36 md:pb-20">
      {photo ? (
        <>
          <Photo photo={photo} alt="" large eager className="-z-20" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t from-background to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,oklch(0.48_0.15_15/35%),transparent_60%)]">
          <span className="jaali-pattern absolute inset-0 opacity-20" aria-hidden="true" />
        </div>
      )}
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <p className="mt-6 text-xs font-medium tracking-[0.32em] text-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85 md:text-lg">
            {text}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-6 md:px-10", className)}>{children}</div>;
}

export function EmptyState({
  title,
  text,
  action,
  icon: Icon = SearchX,
}: {
  title: string;
  text?: string;
  action?: ReactNode;
  icon?: typeof SearchX;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-border px-6 py-14 text-center">
      <Icon className="size-8 text-primary" aria-hidden="true" />
      <p className="mt-4 font-display text-2xl">{title}</p>
      {text && <p className="mt-2 max-w-md text-sm text-muted-foreground">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/** A row of toggle chips. Pass value === null for "All". */
export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
  allLabel = "All",
}: {
  label: string;
  options: { value: T; label: string; count?: number | undefined }[];
  value: T | null;
  onChange: (value: T | null) => void;
  allLabel?: string;
}) {
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border text-foreground/85 hover:border-primary hover:text-primary",
    );
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      <button
        type="button"
        className={chip(value === null)}
        aria-pressed={value === null}
        onClick={() => onChange(null)}
      >
        {allLabel}
      </button>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={chip(value === o.value)}
          aria-pressed={value === o.value}
          onClick={() => onChange(value === o.value ? null : o.value)}
        >
          {o.label}
          {o.count != null && <span className="ml-1.5 opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function FactList({ facts, className }: { facts: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {facts.map((fact) => (
        <li key={fact} className="flex gap-3 text-sm leading-relaxed">
          <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-primary" aria-hidden="true" />
          <span>{fact}</span>
        </li>
      ))}
    </ul>
  );
}

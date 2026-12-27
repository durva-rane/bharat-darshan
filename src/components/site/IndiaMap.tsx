import { useState, type KeyboardEvent } from "react";

import { MAP_VIEWBOX, statePaths } from "@/content/geo/india-map";
import { stateName, useLocale } from "@/lib/i18n";
import type { LinkTarget } from "@/lib/catalog";
import { project } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useNavigateTo } from "@/lib/navigate";

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  link: LinkTarget;
  /** Highlighted pins draw larger, in vermilion. */
  emphasis?: boolean;
};

/** Small states and union territories get an extra round hit target so they can be clicked. */
const TINY = ["delhi", "chandigarh", "puducherry", "dnh-dd", "lakshadweep", "goa"];

const [, , VB_W = 545, VB_H = 590] = MAP_VIEWBOX.split(" ").map(Number);

type Props = {
  /** Shading strength 0–3 per state. Unlisted states draw at 0. */
  intensity?: Record<string, number>;
  selected?: string | null;
  onSelect: (stateId: string) => void;
  pins?: MapPin[];
  /** Extra line in the hover label, e.g. "6 places". */
  describe?: (stateId: string) => string | undefined;
  className?: string;
  label: string;
};

export function IndiaMap({
  intensity,
  selected,
  onSelect,
  pins = [],
  describe,
  className,
  label,
}: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const locale = useLocale();
  const navigateTo = useNavigateTo();
  const focusId = hover ?? selected ?? null;
  const focus = focusId ? statePaths[focusId] : null;

  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(id);
    }
  };

  const fillFor = (id: string) => {
    if (id === selected) return "var(--color-primary)";
    const level = intensity?.[id] ?? 0;
    return ["var(--map-0)", "var(--map-1)", "var(--map-2)", "var(--map-3)"][Math.min(3, level)];
  };

  return (
    <div className={cn("relative", className)}>
      <svg
        viewBox={MAP_VIEWBOX}
        role="group"
        aria-label={label}
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <filter id="map-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g>
          {Object.entries(statePaths).map(([id, shape]) => {
            const name = stateName(id, locale);
            const extra = describe?.(id);
            return (
              <path
                key={id}
                d={shape.d}
                role="button"
                tabIndex={0}
                aria-label={extra ? `${name}, ${extra}` : name}
                aria-pressed={selected === id}
                onClick={() => onSelect(id)}
                onKeyDown={(e) => onKey(e, id)}
                onPointerEnter={() => setHover(id)}
                onPointerLeave={() => setHover((h) => (h === id ? null : h))}
                onFocus={() => setHover(id)}
                onBlur={() => setHover((h) => (h === id ? null : h))}
                fill={fillFor(id)}
                className={cn(
                  "cursor-pointer stroke-background stroke-[0.8] transition-[fill,opacity] duration-200 outline-none",
                  hover === id && id !== selected && "!fill-[var(--map-hover)]",
                  "focus-visible:stroke-foreground focus-visible:stroke-[1.5]",
                )}
                style={{ strokeLinejoin: "round" }}
              />
            );
          })}
          {TINY.map((id) => {
            const s = statePaths[id];
            if (!s) return null;
            return (
              <circle
                key={`hit-${id}`}
                cx={s.cx}
                cy={s.cy}
                r={6}
                fill="transparent"
                className={cn(
                  "cursor-pointer stroke-primary/60 stroke-[0.8]",
                  selected === id && "fill-primary",
                )}
                onClick={() => onSelect(id)}
                onPointerEnter={() => setHover(id)}
                onPointerLeave={() => setHover((h) => (h === id ? null : h))}
                aria-hidden="true"
              />
            );
          })}
        </g>
        <g aria-label="Places">
          {pins.map((pin) => {
            const { x, y } = project(pin.lat, pin.lng);
            const go = () => navigateTo(pin.link);
            return (
              <g
                key={pin.id}
                role="link"
                tabIndex={0}
                aria-label={pin.label}
                transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}
                className="group/pin cursor-pointer outline-none"
                onClick={go}
                onKeyDown={(e) => {
                  if (e.key === "Enter") go();
                }}
              >
                <title>{pin.label}</title>
                <circle r={9} fill="transparent" />
                <circle
                  r={pin.emphasis ? 4.2 : 3}
                  className={cn(
                    "stroke-background stroke-1 transition-transform group-hover/pin:scale-150 group-focus-visible/pin:scale-150 motion-reduce:transition-none",
                    pin.emphasis ? "fill-vermilion-bright" : "fill-foreground",
                  )}
                />
              </g>
            );
          })}
        </g>
      </svg>
      {focus && focusId && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-md border border-border bg-popover/95 px-3 py-2 text-center shadow-lg backdrop-blur"
          style={{ left: `${(focus.cx / VB_W) * 100}%`, top: `${(focus.cy / VB_H) * 100}%` }}
          aria-hidden="true"
        >
          <p className="font-display text-base whitespace-nowrap">{stateName(focusId, locale)}</p>
          {describe?.(focusId) && (
            <p className="text-xs whitespace-nowrap text-muted-foreground">{describe(focusId)}</p>
          )}
        </div>
      )}
    </div>
  );
}

import { ChevronLeft, ChevronRight, Loader2, Pause, Play, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { commonsUrl } from "@/lib/photo";
import type { Panorama } from "@/content/virtual";
import { cn } from "@/lib/utils";

/** Degrees turned per arrow-key press or button click. */
const STEP_DEGREES = 30;
/** Degrees per second when the slow automatic turn is on. */
const AUTO_TURN_SPEED = 6;

/**
 * Viewer for a stitched 360° horizontal panorama. The image repeats along x, so dragging past
 * either edge continues round the circle. It turns left and right only: these are not full-sphere images.
 */
export function PanoramaViewer({ pano, className }: { pano: Panorama; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [angle, setAngle] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [auto, setAuto] = useState(false);
  const drag = useRef<{ x: number; angle: number } | null>(null);

  // Preload so we can show a loading and an error state.
  useEffect(() => {
    setStatus("loading");
    setAngle(0);
    const img = new Image();
    img.onload = () => setStatus("ready");
    img.onerror = () => setStatus("error");
    img.src = pano.src;
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [pano.src]);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setHeight(el.clientHeight));
    observer.observe(el);
    setHeight(el.clientHeight);
    return () => observer.disconnect();
  }, []);

  // Slow turn, only when the visitor asks for it, and never under reduced motion.
  useEffect(() => {
    if (!auto || status !== "ready") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
      return;
    }
    let frameId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      setAngle((a) => a + ((now - last) / 1000) * AUTO_TURN_SPEED);
      last = now;
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [auto, status]);

  const fullWidth = height * pano.ratio;
  const offset = fullWidth ? -((((angle % 360) + 360) % 360) / 360) * fullWidth : 0;
  const heading = Math.round(((angle % 360) + 360) % 360);

  const onPointerDown = (e: React.PointerEvent) => {
    if (status !== "ready") return;
    setAuto(false);
    drag.current = { x: e.clientX, angle };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !fullWidth) return;
    setAngle(drag.current.angle - ((e.clientX - drag.current.x) / fullWidth) * 360);
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <figure className={cn("overflow-hidden rounded-lg border border-border bg-card", className)}>
      <div
        ref={frame}
        role="img"
        aria-roledescription="360 degree panorama"
        aria-label={`${pano.title}, ${pano.place}. 360 degree view, now facing ${heading} degrees. Use the left and right arrow keys to turn.`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setAuto(false);
            setAngle((a) => a - STEP_DEGREES);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            setAuto(false);
            setAngle((a) => a + STEP_DEGREES);
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="pano-strip relative h-[clamp(260px,55vh,520px)] bg-muted select-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none focus-visible:ring-inset"
        style={
          status === "ready"
            ? { backgroundImage: `url("${pano.src}")`, backgroundPositionX: `${offset}px` }
            : undefined
        }
      >
        {status === "loading" && (
          <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Loading panorama…
            </span>
          </div>
        )}
        {status === "error" && (
          <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm">
            <div>
              <TriangleAlert className="mx-auto size-6 text-primary" aria-hidden="true" />
              <p className="mt-2">This panorama couldn't be loaded.</p>
              <a
                className="mt-1 inline-block text-primary underline"
                href={commonsUrl(pano.file)}
                target="_blank"
                rel="noreferrer"
              >
                Open it on Wikimedia Commons
              </a>
            </div>
          </div>
        )}
        {status === "ready" && (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-background/70 to-transparent" />
            <div
              className="absolute bottom-3 left-3 flex items-center gap-2"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <Button
                size="icon"
                variant="secondary"
                aria-label="Turn left"
                onClick={() => {
                  setAuto(false);
                  setAngle((a) => a - STEP_DEGREES);
                }}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                aria-label="Turn right"
                onClick={() => {
                  setAuto(false);
                  setAngle((a) => a + STEP_DEGREES);
                }}
              >
                <ChevronRight className="size-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                aria-pressed={auto}
                onClick={() => setAuto((v) => !v)}
                className="motion-reduce:hidden"
              >
                {auto ? <Pause className="size-4" /> : <Play className="size-4" />}
                {auto ? "Stop turning" : "Slow turn"}
              </Button>
            </div>
            <Compass heading={heading} />
          </>
        )}
      </div>
      <figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 p-5">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.22em] text-primary uppercase">
            {pano.place}
          </p>
          <p className="mt-1 font-display text-2xl">{pano.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pano.text}</p>
        </div>
        <a
          href={commonsUrl(pano.file)}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-muted-foreground hover:text-primary"
        >
          Panorama: {pano.credit} · {pano.license} · Wikimedia Commons
        </a>
      </figcaption>
    </figure>
  );
}

function Compass({ heading }: { heading: number }) {
  return (
    <div
      className="pointer-events-none absolute top-3 right-3 grid size-12 place-items-center rounded-full bg-background/70 backdrop-blur"
      aria-hidden="true"
    >
      <svg viewBox="-20 -20 40 40" className="size-10">
        <circle r="17" fill="none" stroke="currentColor" strokeOpacity="0.3" />
        <g transform={`rotate(${heading})`}>
          <path d="M0,-15 L4,0 L0,3 L-4,0 Z" fill="var(--color-primary)" />
        </g>
      </svg>
    </div>
  );
}

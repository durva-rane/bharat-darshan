import { useRef, type PointerEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const MAX_TILT_X = 9;
const MAX_TILT_Y = 12;

/** A card that leans in 3D toward the mouse pointer. */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-py * MAX_TILT_X).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * MAX_TILT_Y).toFixed(2)}deg`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="[perspective:1100px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={ref} className={cn("tilt-card", className)}>
        {children}
      </div>
    </div>
  );
}

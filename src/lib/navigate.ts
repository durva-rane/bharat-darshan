import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

import type { LinkTarget } from "./catalog";

/** Navigate to a target computed at runtime (see AppLink for why this is untyped). */
export function useNavigateTo() {
  const navigate = useNavigate();
  return useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (link: LinkTarget) => navigate(link as any),
    [navigate],
  );
}

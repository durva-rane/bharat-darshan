import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

import type { LinkTarget } from "@/lib/catalog";

type Props = Omit<ComponentProps<"a">, "href"> & { link: LinkTarget };

/**
 * Link to a target computed at runtime (from the catalog or content files). TanStack's Link is
 * typed against literal route paths, so this is the one place a dynamic target is passed through.
 */
export function AppLink({ link, ...rest }: Props) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const LinkAny = Link as any;
  return <LinkAny to={link.to} params={link.params} search={link.search} {...rest} />;
}

import { notFound } from "next/navigation";

/** Unmatched URLs under a locale render the localized [locale]/not-found.tsx instead of Next's default 404. */
export default function CatchAllPage() {
  notFound();
}

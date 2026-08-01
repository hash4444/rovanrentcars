import { permanentRedirect } from "next/navigation";

/** Preserves a legacy discovery URL while consolidating all ranking signals on the live vehicle page. */
export default function LegacyRangeRoverPage() {
  permanentRedirect("/fleet/range-rover-vogue-2025");
}

import type { MetadataRoute } from "next";
import { IS_LIVE_SITE } from "@/lib/deployment";

/**
 * Meta tags are advisory and some crawlers ignore them, so the same rule is
 * restated here: everything but the real domain is closed to indexing.
 */
export default function robots(): MetadataRoute.Robots {
  return IS_LIVE_SITE
    ? { rules: { userAgent: "*", allow: "/" } }
    : { rules: { userAgent: "*", disallow: "/" } };
}

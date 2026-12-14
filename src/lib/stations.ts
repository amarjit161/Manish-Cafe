import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

/**
 * Cached list of active gaming stations for the public /gaming page.
 *
 * Stations rarely change, so the query result is kept in Next's data cache
 * for 5 minutes instead of hitting the database on every page view.
 * Bookings are NOT cached: the booking widget still fetches them live from
 * /api/bookings.
 *
 * On-demand refresh: there is no admin screen that edits stations yet. When
 * one is added, call `updateTag(STATIONS_CACHE_TAG)` in its Server Action
 * (or `revalidateTag(STATIONS_CACHE_TAG, { expire: 0 })` in a route handler)
 * so the page updates immediately instead of within 5 minutes.
 *
 * (Next 16 recommends `use cache`, but that requires enabling
 * `cacheComponents` app-wide, which conflicts with the `force-dynamic` routes
 * this app uses. `unstable_cache` caches just this one query.)
 */
export const STATIONS_CACHE_TAG = "stations";
export const STATIONS_REVALIDATE_SECONDS = 300;

const readActiveStations = unstable_cache(
  // Same query the page ran before, unchanged.
  () =>
    prisma.station.findMany({
      where: { isActive: true },
      orderBy: [{ type: "asc" }, { name: "asc" }],
    }),
  ["active-stations"],
  { revalidate: STATIONS_REVALIDATE_SECONDS, tags: [STATIONS_CACHE_TAG] },
);

export async function getActiveStations() {
  const stations = await readActiveStations();
  // The data cache stores JSON, so Dates come back as strings on a cache hit.
  // Restore them so callers get exactly the shape Prisma returns.
  return stations.map((s) => ({ ...s, createdAt: new Date(s.createdAt) }));
}

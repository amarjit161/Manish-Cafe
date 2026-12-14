import { GamingPageContent } from "@/components/gaming/gaming-page-content";
import { getActiveStations } from "@/lib/stations";

export const dynamic = "force-dynamic";

export default function GamingPage() {
  // Not awaited: the page shell (hero, headings, rules, FAQ) is sent right
  // away and the station-dependent parts stream in through <Suspense>.
  // Stations come from a 5-minute cache; bookings stay live (/api/bookings).
  return <GamingPageContent stations={getActiveStations()} />;
}

import { prisma } from "@/lib/prisma";
import { GamingPageContent } from "@/components/gaming/gaming-page-content";

export const dynamic = "force-dynamic";

export default async function GamingPage() {
  const stations = await prisma.station.findMany({
    where: { isActive: true },
    orderBy: [{ type: "asc" }, { name: "asc" }],
  });

  return <GamingPageContent stations={stations} />;
}

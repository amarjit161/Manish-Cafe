"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * PLACEHOLDER: replace with the published Spline scene URL
 * (Spline → Export → Code → React, the ".splinecode" URL).
 * While it contains "REPLACE_ME", the static hero image is shown instead.
 */
export const SPLINE_SCENE_URL = "https://prod.spline.design/REPLACE_ME/scene.splinecode";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

/** True on small screens. Server render assumes mobile so Spline never loads before hydration. */
function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => true,
  );
}

function StaticHero() {
  return (
    <Image
      src="/hero-controller.webp"
      alt="A glowing game controller and keyboard inside a lime orbit ring"
      fill
      // LCP image: fetch it first (Next 16 deprecates `priority`; docs recommend this pair)
      loading="eager"
      fetchPriority="high"
      sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 697px"
      className="object-cover"
    />
  );
}

// Lazy-loaded, client-only: the Spline runtime is never part of the server
// bundle or the first page load.
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => <StaticHero />,
});

export function SplineHero() {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const usePlaceholder = SPLINE_SCENE_URL.includes("REPLACE_ME");

  if (isMobile || reducedMotion || usePlaceholder) {
    return <StaticHero />;
  }

  return <Spline scene={SPLINE_SCENE_URL} className="absolute inset-0" />;
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/brand";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";

const LINKS = [
  { href: "/gaming", label: "Gaming" },
  { href: "/seva", label: "Seva" },
  { href: "/courses", label: "Courses" },
  { href: "/support", label: "Contact" },
] as const;

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset on route change
    setOpen(false);
  }, [pathname]);

  return (
    <header className="dark-chrome font-body sticky top-3 md:top-[26px] z-50 mx-5 md:mx-10 xl:mx-auto xl:w-[min(1280px,calc(100%-160px))] mt-3 md:mt-[26px]">
      <div className="flex h-14 md:h-[65px] items-center justify-between rounded-[40px] border border-line bg-panel/85 pl-3 pr-2 md:pl-3 md:pr-3 backdrop-blur-[10px]">
        <BrandMark />

        <nav aria-label="Main" className="hidden md:flex items-center gap-1 lg:gap-2">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "rounded-full px-3 lg:px-4 py-2 text-base font-medium transition-colors",
                  active ? "text-lime" : "text-fg-2 hover:text-fg",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          <Link href="/customer/login" className="text-base font-bold text-fg hover:text-lime transition-colors">
            Login
          </Link>
          <LinkButton href="/gaming" arrow>
            Book a Seat
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden flex size-11 items-center justify-center rounded-full border border-line-strong bg-panel-2 text-fg"
        >
          {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="md:hidden mt-2 rounded-card border border-line bg-panel/95 p-3 backdrop-blur-[10px] shadow-2xl"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cx(
                  "flex min-h-12 items-center rounded-xl px-4 text-lg font-medium",
                  pathname === link.href ? "text-lime" : "text-fg hover:bg-panel-2",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/customer/login" className="flex min-h-12 items-center rounded-xl px-4 text-lg font-bold text-fg hover:bg-panel-2">
              Login
            </Link>
          </nav>
          <LinkButton href="/gaming" arrow block size="lg" className="mt-2">
            Book a Seat
          </LinkButton>
        </div>
      ) : null}
    </header>
  );
}

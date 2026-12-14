import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_NAME } from "@/lib/site-data";
import { SOCIAL_LINKS, whatsappLink } from "@/config/contact";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/brand-icons";

const LINKS = [
  { href: "/gaming", label: "Gaming" },
  { href: "/seva", label: "Seva" },
  { href: "/courses", label: "Courses" },
  { href: "/support", label: "Contact" },
] as const;

export function SiteFooter() {
  const socials = [
    { href: SOCIAL_LINKS.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: SOCIAL_LINKS.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
  ].filter((s) => s.href);

  return (
    <footer className="dark-chrome font-body mt-auto w-full border-t border-line bg-ink-footer">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-20 pt-6 md:pt-6 pb-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              {LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="text-base font-bold text-fg hover:text-lime transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="hidden md:block font-mono text-xs text-fg-2">
              © {new Date().getFullYear()} {SITE_NAME}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
            <div className="flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 md:size-9 items-center justify-center rounded-full border border-line bg-panel-2 text-fg hover:border-lime hover:text-lime transition-colors"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
            <Link
              href="/admin/login"
              className="inline-flex min-h-11 md:min-h-0 items-center gap-3 font-mono text-xs text-fg-2 hover:text-lime transition-colors"
            >
              Admin Login <ArrowUpRight aria-hidden className="size-3.5" />
            </Link>
          </div>
          <p className="md:hidden font-mono text-xs text-fg-2">
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>

        <div className="mt-6 border-t border-line pt-6">
          <p
            aria-hidden
            className="select-none whitespace-nowrap font-display font-bold leading-[0.85] tracking-[-0.02em] text-panel-2 text-[clamp(2.6rem,10.6vw,9.6rem)]"
          >
            MANISH CAFE
          </p>
          <p className="mt-6 font-mono text-xs text-fg-2">GAMING&nbsp;&nbsp;/&nbsp;&nbsp;SEVA&nbsp;&nbsp;/&nbsp;&nbsp;SKILLS</p>
        </div>
      </div>
    </footer>
  );
}

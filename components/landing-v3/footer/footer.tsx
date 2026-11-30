import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandLink } from "../shared/brand-link";
import { FOOTER_COPY } from "./footer-copy";
import { FooterWordmark } from "./footer-wordmark";

export function Footer() {
  return (
    <footer id="footer" className="bg-(--surface-2)">
      <div className="mx-auto w-full max-w-(--content-width) px-(--gutter) pb-6 min-[900px]:pb-8">
        <div className="grid items-start gap-7 border-t border-(--line) py-8 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:items-center min-[900px]:py-10">
          <div className="min-w-0">
            <BrandLink />
            <p className="mt-3.5 max-w-[32ch] text-sm leading-[1.75] text-pretty text-(--muted)">
              {FOOTER_COPY.description}
            </p>
          </div>
          <nav aria-label={FOOTER_COPY.navigation}>
            <ul className="flex flex-wrap gap-6 min-[900px]:gap-10">
              {FOOTER_COPY.links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className="group inline-flex min-h-(--control-size) items-center gap-3 rounded-sm bg-(--surface-2) text-sm/normal hover:text-(--accent-text) hover:underline hover:underline-offset-4"
                  >
                    {label}
                    <ArrowUpRight size={15} aria-hidden="true" className="text-(--muted) group-hover:text-(--accent-text)" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <FooterWordmark />
      </div>
    </footer>
  );
}

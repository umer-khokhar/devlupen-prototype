import Image from "next/image";
import Link from "next/link";
import { LANDING_COPY } from "./landing-copy";

export function BrandLink() {
  return (
    <Link href="/" className="inline-flex w-fit items-center gap-2.5 rounded-(--radius-small)">
      <Image
        src="/Orange%20Wolf%20Profile%20Icon.png"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        className="size-9 shrink-0 rounded-[28%]"
      />
      <span className="text-xl font-semibold tracking-tight [font-family:var(--heading-font)]">
        {LANDING_COPY.brand}
      </span>
    </Link>
  );
}

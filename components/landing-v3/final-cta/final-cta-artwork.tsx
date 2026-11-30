import Image from "next/image";
import { FINAL_CTA_ARTWORK } from "./final-cta-copy";

export function FinalCtaArtwork() {
  return (
    <div className="pointer-events-none relative aspect-square w-60 justify-self-center select-none min-[900px]:w-100 min-[900px]:justify-self-end" aria-hidden="true">
      <span className="absolute inset-[8%] rounded-full border border-(--line) after:absolute after:inset-[12%] after:rounded-full after:border after:border-(--line)" />
      <Image {...FINAL_CTA_ARTWORK} alt="" loading="lazy" className="relative block size-full scale-[0.92] -rotate-15 object-contain" />
    </div>
  );
}
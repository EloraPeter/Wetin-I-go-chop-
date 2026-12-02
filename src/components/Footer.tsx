// src/components/Footer.tsx
import Image from "next/image";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-charcoal/8 bg-cream px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center">
        <Image src="/brand/wetin-i-go-chop-logo.webp" alt="Wetin I Go Chop?" width={1536} height={1024} className="h-[72px] w-[108px] object-contain" />
        <p className="max-w-md text-xs leading-relaxed text-charcoal/40">
          Costs shown are estimates for a single homemade serving, not live market
          prices. Built for hungry, indecisive people. 🇳🇬
        </p>
      </div>
    </footer>
  );
}

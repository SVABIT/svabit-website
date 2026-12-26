import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <Image
        src="/brand/svabit-logo.png"
        alt="SVABIT"
        width={32}
        height={32}
        className="h-8 w-8 object-contain"
        priority
      />
      <span className="font-display text-lg font-bold tracking-[0.14em] text-foreground">
        SVABIT
      </span>
    </span>
  );
}

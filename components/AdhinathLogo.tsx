import React from "react";
import Image from "next/image";

interface AdhinathLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function AdhinathLogo({
  className = "",
  size = "md",
}: AdhinathLogoProps) {
  const heightClass =
    size === "sm"
      ? "h-10 sm:h-11"
      : size === "lg"
        ? "h-14 sm:h-16"
        : "h-11 sm:h-13";

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/aaditri-logo.png"
        alt="Aaditri Villa Inn – Varkala"
        width={1774}
        height={887}
        priority
        className={`${heightClass} w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]`}
      />
    </div>
  );
}

export const BrandLogo = AdhinathLogo;

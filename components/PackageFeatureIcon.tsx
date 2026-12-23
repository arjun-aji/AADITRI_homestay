import React from "react";
import {
  Camera,
  CarFront,
  Coffee,
  Compass,
  Leaf,
  Palmtree,
  Sparkles,
  Sun,
  Utensils,
  Waves,
} from "lucide-react";
import type { PackageIconKey } from "@/lib/data";

export function PackageFeatureIcon({
  icon,
  className = "w-5 h-5 text-brand-brown",
}: {
  icon: PackageIconKey | string;
  className?: string;
}) {
  switch (icon) {
    case "waves":
      return <Waves className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "palmtree":
      return <Palmtree className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "utensils":
      return <Utensils className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "camera":
      return <Camera className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "sun":
      return <Sun className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "car":
      return <CarFront className={className} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Sparkles className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

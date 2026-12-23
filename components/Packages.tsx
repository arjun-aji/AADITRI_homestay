import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { PACKAGES, PackageItem, TourPackage } from "@/lib/data";
import { MotionReveal } from "./MotionReveal";

export function Packages({
  packages = PACKAGES,
  packageItems = [],
}: {
  packages?: TourPackage[];
  packageItems?: PackageItem[];
} = {}) {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="bg-brand-cream scroll-mt-20 py-12 sm:py-14 lg:py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze">
                EXPLORE VARKALA
              </p>
              <h2
                id="packages-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[38px] font-medium text-brand-text leading-tight mt-1.5"
              >
                Tour Packages &amp; Experiences
              </h2>
            </div>

            <Link
              href="/packages"
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-brand-brown/35 hover:bg-brand-brown hover:text-white hover:border-brand-brown text-brand-text text-xs sm:text-sm font-medium px-5 py-2 transition-all duration-200"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </MotionReveal>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${
            packages.length >= 5
              ? "lg:grid-cols-3 xl:grid-cols-5"
              : "lg:grid-cols-4"
          }`}
        >
          {packages.map((pkg, idx) => {
            const innerCount = packageItems.filter(
              (item) => item.categoryId === pkg.id
            ).length;

            return (
              <MotionReveal key={pkg.id} delay={idx * 0.06}>
                <Link
                  href={`/packages/${pkg.id}`}
                  aria-label={`Explore ${pkg.title}`}
                  className="group bg-white rounded-[20px] border border-brand-border shadow-soft overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={pkg.image.src}
                      alt={pkg.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {innerCount > 0 && (
                      <span className="absolute top-3 left-3 rounded-full bg-brand-dark/85 backdrop-blur-xs text-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wide">
                        {innerCount}{" "}
                        {innerCount === 1 ? "Package" : "Packages"}
                      </span>
                    )}
                  </div>

                  <div className="p-4 xl:p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-serif text-[20px] xl:text-[22px] font-medium text-brand-text leading-snug group-hover:text-brand-bronze transition-colors">
                        {pkg.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-brand-muted">
                        <MapPin
                          className="w-3.5 h-3.5 text-brand-bronze shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pkg.subtitle}</span>
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-beige px-2.5 py-1 text-[11px] font-medium text-brand-text whitespace-nowrap">
                        <Calendar
                          className="w-3 h-3 text-brand-bronze shrink-0"
                          aria-hidden="true"
                        />
                        <span>{pkg.duration}</span>
                      </span>

                      <span className="w-8 h-8 rounded-full border border-brand-brown/30 text-brand-text group-hover:bg-brand-bronze group-hover:border-brand-bronze group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Home,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { getCmsData } from "@/lib/cms";
import { resolvePackageMediaAndDetails } from "@/lib/data";
import { HomestayModalsProvider } from "@/components/HomestayModalsContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PackageEnquireButton } from "@/components/PackageEnquireButton";
import { PackageFeatureIcon } from "@/components/PackageFeatureIcon";
import { BackButton } from "@/components/BackButton";
import {
  PackageAboutSlider,
  PackageGalleryCarousel,
} from "@/components/PackageGallerySection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string; slug: string }>;
}): Promise<Metadata> {
  const { categoryId, slug } = await params;
  const { packageItems } = await getCmsData();
  const item = packageItems.find(
    (p) => p.categoryId === categoryId && p.slug === slug
  );
  if (!item) {
    return { title: "Package Details" };
  }
  return {
    title: item.title,
    description: item.shortDescription || item.overview,
    openGraph: {
      title: `${item.title} | Aaditri Villa Inn – Varkala`,
      description: item.shortDescription,
      images: [{ url: item.image.src, alt: item.image.alt }],
    },
  };
}

export default async function IndividualPackagePage({
  params,
}: {
  params: Promise<{ categoryId: string; slug: string }>;
}) {
  const { categoryId, slug } = await params;
  const { settings, rooms, packages, packageItems } = await getCmsData();

  const category = packages.find((p) => p.id === categoryId);
  const pkg = packageItems.find(
    (p) => p.categoryId === categoryId && p.slug === slug
  );

  if (!category || !pkg) {
    notFound();
  }

  const { gallery, features, whyChoose, aboutHeading } =
    resolvePackageMediaAndDetails(pkg);

  // Explore more packages: prefer same category first, then others, up to 4 cards
  const exploreMore = [
    ...packageItems.filter((p) => p.categoryId === categoryId && p.id !== pkg.id),
    ...packageItems.filter((p) => p.categoryId !== categoryId && p.id !== pkg.id),
  ].slice(0, 4);

  const waDirect = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    `Hello Aaditri Villa Inn – Varkala, I would like details and availability for "${pkg.title}" (${pkg.duration} • ${pkg.priceFormatted} ${pkg.priceUnit}).`
  )}`;

  return (
    <HomestayModalsProvider
      rooms={rooms}
      whatsappNumber={settings.whatsappNumber}
      shortName={settings.shortName}
    >
      <Header mainSiteUrl={settings.mainSiteUrl} basePath="/" />
      <main className="bg-brand-cream min-h-screen">
        {/* 1. Hero Banner */}
        <section className="relative min-h-[46vh] sm:min-h-[52vh] flex items-end bg-brand-dark text-white pt-28 pb-12 overflow-hidden">
          <Image
            src={pkg.image.src}
            alt={pkg.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1f140d]/92 via-[#2e1e15]/68 to-[#1f140d]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1f140d]/70 via-transparent to-[#1f140d]/35"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <BackButton
                fallbackHref={`/packages/${category.id}`}
                label="Back"
                variant="hero"
              />
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs text-[#e3d2c0]"
              >
                <Link
                  href="/"
                  aria-label="Home"
                  className="inline-flex items-center hover:text-white transition"
                >
                  <Home className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                <Link href="/packages" className="hover:text-white transition">
                  Packages
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                <Link
                  href={`/packages/${category.id}`}
                  className="hover:text-white transition"
                >
                  {category.title}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                <span className="text-white font-medium">{pkg.title}</span>
              </nav>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium max-w-3xl leading-[1.08]">
              {pkg.title}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#efe5d9] max-w-xl leading-relaxed">
              {pkg.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#efe5d9]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#e6c7a8]" aria-hidden="true" />
                <span>{pkg.duration}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#e6c7a8]" aria-hidden="true" />
                <span>{pkg.location}</span>
              </span>
              <span className="inline-flex items-center rounded-full bg-brand-bronze/90 px-3 py-0.5 text-xs font-semibold text-white">
                {pkg.priceFormatted}
                {pkg.price > 0 ? ` / ${pkg.priceUnit}` : ""}
              </span>
            </div>
          </div>
        </section>

        {/* 2. About This Package + Photo Slider + Feature Icons Strip */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-start">
              {/* Left: Photo Slider + Thumbnails + 5-column beige feature strip */}
              <div className="lg:col-span-6 space-y-5">
                <PackageAboutSlider images={gallery} />

                {/* Beige 5-icon feature bar */}
                <div className="rounded-[18px] bg-brand-beige/75 border border-brand-border/80 px-2 py-4 grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-brand-border/80">
                  {features.slice(0, 5).map((feat, idx) => (
                    <div
                      key={`${feat.label}-${idx}`}
                      className="px-2 py-2 flex flex-col items-center text-center gap-2"
                    >
                      <PackageFeatureIcon
                        icon={feat.icon}
                        className="w-5 h-5 text-brand-brown"
                      />
                      <span className="text-[11px] font-medium text-brand-text leading-snug">
                        {feat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: About copy */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze whitespace-nowrap">
                    ABOUT THIS PACKAGE
                  </p>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 max-w-[140px] bg-brand-border"
                  />
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-text leading-tight mt-2.5">
                  {aboutHeading}
                </h2>

                <p className="mt-3.5 text-sm sm:text-[15.5px] text-brand-muted leading-relaxed">
                  {pkg.overview || pkg.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Package Includes + Itinerary Timeline */}
        <section className="py-10 sm:py-14 border-t border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0">
              {/* Left: Package Includes */}
              <div className="lg:col-span-4 lg:pr-8">
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze mb-5">
                  PACKAGE INCLUDES
                </p>
                <ul className="space-y-4">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-3 text-sm text-brand-text"
                    >
                      <span className="w-6 h-6 rounded-full bg-brand-brown text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span className="leading-snug">{inc}</span>
                    </li>
                  ))}
                </ul>

                {pkg.exclusions.length > 0 && (
                  <div className="mt-7 pt-5 border-t border-brand-border/70">
                    <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-brand-muted mb-2.5">
                      Not Included
                    </p>
                    <ul className="space-y-1.5 text-xs text-brand-muted">
                      {pkg.exclusions.map((exc) => (
                        <li key={exc}>• {exc}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right: Itinerary */}
              <div className="lg:col-span-8 lg:border-l lg:border-brand-border lg:pl-10">
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze mb-6">
                  ITINERARY
                </p>

                <div className="relative space-y-7">
                  {pkg.itinerary.map((stop, idx) => (
                    <div
                      key={`${stop.title}-${idx}`}
                      className="relative flex items-start gap-4 sm:gap-5"
                    >
                      {/* Vertical connector line */}
                      {idx < pkg.itinerary.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-9 -bottom-7 w-px bg-brand-bronze/35"
                        />
                      )}

                      <span className="relative z-10 w-8 h-8 rounded-full border border-brand-bronze/40 bg-brand-cream text-brand-brown flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                      </span>

                      <div className="flex-1 flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4">
                        <span className="self-start rounded-full bg-brand-beige border border-brand-border px-3 py-1 text-[11px] font-semibold text-brand-brown whitespace-nowrap shrink-0">
                          {stop.timeOrDay}
                        </span>
                        <div>
                          <h3 className="font-serif text-xl sm:text-[22px] font-medium text-brand-text leading-snug">
                            {stop.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-brand-muted leading-relaxed">
                            {stop.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Trip Highlights / Why Choose This Package Banner */}
        <section className="py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[22px] bg-brand-beige/80 border border-brand-border px-6 py-7 sm:px-9 sm:py-8 overflow-hidden">
              {/* Subtle palm leaf shadow */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 200"
                fill="none"
                className="pointer-events-none select-none absolute -left-6 -bottom-4 w-48 text-brand-brown opacity-[0.07]"
              >
                <path
                  d="M10 190C55 150 95 110 135 60M10 190C75 180 125 165 175 130M10 190C40 135 55 85 58 20M10 190C95 140 145 95 190 35"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4">
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-bronze">
                    TRIP HIGHLIGHTS
                  </p>
                  <h2 className="font-serif text-3xl sm:text-[34px] font-medium text-brand-text leading-tight mt-1.5">
                    Why Choose
                    <span className="block">This Package?</span>
                  </h2>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-brand-border">
                  {whyChoose.slice(0, 3).map((item, idx) => (
                    <div
                      key={`${item.title}-${idx}`}
                      className="py-4 sm:py-2 sm:px-5 flex flex-col items-center text-center gap-2.5"
                    >
                      <PackageFeatureIcon
                        icon={item.icon}
                        className="w-7 h-7 text-brand-brown"
                      />
                      <p className="font-serif text-lg sm:text-xl font-medium text-brand-text leading-snug">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Gallery Carousel */}
        <section className="py-10 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PackageGalleryCarousel images={gallery} />
          </div>
        </section>

        {/* 6. Plan This Trip Dark Brown CTA Banner */}
        <section className="py-4 sm:py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[24px] bg-brand-dark text-white px-6 py-7 sm:px-10 sm:py-8 shadow-card overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-14 h-14 rounded-full border border-white/25 bg-white/5 flex items-center justify-center shrink-0">
                  <MessageCircle
                    className="w-7 h-7 text-[#e6c7a8]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#e6c7a8]">
                    PLAN THIS TRIP
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-medium leading-tight mt-0.5">
                    Enquire or Book This Package
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#ddd0c2]">
                    Get complete details, availability and a customized plan for
                    your trip.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <PackageEnquireButton
                  packageTitle={pkg.title}
                  duration={pkg.duration}
                  priceFormatted={pkg.priceFormatted}
                  label="Book This Package"
                />
                <a
                  href={waDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-cream hover:bg-white text-brand-dark text-xs sm:text-sm font-semibold px-5 py-3 shadow-sm transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#1f7a4c]" aria-hidden="true" />
                  <span>Contact on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Explore More Packages */}
        {exploreMore.length > 0 && (
          <section className="py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze mb-6">
                EXPLORE MORE PACKAGES
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {exploreMore.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/packages/${rel.categoryId}/${rel.slug}`}
                    className="group bg-white rounded-[20px] border border-brand-border shadow-soft overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={rel.image.src}
                        alt={rel.image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-4 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-xl font-medium text-brand-text truncate group-hover:text-brand-bronze transition-colors">
                          {rel.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-xs text-brand-muted truncate">
                          <MapPin
                            className="w-3.5 h-3.5 text-brand-bronze shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{rel.subtitle}</span>
                        </p>
                      </div>

                      <span className="w-8 h-8 rounded-full border border-brand-brown/30 text-brand-text group-hover:bg-brand-bronze group-hover:border-brand-bronze group-hover:text-white flex items-center justify-center shrink-0 transition">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer settings={settings} basePath="/" />
      <WhatsAppButton whatsappNumber={settings.whatsappNumber} />
    </HomestayModalsProvider>
  );
}

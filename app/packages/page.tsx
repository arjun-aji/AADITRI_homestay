import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronRight, MapPin } from "lucide-react";
import { getCmsData } from "@/lib/cms";
import { HomestayModalsProvider } from "@/components/HomestayModalsContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PackageEnquireButton } from "@/components/PackageEnquireButton";
import { BackButton } from "@/components/BackButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tour Packages & Experiences in Varkala",
  description:
    "Explore curated Varkala stay packages, backwater day trips, temple sightseeing circuits, and coastal adventure tours at Aaditri Villa Inn.",
};

export default async function AllPackagesPage() {
  const { settings, rooms, packages, packageItems } = await getCmsData();

  return (
    <HomestayModalsProvider
      rooms={rooms}
      whatsappNumber={settings.whatsappNumber}
      shortName={settings.shortName}
    >
      <Header mainSiteUrl={settings.mainSiteUrl} basePath="/" />
      <main className="bg-brand-cream min-h-screen">
        {/* Hero */}
        <section className="relative bg-brand-dark text-white pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#231710] via-brand-dark to-brand-brown/80"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <BackButton fallbackHref="/" label="Back" variant="hero" />
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-xs text-[#d8c3ae]"
              >
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-white font-medium">Tour Packages</span>
              </nav>
            </div>

            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#e6c7a8]">
              EXPLORE VARKALA &amp; KERALA
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium mt-2">
              Tour Packages &amp; Experiences
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#e6dbd0] max-w-2xl leading-relaxed">
              Browse our curated package categories and pick an individual
              itinerary tailored for beaches, backwaters, temples, or coastal
              adventure.
            </p>
          </div>
        </section>

        {/* Sub-group quick selector */}
        <section className="py-10 sm:py-12 border-b border-brand-border bg-brand-beige/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-brand-text mb-6">
              Browse by Sub-Group
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {packages.map((cat) => {
                const count = packageItems.filter(
                  (item) => item.categoryId === cat.id
                ).length;

                return (
                  <Link
                    key={cat.id}
                    href={`/packages/${cat.id}`}
                    className="group bg-white rounded-[20px] border border-brand-border shadow-soft overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={cat.image.src}
                        alt={cat.image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-brand-dark/85 text-white px-2.5 py-1 text-[10px] font-semibold">
                        {count} {count === 1 ? "Package" : "Packages"}
                      </span>
                    </div>
                    <div className="p-4 flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-xl font-medium text-brand-text">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-brand-muted mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full border border-brand-brown/30 group-hover:bg-brand-bronze group-hover:border-brand-bronze group-hover:text-white flex items-center justify-center shrink-0 transition">
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* All individual packages grouped */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {packages.map((cat) => {
              const items = packageItems.filter(
                (item) => item.categoryId === cat.id
              );
              if (items.length === 0) return null;

              return (
                <div key={cat.id}>
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-bronze">
                        {cat.subtitle}
                      </p>
                      <h2 className="font-serif text-3xl font-medium text-brand-text mt-1">
                        {cat.title}
                      </h2>
                    </div>
                    <Link
                      href={`/packages/${cat.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-brown hover:text-brand-bronze transition"
                    >
                      <span>View {cat.title} Page</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="group bg-white rounded-[22px] border border-brand-border shadow-soft overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                      >
                        <Link
                          href={`/packages/${cat.id}/${item.slug}`}
                          className="relative aspect-[16/10] overflow-hidden block"
                        >
                          <Image
                            src={item.image.src}
                            alt={item.image.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-3 left-3 rounded-full bg-brand-dark/90 text-white px-3 py-1 text-xs font-medium">
                            {item.priceFormatted}
                            {item.price > 0 && (
                              <span className="text-[10px] text-[#e6c7a8]">
                                {" "}
                                / {item.priceUnit}
                              </span>
                            )}
                          </span>
                        </Link>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 text-[11px] font-medium text-brand-muted">
                              <span className="inline-flex items-center gap-1 text-brand-brown font-semibold">
                                <Calendar className="w-3 h-3 text-brand-bronze" />
                                {item.duration}
                              </span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 text-brand-bronze shrink-0" />
                                {item.location}
                              </span>
                            </div>

                            <Link href={`/packages/${cat.id}/${item.slug}`}>
                              <h3 className="font-serif text-2xl font-medium text-brand-text mt-2 group-hover:text-brand-bronze transition-colors">
                                {item.title}
                              </h3>
                            </Link>

                            <p className="mt-2 text-xs sm:text-sm text-brand-muted line-clamp-2 leading-relaxed">
                              {item.shortDescription}
                            </p>
                          </div>

                          <div className="mt-5 pt-4 border-t border-brand-border flex items-center justify-between gap-2">
                            <Link
                              href={`/packages/${cat.id}/${item.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-xs font-medium px-4 py-2 transition"
                            >
                              <span>View Details</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <PackageEnquireButton
                              packageTitle={item.title}
                              duration={item.duration}
                              priceFormatted={item.priceFormatted}
                              label="Enquire"
                              variant="outline"
                              className="px-4 py-2 text-xs"
                            />
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer settings={settings} basePath="/" />
      <WhatsAppButton whatsappNumber={settings.whatsappNumber} />
    </HomestayModalsProvider>
  );
}

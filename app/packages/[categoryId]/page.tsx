import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Check, ChevronRight, MapPin } from "lucide-react";
import { getCmsData } from "@/lib/cms";
import { HomestayModalsProvider } from "@/components/HomestayModalsContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PackageEnquireButton } from "@/components/PackageEnquireButton";
import { BackButton } from "@/components/BackButton";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}): Promise<Metadata> {
  const { categoryId } = await params;
  const { packages } = await getCmsData();
  const category = packages.find((p) => p.id === categoryId);
  if (!category) {
    return { title: "Packages" };
  }
  return {
    title: `${category.title} – Tour Packages`,
    description:
      category.description ||
      `${category.title} (${category.subtitle}) offered by Aaditri Villa Inn – Varkala.`,
    openGraph: {
      title: `${category.title} | Aaditri Villa Inn – Varkala`,
      description: category.description || category.subtitle,
      images: [{ url: category.image.src, alt: category.image.alt }],
    },
  };
}

export default async function PackageCategoryPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const { settings, rooms, packages, packageItems } = await getCmsData();
  const category = packages.find((p) => p.id === categoryId);

  if (!category) {
    notFound();
  }

  const items = packageItems.filter((item) => item.categoryId === category.id);

  return (
    <HomestayModalsProvider
      rooms={rooms}
      whatsappNumber={settings.whatsappNumber}
      shortName={settings.shortName}
    >
      <Header mainSiteUrl={settings.mainSiteUrl} basePath="/" />
      <main className="bg-brand-cream min-h-screen">
        {/* Sub-group Hero */}
        <section className="relative min-h-[42vh] flex items-end bg-brand-dark text-white pt-28 pb-12 overflow-hidden">
          <Image
            src={category.image.src}
            alt={category.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1f140d]/95 via-[#2e1e15]/70 to-[#1f140d]/55"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <BackButton
                fallbackHref="/packages"
                label="Back"
                variant="hero"
              />
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs text-[#d8c3ae]"
              >
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <Link href="/packages" className="hover:text-white transition">
                  Packages
                </Link>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-white font-medium">{category.title}</span>
              </nav>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#e6c7a8]">
                {category.subtitle}
              </span>
              <span className="rounded-full bg-white/15 border border-white/25 px-3 py-0.5 text-[11px] font-medium">
                {category.duration}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium">
              {category.title}
            </h1>
            {category.description && (
              <p className="mt-3 text-sm sm:text-base text-[#efe5d9] max-w-2xl leading-relaxed">
                {category.description}
              </p>
            )}
          </div>
        </section>

        {/* Sub-group switcher */}
        <div className="bg-brand-beige/65 border-b border-brand-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {packages.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/packages/${cat.id}`}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    cat.id === category.id
                      ? "bg-brand-brown text-white shadow-xs"
                      : "bg-white border border-brand-border text-brand-text hover:bg-brand-beige"
                  }`}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
            <Link
              href="/packages"
              className="text-xs font-semibold text-brand-bronze hover:underline"
            >
              All Packages →
            </Link>
          </div>
        </div>

        {/* Individual Packages Grid */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-bronze">
                  CURATED ITINERARIES
                </p>
                <h2 className="font-serif text-3xl font-medium text-brand-text mt-1">
                  {items.length}{" "}
                  {items.length === 1 ? "Package" : "Packages"} in{" "}
                  {category.title}
                </h2>
              </div>
              <PackageEnquireButton
                packageTitle={category.title}
                duration={category.duration}
                label="Request Custom Package"
                variant="outline"
              />
            </div>

            {items.length === 0 ? (
              <div className="rounded-[24px] border border-brand-border bg-white p-10 text-center space-y-4">
                <p className="font-serif text-2xl text-brand-text">
                  Custom {category.title} Itineraries Available
                </p>
                <p className="text-sm text-brand-muted max-w-md mx-auto">
                  Contact our local desk for a tailored {category.title}{" "}
                  schedule based on your check-in dates.
                </p>
                <PackageEnquireButton
                  packageTitle={category.title}
                  duration={category.duration}
                  label="Enquire Now"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="group bg-white rounded-[22px] border border-brand-border shadow-soft overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                  >
                    <Link
                      href={`/packages/${category.id}/${item.slug}`}
                      className="relative aspect-[16/10] overflow-hidden block"
                    >
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-brand-dark/90 text-white px-3.5 py-1 text-xs font-semibold">
                        {item.priceFormatted}
                        {item.price > 0 && (
                          <span className="text-[10px] font-normal text-[#e6c7a8]">
                            {" "}
                            / {item.priceUnit}
                          </span>
                        )}
                      </span>
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-brand-muted">
                          <span className="inline-flex items-center gap-1 font-semibold text-brand-brown">
                            <Calendar className="w-3.5 h-3.5 text-brand-bronze" />
                            {item.duration}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-brand-bronze" />
                            {item.location}
                          </span>
                        </div>

                        <Link href={`/packages/${category.id}/${item.slug}`}>
                          <h3 className="font-serif text-2xl font-medium text-brand-text mt-2 group-hover:text-brand-bronze transition-colors">
                            {item.title}
                          </h3>
                        </Link>

                        <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                          {item.shortDescription}
                        </p>

                        {item.highlights.length > 0 && (
                          <ul className="mt-4 space-y-1.5">
                            {item.highlights.slice(0, 3).map((hl) => (
                              <li
                                key={hl}
                                className="flex items-start gap-2 text-xs text-brand-text"
                              >
                                <Check className="w-3.5 h-3.5 text-brand-bronze shrink-0 mt-0.5" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-6 pt-4 border-t border-brand-border flex items-center justify-between gap-2">
                        <Link
                          href={`/packages/${category.id}/${item.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-xs font-medium px-4 py-2.5 transition"
                        >
                          <span>View Package</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <PackageEnquireButton
                          packageTitle={item.title}
                          duration={item.duration}
                          priceFormatted={item.priceFormatted}
                          label="Book"
                          variant="outline"
                          className="px-4 py-2 text-xs"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer settings={settings} basePath="/" />
      <WhatsAppButton whatsappNumber={settings.whatsappNumber} />
    </HomestayModalsProvider>
  );
}

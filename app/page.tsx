import React from "react";
import { getCmsData } from "@/lib/cms";
import { HomestayModalsProvider } from "@/components/HomestayModalsContext";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { About } from "@/components/About";
import { RoomsCarousel } from "@/components/RoomsCarousel";
import { Packages } from "@/components/Packages";
import { Facilities } from "@/components/Facilities";
import { ExperienceBanner } from "@/components/ExperienceBanner";
import { PlanStayBar } from "@/components/PlanStayBar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { settings, rooms, packages, packageItems } = await getCmsData();

  return (
    <HomestayModalsProvider
      rooms={rooms}
      whatsappNumber={settings.whatsappNumber}
      shortName={settings.shortName}
    >
      <Header mainSiteUrl={settings.mainSiteUrl} />
      <main>
        <Hero slides={settings.heroSlides} />
        <Highlights />
        <About images={settings.aboutImages} />
        <RoomsCarousel rooms={rooms} />
        <Packages packages={packages} packageItems={packageItems} />
        <Facilities />
        <ExperienceBanner bannerImage={settings.bannerPool} />
        <PlanStayBar />
      </main>
      <Footer settings={settings} />
      <WhatsAppButton whatsappNumber={settings.whatsappNumber} />
    </HomestayModalsProvider>
  );
}

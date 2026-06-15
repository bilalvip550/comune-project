import {
  getSiteSettings,
  getLatestNews,
  getServices,
  getPresident,
  getLatestDocumentsByType,
} from "@/lib/db/queries";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { NewsSection } from "@/components/home/NewsSection";
import { StatsBand } from "@/components/home/StatsBand";
import { CouncilSection } from "@/components/home/CouncilSection";
import { DocumentsSection } from "@/components/home/DocumentsSection";
import { ContactSection } from "@/components/home/ContactSection";

export default async function HomePage() {
  const [settings, news, services, president, documents] = await Promise.all([
    getSiteSettings(),
    getLatestNews(8),
    getServices(),
    getPresident(),
    getLatestDocumentsByType(6),
  ]);

  return (
    <>
      <HeroSection settings={settings} />
      <ServicesGrid services={services} />
      <NewsSection news={news} />
      <StatsBand settings={settings} />
      <CouncilSection president={president} />
      <DocumentsSection documents={documents} />
      <ContactSection />
    </>
  );
}

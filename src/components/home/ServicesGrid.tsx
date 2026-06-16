"use client";

import Link from "next/link";
import type { Service } from "@/lib/db/types";
import { SERVICE_CATEGORIES } from "@/lib/constants";
import { useLanguage } from "@/components/LanguageContext";

interface ServicesGridProps {
  services: Service[];
}

const FALLBACK_SERVICES = [
  { icon: "📄", name: { ar: "الحالة المدنية", fr: "État Civil" }, description: { ar: "شهادات الميلاد والوفاة والزواج", fr: "Actes de naissance, décès et mariage" }, href: "/services?category=civil_status" },
  { icon: "🏗️", name: { ar: "رخص البناء", fr: "Permis de construire" }, description: { ar: "طلب و متابعة رخص البناء", fr: "Demande et suivi des permis" }, href: "/services?category=urbanism" },
  { icon: "💰", name: { ar: "الضرائب المحلية", fr: "Taxes locales" }, description: { ar: "دفع الضرائب والرسوم الجماعية", fr: "Paiement des taxes et redevances" }, href: "/services?category=finance" },
  { icon: "🤝", name: { ar: "الشؤون الاجتماعية", fr: "Affaires sociales" }, description: { ar: "الدعم الاجتماعي والمساعدات", fr: "Soutien social et aides" }, href: "/services?category=social" },
  { icon: "📝", name: { ar: "تقديم شكاية", fr: "Déposer une plainte" }, description: { ar: "سجّل شكايتك وتابع معالجتها", fr: "Enregistrez votre plainte et suivez le traitement" }, href: "/complaints/submit" },
  { icon: "📋", name: { ar: "طلب وثيقة", fr: "Demande de document" }, description: { ar: "تحميل الوثائق الرسمية", fr: "Téléchargement de documents officiels" }, href: "/documents" },
  { icon: "🔍", name: { ar: "متابعة شكاية", fr: "Suivi de plainte" }, description: { ar: "تتبع حالة شكايتك برقم المرجع", fr: "Suivez l'état de votre plainte" }, href: "/complaints/track" },
  { icon: "🌿", name: { ar: "البيئة", fr: "Environnement" }, description: { ar: "خدمات النظافة والبيئة", fr: "Services de propreté et environnement" }, href: "/services?category=environment" },
];

export function ServicesGrid({ services }: ServicesGridProps) {
  const { t, language } = useLanguage();

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container-main">
        <div className="mb-12 text-center">
          <h2 className="section-title mb-4">{t("home.services.title")}</h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            {t("home.services.desc")}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.length > 0
            ? services.slice(0, 8).map((service) => {
                const categoryData = SERVICE_CATEGORIES[service.category];
                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="group flex flex-col rounded-md border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-green-light hover:shadow-md"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-md bg-green-light text-2xl group-hover:bg-green group-hover:text-white transition-colors">
                        {service.icon ?? categoryData?.icon ?? "📌"}
                      </span>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                        {categoryData ? categoryData[language as keyof typeof categoryData] || categoryData.ar : ""}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-green-dark transition-colors group-hover:text-green">
                      {language === "fr" && service.name_fr ? service.name_fr : service.name_ar}
                    </h3>
                    <p className="mb-4 line-clamp-2 flex-grow text-sm text-gray-600">
                      {service.description_ar ?? ""}
                    </p>
                    <div className="mt-auto flex items-center gap-1 text-sm font-semibold text-gold transition-colors group-hover:text-green">
                      {t("btn.read_more")} <span className="text-lg">←</span>
                    </div>
                  </Link>
                );
              })
            : FALLBACK_SERVICES.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex flex-col rounded-md border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-green-light hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-light text-2xl group-hover:bg-green group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-green-dark transition-colors group-hover:text-green">
                    {language === "fr" ? service.name.fr : service.name.ar}
                  </h3>
                  <p className="mb-4 line-clamp-2 flex-grow text-sm text-gray-600">
                    {language === "fr" ? service.description.fr : service.description.ar}
                  </p>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { Service } from "@/lib/db/types";
import { SERVICE_CATEGORIES } from "@/lib/constants";

interface ServicesGridProps {
  services: Service[];
}

const FALLBACK_SERVICES = [
  { icon: "📄", name: "الحالة المدنية", description: "شهادات الميلاد والوفاة والزواج", href: "/services?category=civil_status" },
  { icon: "🏗️", name: "رخص البناء", description: "طلب و متابعة رخص البناء", href: "/services?category=urbanism" },
  { icon: "💰", name: "الضرائب المحلية", description: "دفع الضرائب والرسوم الجماعية", href: "/services?category=finance" },
  { icon: "🤝", name: "الشؤون الاجتماعية", description: "الدعم الاجتماعي والمساعدات", href: "/services?category=social" },
  { icon: "📝", name: "تقديم شكاية", description: "سجّل شكايتك وتابع معالجتها", href: "/complaints/submit" },
  { icon: "📋", name: "طلب وثيقة", description: "تحميل الوثائق الرسمية", href: "/documents" },
  { icon: "🔍", name: "متابعة شكاية", description: "تتبع حالة شكايتك برقم المرجع", href: "/complaints/track" },
  { icon: "🌿", name: "البيئة", description: "خدمات النظافة والبيئة", href: "/services?category=environment" },
];

export function ServicesGrid({ services }: ServicesGridProps) {
  const displayServices =
    services.length > 0
      ? services.slice(0, 8).map((s) => ({
          icon: s.icon ?? SERVICE_CATEGORIES[s.category]?.icon ?? "📌",
          name: s.name_ar,
          description: s.description_ar ?? "",
          href: `/services#${s.id}`,
        }))
      : FALLBACK_SERVICES;

  return (
    <section className="py-16">
      <div className="container-main">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="section-title">الخدمات الإلكترونية</h2>
          <Link href="/services" className="text-sm font-semibold text-green hover:underline">
            جميع الخدمات ←
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {displayServices.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="group card-sharp p-5 transition-all hover:border-green hover:shadow-md"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-green-light text-2xl transition-colors group-hover:bg-green">
                <span className="group-hover:grayscale-0">{service.icon}</span>
              </div>
              <h3 className="mb-1 text-sm font-bold text-gray-900">{service.name}</h3>
              <p className="text-xs leading-relaxed text-gray-500">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

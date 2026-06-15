import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/db/queries";
import { SERVICE_CATEGORIES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import type { ServiceCategory } from "@/lib/db/types";

export const metadata: Metadata = {
  title: "الخدمات الإلكترونية",
};

interface Props {
  searchParams: { category?: string };
}

export default async function ServicesPage({ searchParams }: Props) {
  const services = await getServices();
  const filterCategory = searchParams.category as ServiceCategory | undefined;

  const grouped = services.reduce(
    (acc, service) => {
      if (filterCategory && service.category !== filterCategory) return acc;
      if (!acc[service.category]) acc[service.category] = [];
      acc[service.category].push(service);
      return acc;
    },
    {} as Record<ServiceCategory, typeof services>
  );

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">الخدمات</span>
        </nav>
        <h1 className="section-title mb-8">الخدمات الإلكترونية</h1>

        {Object.keys(grouped).length === 0 ? (
          <p className="py-16 text-center text-gray-500">لا توجد خدمات متاحة</p>
        ) : (
          Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="mb-12">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-green-dark">
                <span>{SERVICE_CATEGORIES[category as ServiceCategory]?.icon}</span>
                {SERVICE_CATEGORIES[category as ServiceCategory]?.ar}
              </h2>
              <div className="space-y-4">
                {items.map((service) => (
                  <article key={service.id} id={service.id} className="card-sharp p-6">
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{service.icon ?? "📌"}</span>
                        <div>
                          <h3 className="font-bold text-gray-900">{service.name_ar}</h3>
                          {service.description_ar && (
                            <p className="text-sm text-gray-500">{service.description_ar}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {service.duration_days != null && (
                          <Badge variant="secondary">{service.duration_days} أيام</Badge>
                        )}
                        {service.is_online && (
                          <Badge className="bg-green text-white">متاح إلكترونياً</Badge>
                        )}
                      </div>
                    </div>
                    {service.requirements && service.requirements.length > 0 && (
                      <div className="mb-4">
                        <h4 className="mb-2 text-sm font-bold text-gray-700">المستندات المطلوبة:</h4>
                        <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                          {service.requirements.map((req) => (
                            <li key={req}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {service.steps_ar && service.steps_ar.length > 0 && (
                      <details className="text-sm">
                        <summary className="cursor-pointer font-bold text-green hover:underline">
                          خطوات الإجراء
                        </summary>
                        <ol className="mt-3 list-inside list-decimal space-y-2 text-gray-600">
                          {service.steps_ar.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </details>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}

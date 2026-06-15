import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_CITY_STATS } from "@/lib/constants";
import { getSiteSettings } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "المدينة",
};

export default async function CityPage() {
  const settings = await getSiteSettings();

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">المدينة</span>
        </nav>
        <h1 className="section-title mb-8">نبذة عن مدينة الفقيه بن صالح</h1>

        <section className="mb-12">
          <p className="mb-4 text-lg leading-relaxed text-gray-700">
            مدينة الفقيه بن صالح هي مدينة مغربية تقع في جهة بني ملال خنифرة، على
            بعد حوالي 40 كلم جنوب مدينة بني ملال. تُعد مركزاً إدارياً وتجارياً
            مهماً بالإقليم، وتشتهر بزراعتها وبموقعها الاستراتيجي.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[
              { label: "عدد السكان", value: settings.population ?? DEFAULT_CITY_STATS.population },
              { label: "الارتفاع", value: `${settings.altitude ?? DEFAULT_CITY_STATS.altitude}م` },
              { label: "سنة التأسيس", value: settings.founded ?? DEFAULT_CITY_STATS.founded },
              { label: "الإقليم", value: settings.province ?? DEFAULT_CITY_STATS.province },
            ].map((stat) => (
              <div key={stat.label} className="card-sharp p-5 text-center">
                <p className="text-2xl font-black text-green">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="history" className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-green-dark">لمحة تاريخية</h2>
          <div className="card-sharp p-6 leading-relaxed text-gray-700">
            <p className="mb-4">
              سُميت المدينة نسبة إلى العالم والفقيه محمد بن صالح، وازدهرت خلال
              القرن العشرين لتصبح مركزاً حضرياً مهماً. شهدت تطوراً كبيراً في
              البنية التحتية والخدمات العمومية منذ استقلال المغرب.
            </p>
            <p>
              تتميز المدينة بتراثها الثقافي الغني وتنوعها الاقتصادي بين
              الزراعة والصناعة والتجارة، مما جعلها محوراً للتنمية في الإقليم.
            </p>
          </div>
        </section>

        <section id="admin" className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-green-dark">التقسيم الإداري</h2>
          <div className="card-sharp p-6">
            <p className="mb-4 text-gray-700">
              تقع جماعة الفقيه بن صالح ضمن إقليم الفقيه بن صالح، جهة بني ملال
              خنيفرة. تضم الجماعة عدة أحياء ومقاطعات إدارية.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 text-sm text-gray-600">
              {["حي المدينة", "حي السلام", "حي النهضة", "حي الأندalous", "حي الزهور", "حي الفتح"].map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="text-green">●</span> {h}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="map">
          <h2 className="mb-4 text-xl font-bold text-green-dark">خريطة المدينة</h2>
          <div className="overflow-hidden rounded-md">
            <iframe
              title="خريطة الفقيه بن صالح"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-6.72%2C32.48%2C-6.66%2C32.52&layer=mapnik&marker=32.500%2C-6.69"
              className="h-96 w-full border-0"
              loading="lazy"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

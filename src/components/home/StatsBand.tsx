import { DEFAULT_CITY_STATS } from "@/lib/constants";

interface StatsBandProps {
  settings?: Record<string, string>;
}

export function StatsBand({ settings = {} }: StatsBandProps) {
  const stats = [
    {
      label: "السكان",
      value: settings.population ?? DEFAULT_CITY_STATS.population,
    },
    {
      label: "أعضاء المجلس",
      value: settings.council_members ?? DEFAULT_CITY_STATS.council_members,
    },
    {
      label: "جماعات الإقليم",
      value: settings.communes ?? DEFAULT_CITY_STATS.communes,
    },
    {
      label: "مشروع تنموي",
      value: settings.projects ?? DEFAULT_CITY_STATS.projects,
    },
  ];

  return (
    <section className="bg-green-dark py-10">
      <div className="container-main grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="mb-1 text-3xl font-black text-gold md:text-4xl">
              {stat.value}
            </p>
            <p className="text-sm text-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

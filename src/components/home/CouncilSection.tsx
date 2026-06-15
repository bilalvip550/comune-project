import Link from "next/link";
import Image from "next/image";
import type { Member } from "@/lib/db/types";
import { COMMITTEES } from "@/lib/constants";
import { getPublicUrl } from "@/lib/utils";

interface CouncilSectionProps {
  president: Member | null;
}

export function CouncilSection({ president }: CouncilSectionProps) {
  const quote =
    president?.quote_ar ??
    "نعمل معاً من أجل مدينة أكثر تطوراً وازدهاراً، حيث يلتقي التزامنا برفاهية كل مواطن.";

  const presidentName = president?.name_ar ?? "رئيس المجلس الجماعي";

  return (
    <section className="py-16">
      <div className="container-main">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="section-title">المجلس الجماعي</h2>
          <Link href="/council" className="text-sm font-semibold text-green hover:underline">
            عرض الكل ←
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-md bg-gradient-to-bl from-green-dark to-green p-8 text-white">
            <div className="mb-6 flex items-center gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-gold bg-green-light">
                {president?.photo_url ? (
                  <Image
                    src={getPublicUrl("members", president.photo_url)}
                    alt={presidentName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-3xl">
                    👤
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs text-gold-light">كلمة الرئيس</p>
                <h3 className="text-xl font-bold">{presidentName}</h3>
              </div>
            </div>
            <blockquote className="border-r-4 border-gold pr-4 text-sm leading-relaxed text-white/90">
              &ldquo;{quote}&rdquo;
            </blockquote>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Object.entries(COMMITTEES).map(([key, committee]) => (
              <div
                key={key}
                className="card-sharp border-r-4 border-r-green p-5"
              >
                <h3 className="mb-2 font-bold text-green-dark">{committee.ar}</h3>
                <p className="text-sm text-gray-500">{committee.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

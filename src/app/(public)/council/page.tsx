import type { Metadata } from "next";
import Link from "next/link";
import { getMembers } from "@/lib/db/queries";
import { MemberCard } from "@/components/council/MemberCard";
import { CommitteeSection } from "@/components/council/CommitteeSection";

export const metadata: Metadata = {
  title: "المجلس الجماعي",
};

export default async function CouncilPage() {
  const members = await getMembers();
  const president = members.find((m) => m.role === "president");
  const vicePresidents = members.filter((m) => m.role === "vice_president");
  const bureau = members.filter(
    (m) => m.role === "secretary" || m.role === "president" || m.role === "vice_president"
  );

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">المجلس الجماعي</span>
        </nav>
        <h1 className="section-title mb-8">المجلس الجماعي</h1>

        {president && (
          <section id="president" className="mb-12">
            <MemberCard member={president} large />
          </section>
        )}

        {vicePresidents.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-6 text-xl font-bold text-green-dark">نواب الرئيس</h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {vicePresidents.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
          </section>
        )}

        {bureau.length > 0 && (
          <section id="bureau" className="mb-12">
            <h2 className="mb-6 text-xl font-bold text-green-dark">المكتب الجماعي</h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {bureau.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
          </section>
        )}

        <section id="committees">
          <h2 className="mb-6 text-xl font-bold text-green-dark">اللجان</h2>
          <CommitteeSection members={members} />
        </section>
      </div>
    </div>
  );
}

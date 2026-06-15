import Image from "next/image";
import type { Member } from "@/lib/db/types";
import { MEMBER_ROLES, COMMITTEES } from "@/lib/constants";
import { getPublicUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface MemberCardProps {
  member: Member;
  large?: boolean;
}

export function MemberCard({ member, large = false }: MemberCardProps) {
  const photoUrl = member.photo_url
    ? getPublicUrl("members", member.photo_url)
    : null;

  if (large) {
    return (
      <article className="rounded-md bg-gradient-to-bl from-green-dark to-green p-8 text-white">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-right">
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-gold">
            {photoUrl ? (
              <Image src={photoUrl} alt={member.name_ar} fill className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-green-light text-5xl">👤</div>
            )}
          </div>
          <div>
            <Badge variant="gold" className="mb-2">
              {MEMBER_ROLES[member.role]?.ar}
            </Badge>
            <h2 className="mb-2 text-2xl font-bold">{member.name_ar}</h2>
            {member.committee && (
              <p className="mb-3 text-sm text-white/70">
                {COMMITTEES[member.committee]?.ar}
              </p>
            )}
            {member.bio_ar && (
              <p className="text-sm leading-relaxed text-white/80">{member.bio_ar}</p>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-sharp p-5 text-center">
      <div className="relative mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-green-light">
        {photoUrl ? (
          <Image src={photoUrl} alt={member.name_ar} fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-green-light text-3xl">👤</div>
        )}
      </div>
      <Badge variant="secondary" className="mb-2">
        {MEMBER_ROLES[member.role]?.ar}
      </Badge>
      <h3 className="mb-1 font-bold text-gray-900">{member.name_ar}</h3>
      {member.committee && (
        <p className="text-xs text-gray-500">{COMMITTEES[member.committee]?.ar}</p>
      )}
      {member.district && (
        <p className="mt-1 text-xs text-gray-400">📍 {member.district}</p>
      )}
    </article>
  );
}

"use client";

import { useState } from "react";
import type { Member } from "@/lib/db/types";
import { COMMITTEES, type Committee } from "@/lib/constants";
import { MemberCard } from "./MemberCard";
import { cn } from "@/lib/utils";

interface CommitteeSectionProps {
  members: Member[];
}

export function CommitteeSection({ members }: CommitteeSectionProps) {
  const [activeTab, setActiveTab] = useState<Committee>("infrastructure");

  const committees = Object.entries(COMMITTEES) as [Committee, typeof COMMITTEES[Committee]][];

  const filtered = members.filter(
    (m) => m.committee === activeTab && m.role === "member"
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {committees.map(([key, committee]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
              activeTab === key
                ? "bg-green text-white"
                : "bg-gray-100 text-gray-600 hover:bg-green-light"
            )}
          >
            {committee.ar}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">لا يوجد أعضاء في هذه اللجنة</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  );
}

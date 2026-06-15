"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Project, ProjectStatus } from "@/lib/db/types";
import { PROJECT_STATUSES } from "@/lib/constants";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsMap } from "@/components/projects/ProjectsMap";
import { cn } from "@/lib/utils";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (status !== "all") params.set("status", status);
        const res = await fetch(`/api/projects?${params.toString()}`);
        const data = await res.json();
        setProjects(data.projects ?? []);
      } catch {
        setProjects([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [status]);

  const tabs = [
    { key: "all" as const, label: "الكل" },
    ...Object.entries(PROJECT_STATUSES).map(([key, val]) => ({
      key: key as ProjectStatus,
      label: val.ar,
    })),
  ];

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">المشاريع التنموية</span>
        </nav>
        <h1 className="section-title mb-8">المشاريع التنموية</h1>

        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatus(tab.key)}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                status === tab.key
                  ? "bg-green text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-green-light"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-16 text-center text-gray-400">جاري التحميل...</p>
        ) : projects.length === 0 ? (
          <p className="py-16 text-center text-gray-500">لا توجد مشاريع</p>
        ) : (
          <>
            <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <h2 className="mb-4 text-xl font-bold text-green-dark">خريطة المشاريع</h2>
            <ProjectsMap projects={projects} />
          </>
        )}
      </div>
    </div>
  );
}

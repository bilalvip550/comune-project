import Image from "next/image";
import type { Project } from "@/lib/db/types";
import { PROJECT_STATUSES } from "@/lib/constants";
import { formatBudget, getPublicUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const status = PROJECT_STATUSES[project.status];
  const coverUrl = project.cover_image
    ? getPublicUrl("projects", project.cover_image)
    : null;

  return (
    <article className="card-sharp overflow-hidden">
      <div className="relative h-44 overflow-hidden">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={project.title_ar}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-green-light to-green/20 text-5xl">
            🏗️
          </div>
        )}
        <Badge className={`absolute left-3 top-3 ${status.color} border-0`}>
          {status.ar}
        </Badge>
      </div>
      <div className="p-5">
        <h3 className="mb-2 font-bold text-gray-900">{project.title_ar}</h3>
        {project.location_ar && (
          <p className="mb-3 text-xs text-gray-500">📍 {project.location_ar}</p>
        )}
        <div className="mb-3">
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-gray-500">نسبة الإنجاز</span>
            <span className="font-bold text-green">{project.progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green transition-all duration-700"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
        {project.budget != null && (
          <p className="text-sm font-semibold text-gold">
            {formatBudget(project.budget)}
          </p>
        )}
      </div>
    </article>
  );
}
